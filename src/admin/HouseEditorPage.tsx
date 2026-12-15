import { useEffect, useState, type FormEvent } from 'react';
import { Link, useNavigate, useOutletContext, useParams } from 'react-router-dom';
import { HOUSE_CATEGORIES, type House, type HouseImage } from '../data/houses';
import { deleteHouseImage, getHouseForAdmin, saveHouse, type HouseInput } from '../data/admin';
import type { AdminOutletContext } from './RequireAdmin';
import { adminPath } from './adminPaths';

const imageLimit = 8;
const imageSizeLimit = 10 * 1024 * 1024;
const allowedImageTypes = ['image/jpeg', 'image/png', 'image/webp'];
const addHouseDraftStorageKey = 'flaur_bee_admin_add_house_draft';

type AddHouseDraft = {
	name: string;
	description: string;
	price: string;
	priceCurrency: string;
	category: string;
	available: boolean;
	status: 'draft' | 'published';
};

function isAddHouseDraft(value: unknown): value is AddHouseDraft {
	if (typeof value !== 'object' || value === null) return false;
	const draft = value as Record<string, unknown>;
	return typeof draft.name === 'string'
		&& typeof draft.description === 'string'
		&& typeof draft.price === 'string'
		&& typeof draft.priceCurrency === 'string'
		&& typeof draft.category === 'string'
		&& typeof draft.available === 'boolean'
		&& (draft.status === 'draft' || draft.status === 'published');
}

function readAddHouseDraft(): { draft: AddHouseDraft | null; error: string | null } {
	try {
		const stored = window.sessionStorage.getItem(addHouseDraftStorageKey);
		if (!stored) return { draft: null, error: null };
		const parsed: unknown = JSON.parse(stored);
		if (isAddHouseDraft(parsed)) return { draft: parsed, error: null };
		return { draft: null, error: 'The saved house draft could not be restored because its data is invalid.' };
	} catch (error) {
		return {
			draft: null,
			error: error instanceof Error
				? `Unable to restore the saved house draft: ${error.message}`
				: 'Unable to restore the saved house draft in this tab.',
		};
	}
}

