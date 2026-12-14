import React from "react";
export default () => {
	return (
		<div className="flex flex-col bg-white">
			<div className="self-stretch bg-[#FFF9FC] overflow-hidden">
				<div className="flex items-center self-stretch bg-[#FFFAFD] py-[22px] px-20 gap-[38px]">
					<div className="flex shrink-0 items-center gap-3.5">
						<span className="text-[#A784C6] text-[27px] font-bold" >
							✿
						</span>
						<div className="flex flex-col shrink-0 items-start gap-0.5">
							<span className="text-[#382940] text-lg font-bold" >
								Flaur Bee Houses
							</span>
							<span className="text-[#76677C] text-[9px] font-bold mr-9" >
								A LITTLE WORLD OF HOME
							</span>
						</div>
					</div>
					<div className="flex flex-1 justify-center items-center">
						<span className="text-[#76677C] text-sm mr-[31px]" >
							Home
						</span>
						<span className="text-[#76677C] text-sm mr-[31px]" >
							Explore Houses
						</span>
						<span className="text-[#76677C] text-sm mr-[30px]" >
							About
						</span>
						<span className="text-[#76677C] text-sm" >
							Contact
						</span>
					</div>
					<button className="flex flex-col shrink-0 items-start bg-[#A784C6] text-left py-[13px] px-5 rounded-[14px] border-0"
						onClick={()=>alert("Pressed!")}>
						<span className="text-white text-sm font-bold" >
							Explore houses  ↗
						</span>
					</button>
				</div>
				<div className="flex flex-col items-start self-stretch pt-[42px]">
					<span className="text-[#76677C] text-[13px] mb-[52px] ml-20" >
						Home  /  Explore houses  /  Blossom Cottage
					</span>
					<div className="flex flex-col items-start w-[319px] mb-[52px] ml-20 gap-[9px]">
						<button className="flex flex-col items-start bg-[#EEE3F5] text-left py-[7px] px-[11px] rounded-[10px] border-0"
							onClick={()=>alert("Pressed!")}>
							<span className="text-[#725693] text-[11px] font-bold" >
								✿  FEATURED BUILD
							</span>
						</button>
						<span className="text-[#382940] text-[38px] font-bold" >
							Blossom Cottage
						</span>
						<span className="text-[#76677C] text-[15px]" >
							Tiny Home  ·  Cozy cottage
						</span>
					</div>
					<div className="flex items-center self-stretch mb-[52px] ml-20 mr-[164px] gap-4">
						<img
							src={"https://storage.googleapis.com/tagjs-prod.appspot.com/v1/795Jds3RmY/o1ie8dua_expires_30_days.png"} 
							className="flex-1 h-[480px] rounded-2xl object-fill"
						/>
						<div className="flex flex-col shrink-0 items-center gap-3">
							<img
								src={"https://storage.googleapis.com/tagjs-prod.appspot.com/v1/795Jds3RmY/8uclf9ua_expires_30_days.png"} 
								className="w-[360px] h-[152px] rounded-2xl object-fill"
							/>
							<img
								src={"https://storage.googleapis.com/tagjs-prod.appspot.com/v1/795Jds3RmY/mldndhku_expires_30_days.png"} 
								className="w-[360px] h-[152px] rounded-2xl object-fill"
							/>
							<img
								src={"https://storage.googleapis.com/tagjs-prod.appspot.com/v1/795Jds3RmY/v86zx6xc_expires_30_days.png"} 
								className="w-[360px] h-[152px] rounded-2xl object-fill"
							/>
						</div>
					</div>
					<div className="flex items-start self-stretch mb-[52px] ml-20 mr-40 gap-10">
						<div className="flex flex-1 flex-col items-start pb-[194px] gap-[26px]">
							<div className="flex flex-col items-start gap-2">
								<span className="text-[#725693] text-xs font-bold mr-[345px]" >
									WELCOME INSIDE
								</span>
								<span className="text-[#382940] text-3xl font-bold" >
									A little home with a lot of heart
								</span>
								<span className="text-[#76677C] text-[15px] mr-7" >
									A garden path, a pink fence, and a quiet little room upstairs.
								</span>
							</div>
							<div className="flex flex-col items-start gap-3">
								<span className="text-[#382940] text-[21px] font-bold mr-[73px]" >
									Thoughtful little details
								</span>
								<span className="text-[#76677C] text-[15px] mr-[34px]" >
									✿  Pastel living room with plush seating
								</span>
								<span className="text-[#76677C] text-[15px] mr-[79px]" >
									✿  Flower-filled entry and garden
								</span>
								<span className="text-[#76677C] text-[15px] mr-[23px]" >
									✿  Cozy sleeping nook and warm lighting
								</span>
								<span className="text-[#76677C] text-[15px]" >
									✿  Custom furniture and decorative accents
								</span>
							</div>
						</div>
						<div className="flex flex-col items-start bg-white w-[370px] pt-[25px] pl-[25px] pr-[46px] rounded-[20px] border border-solid border-[#EAD8E9]">
							<button className="flex flex-col items-start bg-[#EEE3F5] text-left py-[7px] px-[11px] mb-3.5 rounded-[10px] border-0"
								onClick={()=>alert("Pressed!")}>
								<span className="text-[#725693] text-[11px] font-bold" >
									SHOWCASE ONLY
								</span>
							</button>
							<span className="text-[#382940] text-xl font-bold mb-3.5" >
								House information
							</span>
							<span className="text-[#76677C] text-xs mb-3.5" >
								Official house type
							</span>
							<span className="text-[#382940] text-[15px] font-bold mb-3.5" >
								Tiny Home
							</span>
							<span className="text-[#76677C] text-xs mb-3.5" >
								Potion reference
							</span>
							<span className="text-[#382940] text-[15px] font-bold mb-3.5" >
								Ride Potion  ·  Fly Potion
							</span>
							<span className="text-[#76677C] text-xs w-[299px] mb-3.5" >
								Potion information is for reference only. No payments or trading are available here.
							</span>
							<button className="flex flex-col items-start bg-[#A784C6] text-left py-[13px] px-5 mb-[52px] rounded-[14px] border-0"
								onClick={()=>alert("Pressed!")}>
								<span className="text-white text-sm font-bold" >
									Contact the creator
								</span>
							</button>
						</div>
					</div>
					<div className="flex flex-col items-start self-stretch mb-[52px] ml-20 mr-[399px] gap-5">
						<div className="flex flex-col items-start gap-2">
							<span className="text-[#725693] text-xs font-bold mr-[187px]" >
								KEEP EXPLORING
							</span>
							<span className="text-[#382940] text-3xl font-bold" >
								More homes to love
							</span>
						</div>
						<div className="flex items-start self-stretch gap-5">
							<div className="flex flex-1 flex-col items-start bg-white py-[13px] gap-3 rounded-[20px] border border-solid border-[#EAD8E9]">
								<img
									src={"https://storage.googleapis.com/tagjs-prod.appspot.com/v1/795Jds3RmY/yr06m7zz_expires_30_days.png"} 
									className="w-[281px] h-[170px] ml-[13px] rounded-2xl object-fill"
								/>
								<button className="flex flex-col items-start bg-[#EEE3F5] text-left py-[7px] px-[11px] ml-[13px] rounded-[10px] border-0"
									onClick={()=>alert("Pressed!")}>
									<span className="text-[#725693] text-[11px] font-bold" >
										Modern Mansion
									</span>
								</button>
								<span className="text-[#382940] text-lg font-bold ml-[13px]" >
									Lavender Reverie
								</span>
								<span className="text-[#76677C] text-[13px] ml-[13px]" >
									A dreamy retreat with room for a little magic.
								</span>
								<span className="text-[#725693] text-[13px] font-bold ml-[13px]" >
									View details  →
								</span>
							</div>
							<div className="flex flex-1 flex-col items-start bg-white py-[13px] gap-3 rounded-[20px] border border-solid border-[#EAD8E9]">
								<img
									src={"https://storage.googleapis.com/tagjs-prod.appspot.com/v1/795Jds3RmY/8xgwbw16_expires_30_days.png"} 
									className="w-[281px] h-[170px] ml-[13px] rounded-2xl object-fill"
								/>
								<button className="flex flex-col items-start bg-[#EEE3F5] text-left py-[7px] px-[11px] ml-[13px] rounded-[10px] border-0"
									onClick={()=>alert("Pressed!")}>
									<span className="text-[#725693] text-[11px] font-bold" >
										Treehouse
									</span>
								</button>
								<span className="text-[#382940] text-lg font-bold ml-[13px]" >
									Sugarplum Hideaway
								</span>
								<span className="text-[#76677C] text-[13px] w-[234px] ml-[13px]" >
									A charming treetop escape among the blossoms.
								</span>
								<span className="text-[#725693] text-[13px] font-bold ml-[13px]" >
									View details  →
								</span>
							</div>
							<div className="flex flex-1 flex-col items-start bg-white py-[13px] gap-3 rounded-[20px] border border-solid border-[#EAD8E9]">
								<img
									src={"https://storage.googleapis.com/tagjs-prod.appspot.com/v1/795Jds3RmY/1jm69bz3_expires_30_days.png"} 
									className="w-[281px] h-[170px] ml-[13px] rounded-2xl object-fill"
								/>
								<button className="flex flex-col items-start bg-[#EEE3F5] text-left py-[7px] px-[11px] ml-[13px] rounded-[10px] border-0"
									onClick={()=>alert("Pressed!")}>
									<span className="text-[#725693] text-[11px] font-bold" >
										Family Home
									</span>
								</button>
								<span className="text-[#382940] text-lg font-bold ml-[13px]" >
									Honeycomb Haven
								</span>
								<span className="text-[#76677C] text-[13px] w-[213px] ml-[13px]" >
									Warm, welcoming spaces for every adventure.
								</span>
								<span className="text-[#725693] text-[13px] font-bold ml-[13px]" >
									View details  →
								</span>
							</div>
						</div>
					</div>
					<div className="flex flex-col items-start self-stretch bg-white py-7 pr-7 mb-16 mx-20 gap-[18px] rounded-[22px]">
						<div className="flex flex-col items-start ml-7 gap-2">
							<span className="text-[#725693] text-xs font-bold mr-[306px]" >
								COMMUNITY
							</span>
							<span className="text-[#382940] text-3xl font-bold" >
								Sweet words from visitors
							</span>
							<span className="text-[#76677C] text-[15px] mr-[35px]" >
								Usernames are self-reported and are not verified.
							</span>
						</div>
						<div className="flex flex-col items-start self-stretch bg-[#F9F1F8] py-4 pl-4 ml-7 gap-[7px] rounded-[14px]">
							<span className="text-[#382940] text-sm font-bold" >
								ML   Mia Loves Builds  @mialovesbuilds
							</span>
							<span className="text-[#76677C] text-sm" >
								This is the coziest little cottage! The flower details are so lovely.
							</span>
							<span className="text-[#725693] text-xs" >
								May 12, 2025 · 2:34 PM     Reply  ·  Report
							</span>
						</div>
						<div className="flex flex-col items-start self-stretch bg-[#F9F1F8] py-4 pl-4 ml-7 gap-[7px] rounded-[14px]">
							<span className="text-[#382940] text-sm font-bold" >
								BB   Berry Bloom  @berrybloom
							</span>
							<span className="text-[#76677C] text-sm" >
								The pastel palette is such a dream. Thank you for sharing!
							</span>
							<span className="text-[#725693] text-xs" >
								May 10, 2025 · 11:20 AM     Reply  ·  Report
							</span>
						</div>
						<button className="flex flex-col items-start bg-white text-left py-3.5 px-[21px] ml-7 rounded-[14px] border border-solid border-[#EAD8E9]"
							onClick={()=>alert("Pressed!")}>
							<span className="text-[#725693] text-sm font-bold" >
								Add a comment
							</span>
						</button>
						<span className="text-[#76677C] text-xs ml-7" >
							← Previous     1 of 2     Next →
						</span>
					</div>
				</div>
				<div className="flex flex-col items-start self-stretch bg-[#F2E5F2] py-10 gap-[30px]">
					<div className="flex justify-between items-start w-[914px] ml-20">
						<div className="flex flex-col shrink-0 items-start gap-2">
							<span className="text-[#382940] text-xl font-bold mr-[33px]" >
								✿  Flaur Bee Houses
							</span>
							<span className="text-[#76677C] text-sm" >
								A little corner for big imaginations.
							</span>
						</div>
						<div className="flex flex-col shrink-0 items-start gap-2.5">
							<span className="text-[#725693] text-[11px] font-bold mr-[55px]" >
								EXPLORE
							</span>
							<span className="text-[#76677C] text-sm mr-[37px]" >
								All houses
							</span>
							<span className="text-[#76677C] text-sm" >
								Featured builds
							</span>
							<span className="text-[#76677C] text-sm mr-[33px]" >
								Categories
							</span>
						</div>
						<div className="flex flex-col shrink-0 items-start gap-2.5">
							<span className="text-[#725693] text-[11px] font-bold mr-[65px]" >
								COMMUNITY
							</span>
							<span className="text-[#76677C] text-sm mr-[97px]" >
								About
							</span>
							<span className="text-[#76677C] text-sm mr-[84px]" >
								Contact
							</span>
							<span className="text-[#76677C] text-sm" >
								Share your thoughts
							</span>
						</div>
						<div className="flex flex-col items-start w-[89px] gap-2.5">
							<span className="text-[#725693] text-[11px] font-bold" >
								FOLLOW ALONG
							</span>
							<div className="flex items-center self-stretch py-[1px] gap-1.5">
								<img
									src={"https://storage.googleapis.com/tagjs-prod.appspot.com/v1/795Jds3RmY/u12gj465_expires_30_days.png"} 
									className="w-4 h-4 object-fill"
								/>
								<span className="text-[#7A6384] text-[13px]" >
									Discord
								</span>
							</div>
							<div className="flex items-center self-stretch py-[1px] gap-1.5">
								<img
									src={"https://storage.googleapis.com/tagjs-prod.appspot.com/v1/795Jds3RmY/lh714vvv_expires_30_days.png"} 
									className="w-4 h-4 object-fill"
								/>
								<span className="text-[#7A6384] text-[13px]" >
									Facebook
								</span>
							</div>
							<div className="flex items-center self-stretch py-[1px] gap-1.5">
								<img
									src={"https://storage.googleapis.com/tagjs-prod.appspot.com/v1/795Jds3RmY/fd0fkbtw_expires_30_days.png"} 
									className="w-4 h-4 object-fill"
								/>
								<span className="text-[#7A6384] text-[13px]" >
									Instagram
								</span>
							</div>
						</div>
					</div>
					<span className="text-[#76677C] text-xs ml-20" >
						© 2025 Flaur Bee Houses  ·  An independent fan showcase, not affiliated with Roblox.
					</span>
				</div>
			</div>
		</div>
	)
}