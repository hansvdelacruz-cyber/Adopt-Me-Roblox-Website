import { useEffect, useState } from 'react';
import { deleteMessage, getAdminMessages, markMessageRead, type AdminMessage } from '../data/admin';

export default function MessagesPage() {
	const [messages, setMessages] = useState<AdminMessage[]>([]);
	const [isLoading, setIsLoading] = useState(true);
	const [errorMessage, setErrorMessage] = useState<string | null>(null);

	async function loadMessages() {
		setErrorMessage(null);
		try {
			setMessages(await getAdminMessages());
		} catch (error) {
			setErrorMessage(error instanceof Error ? error.message : 'Unable to load messages.');
		} finally {
			setIsLoading(false);
		}
	}

	useEffect(() => {
		void loadMessages();
	}, []);

	async function handleMarkRead(message: AdminMessage) {
		try {
			await markMessageRead(message.id);
			setMessages((current) => current.map((item) => item.id === message.id ? { ...item, read_at: new Date().toISOString() } : item));
		} catch (error) {
			setErrorMessage(error instanceof Error ? error.message : 'Unable to mark the message as read.');
		}
	}

	async function handleDelete(message: AdminMessage) {
		if (!window.confirm('Delete this visitor message?')) return;
		try {
			await deleteMessage(message.id);
			setMessages((current) => current.filter((item) => item.id !== message.id));
		} catch (error) {
			setErrorMessage(error instanceof Error ? error.message : 'Unable to delete the message.');
		}
	}

	return (
		<div className="mx-auto max-w-5xl">
			<header>
				<p className="text-xs font-bold tracking-widest text-[#725693]">PRIVATE INBOX</p>
				<h1 className="mt-2 text-3xl font-bold">Visitor messages</h1>
				<p className="mt-2 text-sm text-[#76677C]">Only authorized administrators can view these messages.</p>
			</header>
			{errorMessage && <p role="alert" className="mt-5 rounded-xl bg-red-50 p-4 text-sm text-red-800">{errorMessage}</p>}
			{isLoading && <p role="status" className="mt-6 text-[#76677C]">Loading messages…</p>}
			{!isLoading && !errorMessage && messages.length === 0 && <p className="mt-6 rounded-2xl bg-white p-6 text-[#76677C]">No visitor messages yet.</p>}
			<div className="mt-6 space-y-4">
				{messages.map((message) => (
					<article key={message.id} className={`rounded-2xl border bg-white p-5 ${message.read_at ? 'border-[#EAD8E9]' : 'border-[#A784C6]'}`}>
						<div className="flex flex-wrap items-start justify-between gap-3">
							<div>
								<h2 className="font-bold">{message.subject}</h2>
								<p className="mt-1 text-xs text-[#725693]">{message.display_name} · @{message.roblox_username}{message.email ? ` · ${message.email}` : ''}</p>
								<p className="mt-1 text-xs text-[#76677C]">{new Date(message.created_at).toLocaleString()}</p>
							</div>
							<span className="text-xs font-bold text-[#76677C]">{message.read_at ? 'Read' : 'Unread'}</span>
						</div>
						<p className="mt-4 whitespace-pre-wrap text-sm leading-6 text-[#382940]">{message.message}</p>
						<div className="mt-4 flex gap-3">
							{!message.read_at && <button type="button" onClick={() => void handleMarkRead(message)} className="text-sm font-bold text-[#725693] hover:underline">Mark read</button>}
							<button type="button" onClick={() => void handleDelete(message)} className="text-sm font-bold text-red-700 hover:underline">Delete</button>
						</div>
					</article>
				))}
			</div>
		</div>
	);
}