export default function HouseEditorPage() {
	const { id } = useParams<{ id: string }>();
	const navigate = useNavigate();
	const [initialDraft] = useState(() => id ? { draft: null, error: null } : readAddHouseDraft());
	const restoredDraft = id ? null : initialDraft.draft;
	const [house, setHouse] = useState<House | null>(null);
	const [name, setName] = useState(restoredDraft?.name ?? '');
	const [description, setDescription] = useState(restoredDraft?.description ?? '');
	const [price, setPrice] = useState(restoredDraft?.price ?? '0');
	const [priceCurrency, setPriceCurrency] = useState(restoredDraft?.priceCurrency ?? 'Bucks');
	const [category, setCategory] = useState(restoredDraft?.category ?? '');
	const [available, setAvailable] = useState(restoredDraft?.available ?? true);
	const [status, setStatus] = useState<'draft' | 'published'>(restoredDraft?.status ?? 'draft');
	const [editFiles, setEditFiles] = useState<File[]>([]);
	const { addHouseFiles, setAddHouseFiles } = useOutletContext<AdminOutletContext>();
	const files = id ? editFiles : addHouseFiles;
	const setFiles = id ? setEditFiles : setAddHouseFiles;
	const [errorMessage, setErrorMessage] = useState<string | null>(null);
	const [draftMessage, setDraftMessage] = useState<string | null>(initialDraft.error);
	const [isLoading, setIsLoading] = useState(Boolean(id));
	const [isSubmitting, setIsSubmitting] = useState(false);

	useEffect(() => {
		if (id) return;
		try {
			const draft: AddHouseDraft = { name, description, price, priceCurrency, category, available, status };
			window.sessionStorage.setItem(addHouseDraftStorageKey, JSON.stringify(draft));
			setDraftMessage(null);
		} catch (error) {
			setDraftMessage(error instanceof Error
				? `Unable to save this draft in the current tab: ${error.message}`
				: 'Unable to save this draft in the current tab.');
		}
	}, [available, category, description, id, name, price, priceCurrency, status]);

	useEffect(() => {
		if (!id) return;
		let isActive = true;
		void getHouseForAdmin(id)
			.then((item) => {
				if (!isActive) return;
				if (!item) {
					setErrorMessage('This house listing could not be found.');
					return;
				}
				setHouse(item);
				setName(item.name);
				setDescription(item.description);
				setPrice(String(item.price));
				setPriceCurrency(item.price_currency);
				setCategory(item.category);
				setAvailable(item.available);
				setStatus(item.status);
			})
			.catch((error: unknown) => {
				if (isActive) setErrorMessage(error instanceof Error ? error.message : 'Unable to load this listing.');
			})
			.finally(() => {
				if (isActive) setIsLoading(false);
			});
		return () => {
			isActive = false;
		};
	}, [id]);

	function handleFilesChange(fileList: FileList | null) {
		const selected = Array.from(fileList ?? []);
		if (selected.length > imageLimit) {
			setErrorMessage(`Choose no more than ${imageLimit} images at a time.`);
			return;
		}
		if (selected.some((file) => !allowedImageTypes.includes(file.type) || file.size > imageSizeLimit)) {
			setErrorMessage('Choose JPEG, PNG, or WebP images no larger than 10 MB each.');
			return;
		}
		setErrorMessage(null);
		setFiles(selected);
	}

	async function handleRemoveImage(image: HouseImage) {
		setErrorMessage(null);
		try {
			await deleteHouseImage(image);
			setHouse((current) => current
				? { ...current, house_images: current.house_images.filter((item) => item.id !== image.id) }
				: current);
		} catch (error) {
			setErrorMessage(error instanceof Error ? error.message : 'Unable to remove this image.');
		}
	}

	async function handleSubmit(event: FormEvent<HTMLFormElement>) {
		event.preventDefault();
		setErrorMessage(null);
		const parsedPrice = Number(price);
		if (!Number.isFinite(parsedPrice) || parsedPrice < 0) {
			setErrorMessage('Enter a valid non-negative price.');
			return;
		}
		const imageCount = (house?.house_images.length ?? 0) + files.length;
		if (status === 'published' && imageCount === 0) {
			setErrorMessage('Add at least one house screenshot before publishing.');
			return;
		}

		const input: HouseInput = {
			name: name.trim(),
			description: description.trim(),
			price: parsedPrice,
			price_currency: priceCurrency.trim(),
			category: category.trim(),
			available,
			status,
		};
		setIsSubmitting(true);
		try {
			await saveHouse(input, files, id);
			if (!id) {
				window.sessionStorage.removeItem(addHouseDraftStorageKey);
				setAddHouseFiles([]);
			}
			navigate(adminPath('/houses'), { replace: true });
		} catch (error) {
			setErrorMessage(error instanceof Error ? error.message : 'Unable to save this listing.');
		} finally {
			setIsSubmitting(false);
		}
	}

	const categoryOptions = [...new Set([...HOUSE_CATEGORIES, ...(category ? [category] : [])])];
	if (isLoading) return <p role="status">Loading house listing…</p>;

	return (
		<div className="mx-auto max-w-4xl">
			<Link to={adminPath('/houses')} className="text-sm font-bold text-[#725693] hover:underline">← Back to houses</Link>
			<header className="mt-4">
				<p className="text-xs font-bold tracking-widest text-[#725693]">YOUR COLLECTION</p>
				<h1 className="mt-2 text-3xl font-bold">{id ? 'Edit house' : 'Add a new house'}</h1>
				<p className="mt-2 text-sm text-[#76677C]">
					Add the listing details and upload screenshots of your build.
					{!id && ' Details and selected images are kept while navigating within admin. After a reload in this tab, details restore but images must be selected again; closing the tab clears the draft.'}
				</p>
			</header>
			<form onSubmit={handleSubmit} className="mt-7 space-y-6 rounded-3xl border border-[#EAD8E9] bg-white p-6 sm:p-8">
				<div className="grid gap-5 sm:grid-cols-2">
					<label className="space-y-2 text-sm font-bold sm:col-span-2" htmlFor="house-name">
						House name
						<input id="house-name" required minLength={2} maxLength={100} value={name} onChange={(event) => setName(event.target.value)} className="w-full rounded-xl bg-[#F9F1F8] px-4 py-3 font-normal" />
					</label>
					<label className="space-y-2 text-sm font-bold sm:col-span-2" htmlFor="house-description">
						Description
						<textarea id="house-description" required minLength={10} maxLength={5000} rows={5} value={description} onChange={(event) => setDescription(event.target.value)} className="w-full resize-y rounded-xl bg-[#F9F1F8] px-4 py-3 font-normal" />
					</label>
					<label className="space-y-2 text-sm font-bold" htmlFor="house-price">
						In-game trade value
						<input id="house-price" type="number" min="0" step="0.01" required value={price} onChange={(event) => setPrice(event.target.value)} className="w-full rounded-xl bg-[#F9F1F8] px-4 py-3 font-normal" />
					</label>
					<label className="space-y-2 text-sm font-bold" htmlFor="price-currency">
						Trade item or unit
						<input id="price-currency" required maxLength={20} value={priceCurrency} onChange={(event) => setPriceCurrency(event.target.value)} className="w-full rounded-xl bg-[#F9F1F8] px-4 py-3 font-normal" />
						<span className="block text-xs font-normal text-[#76677C]">Use Adopt Me in-game items or currency only. No real-world money or cross-trades.</span>
					</label>
					<label className="space-y-2 text-sm font-bold" htmlFor="house-category">
						Category
						<select id="house-category" required value={category} onChange={(event) => setCategory(event.target.value)} className="w-full rounded-xl bg-[#F9F1F8] px-4 py-3 font-normal">
							<option value="" disabled>Select a category</option>
							{categoryOptions.map((option) => <option key={option} value={option}>{option}</option>)}
						</select>
					</label>
					<label className="space-y-2 text-sm font-bold" htmlFor="house-status">
						Visibility
						<select id="house-status" value={status} onChange={(event) => setStatus(event.target.value as 'draft' | 'published')} className="w-full rounded-xl bg-[#F9F1F8] px-4 py-3 font-normal">
							<option value="draft">Draft — private</option>
							<option value="published">Published — public</option>
						</select>
					</label>
				</div>
				{draftMessage && <p role="status" className="rounded-xl bg-amber-50 p-3 text-sm text-amber-900">{draftMessage}</p>}
				<label className="flex items-center gap-3 text-sm font-bold">
					<input type="checkbox" checked={available} onChange={(event) => setAvailable(event.target.checked)} className="h-4 w-4 accent-[#A784C6]" />
					Available to visitors
				</label>
				<div className="space-y-3">
					<label className="block space-y-2 text-sm font-bold" htmlFor="house-images">
						House screenshots
						<input id="house-images" type="file" accept="image/jpeg,image/png,image/webp" multiple onChange={(event) => handleFilesChange(event.target.files)} className="block w-full rounded-xl bg-[#F9F1F8] p-3 text-sm font-normal file:mr-4 file:rounded-lg file:border-0 file:bg-white file:px-3 file:py-2 file:font-bold file:text-[#725693]" />
						<span className="block text-xs font-normal text-[#76677C]">Up to {imageLimit} images, JPEG/PNG/WebP, 10 MB maximum each.</span>
					</label>
					{files.length > 0 && <p className="text-xs text-[#76677C]">Selected: {files.map((file) => file.name).join(', ')}</p>}
					{house?.house_images.map((image) => (
						<div key={image.id} className="flex items-center gap-3 rounded-xl bg-[#F9F1F8] p-3">
							<img src={image.url} alt={image.alt_text} className="h-16 w-20 rounded-lg object-cover" />
							<span className="min-w-0 flex-1 truncate text-sm">{image.alt_text || 'House screenshot'}</span>
							<button type="button" onClick={() => void handleRemoveImage(image)} className="text-sm font-bold text-red-700">Remove</button>
						</div>
					))}
				</div>
				{errorMessage && <p role="alert" className="rounded-xl bg-red-50 p-3 text-sm text-red-800">{errorMessage}</p>}
				<button type="submit" disabled={isSubmitting} className="rounded-xl bg-[#A784C6] px-5 py-3 text-sm font-bold text-white hover:bg-[#8F6BAF] disabled:opacity-60">
					{isSubmitting ? 'Saving…' : status === 'published' ? 'Save and publish' : 'Save draft'}
				</button>
			</form>
		</div>
	);
}
