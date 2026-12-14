import React from "react";
export default () => {
	return (
		<div className="flex flex-col bg-white">
			<div className="self-stretch bg-[#FFFAFD] overflow-hidden">
				<div className="flex justify-between items-center self-stretch bg-[#FFFAFD] p-6">
					<span className="text-[#382940] text-[17px] font-bold" >
						✿  Flaur Bee Houses
					</span>
					<span className="text-[#725693] text-[13px]" >
						Home     Explore Houses     About     Contact
					</span>
				</div>
				<div className="flex flex-col items-start self-stretch py-8 pr-12 gap-6">
					<span className="text-[#725693] text-[11px] font-bold ml-8" >
						THE HOUSE COLLECTION
					</span>
					<span className="text-[#382940] text-[32px] font-bold ml-8" >
						Find your happy place
					</span>
					<span className="text-[#76677C] text-[15px] ml-8" >
						Explore thoughtful builds and sweet details.
					</span>
					<div className="flex items-center ml-8 gap-3">
						<div className="flex flex-col shrink-0 items-start bg-white py-4 pl-[15px] pr-[229px] rounded-xl border border-solid border-[#EAD8E9]">
							<span className="text-[#76677C] text-[13px]" >
								⌕  Search houses, styles, or types
							</span>
						</div>
						<button className="flex flex-col shrink-0 items-start bg-white text-left py-3.5 px-[21px] rounded-xl border border-solid border-[#EAD8E9]"
							onClick={()=>alert("Pressed!")}>
							<span className="text-[#725693] text-sm font-bold" >
								Newest  ▾
							</span>
						</button>
					</div>
					<div className="flex items-center self-stretch ml-8 gap-4">
						<div className="flex flex-1 flex-col items-start bg-white py-[13px] gap-2.5 rounded-2xl border border-solid border-[#EAD8E9]">
							<img
								src={"https://storage.googleapis.com/tagjs-prod.appspot.com/v1/795Jds3RmY/mn5l3fq8_expires_30_days.png"} 
								className="w-[310px] h-[180px] ml-[13px] rounded-2xl object-fill"
							/>
							<span className="text-[#725693] text-[11px] font-bold ml-[13px]" >
								Tiny Home
							</span>
							<span className="text-[#382940] text-lg font-bold ml-[13px]" >
								Blossom Cottage
							</span>
							<span className="text-[#76677C] text-[13px] ml-[13px]" >
								A dreamy home filled with cozy details.
							</span>
							<span className="text-[#725693] text-[13px] font-bold ml-[13px]" >
								View details  →
							</span>
						</div>
						<div className="flex flex-1 flex-col items-start bg-white py-[13px] gap-2.5 rounded-2xl border border-solid border-[#EAD8E9]">
							<img
								src={"https://storage.googleapis.com/tagjs-prod.appspot.com/v1/795Jds3RmY/ye4e1ixg_expires_30_days.png"} 
								className="w-[310px] h-[180px] ml-[13px] rounded-2xl object-fill"
							/>
							<span className="text-[#725693] text-[11px] font-bold ml-[13px]" >
								Modern Mansion
							</span>
							<span className="text-[#382940] text-lg font-bold ml-[13px]" >
								Lavender Reverie
							</span>
							<span className="text-[#76677C] text-[13px] ml-[13px]" >
								A dreamy home filled with cozy details.
							</span>
							<span className="text-[#725693] text-[13px] font-bold ml-[13px]" >
								View details  →
							</span>
						</div>
					</div>
					<div className="flex items-center self-stretch ml-8 gap-4">
						<div className="flex flex-1 flex-col items-start bg-white py-[13px] gap-2.5 rounded-2xl border border-solid border-[#EAD8E9]">
							<img
								src={"https://storage.googleapis.com/tagjs-prod.appspot.com/v1/795Jds3RmY/o9hu5fhr_expires_30_days.png"} 
								className="w-[310px] h-[180px] ml-[13px] rounded-2xl object-fill"
							/>
							<span className="text-[#725693] text-[11px] font-bold ml-[13px]" >
								Treehouse
							</span>
							<span className="text-[#382940] text-lg font-bold ml-[13px]" >
								Sugarplum Hideaway
							</span>
							<span className="text-[#76677C] text-[13px] ml-[13px]" >
								A dreamy home filled with cozy details.
							</span>
							<span className="text-[#725693] text-[13px] font-bold ml-[13px]" >
								View details  →
							</span>
						</div>
						<div className="flex flex-1 flex-col items-start bg-white py-[13px] gap-2.5 rounded-2xl border border-solid border-[#EAD8E9]">
							<img
								src={"https://storage.googleapis.com/tagjs-prod.appspot.com/v1/795Jds3RmY/s74cmwcn_expires_30_days.png"} 
								className="w-[310px] h-[180px] ml-[13px] rounded-2xl object-fill"
							/>
							<span className="text-[#725693] text-[11px] font-bold ml-[13px]" >
								Tiny Home
							</span>
							<span className="text-[#382940] text-lg font-bold ml-[13px]" >
								Blossom Cottage
							</span>
							<span className="text-[#76677C] text-[13px] ml-[13px]" >
								A dreamy home filled with cozy details.
							</span>
							<span className="text-[#725693] text-[13px] font-bold ml-[13px]" >
								View details  →
							</span>
						</div>
					</div>
					<button className="flex flex-col items-start bg-white text-left py-3.5 px-[21px] ml-8 rounded-xl border border-solid border-[#EAD8E9]"
						onClick={()=>alert("Pressed!")}>
						<span className="text-[#725693] text-sm font-bold" >
							Load more
						</span>
					</button>
				</div>
				<div className="flex flex-col items-start self-stretch bg-[#EEE3F5] py-[30px] pl-[30px] gap-2">
					<span className="text-[#382940] text-[17px] font-bold" >
						✿  Flaur Bee Houses
					</span>
					<span className="text-[#76677C] text-[13px]" >
						Home  ·  Explore  ·  About  ·  Contact
					</span>
				</div>
			</div>
		</div>
	)
}