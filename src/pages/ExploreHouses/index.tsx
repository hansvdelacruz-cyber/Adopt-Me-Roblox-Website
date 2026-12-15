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
						<span className="text-[#725693] text-sm font-bold mr-[30px]" >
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
				<div className="flex flex-col items-start self-stretch pt-[42px] pr-20">
					<div className="flex flex-col items-start mb-[52px] ml-20 gap-2">
						<span className="text-[#725693] text-xs font-bold mr-[311px]" >
							THE HOUSE COLLECTION
						</span>
						<span className="text-[#382940] text-3xl font-bold mr-[200px]" >
							Browse the builds
						</span>
						<span className="text-[#76677C] text-[15px]" >
							Pick a style or theme and find something you want to take next.
						</span>
					</div>
					<div className="flex items-center bg-white p-[19px] mb-[52px] ml-20 gap-3.5 rounded-[18px] border border-solid border-[#EAD8E9]">
						<div className="flex flex-col shrink-0 items-start bg-[#F9F1F8] py-4 pl-[15px] pr-[149px] rounded-xl">
							<span className="text-[#76677C] text-sm" >
								⌕  Search houses, styles, or house types
							</span>
						</div>
						<button className="flex flex-col shrink-0 items-start bg-white text-left py-3.5 px-[21px] rounded-[14px] border border-solid border-[#EAD8E9]"
							onClick={()=>alert("Pressed!")}>
							<span className="text-[#725693] text-sm font-bold" >
								All categories  ▾
							</span>
						</button>
						<button className="flex flex-col shrink-0 items-start bg-white text-left py-3.5 px-[21px] rounded-[14px] border border-solid border-[#EAD8E9]"
							onClick={()=>alert("Pressed!")}>
							<span className="text-[#725693] text-sm font-bold" >
								Newest  ▾
							</span>
						</button>
						<button className="flex flex-col shrink-0 items-start bg-[#A784C6] text-left py-[13px] px-5 rounded-[14px] border-0"
							onClick={()=>alert("Pressed!")}>
							<span className="text-white text-sm font-bold" >
								Search
							</span>
						</button>
					</div>
					<div className="flex flex-col items-start self-stretch pb-2 mb-[52px] ml-20 gap-1.5">
						<span className="text-[#7A6384] text-[11px] font-bold" >
							HOME STYLES
						</span>
						<div className="flex items-center self-stretch gap-2">
							<button className="flex flex-col shrink-0 items-start bg-[#A87CC4] text-left py-1.5 px-[11px] rounded-[14px] border border-solid border-[#E2D1E8]"
								onClick={()=>alert("Pressed!")}>
								<span className="text-white text-xs" >
									Tiny Home
								</span>
							</button>
							<button className="flex flex-col shrink-0 items-start bg-[#F7EDF9] text-left py-1.5 px-[11px] rounded-[14px] border border-solid border-[#E2D1E8]"
								onClick={()=>alert("Pressed!")}>
								<span className="text-[#472D54] text-xs" >
									Queenslander Home
								</span>
							</button>
							<button className="flex flex-col shrink-0 items-start bg-[#F7EDF9] text-left py-1.5 px-[11px] rounded-[14px] border border-solid border-[#E2D1E8]"
								onClick={()=>alert("Pressed!")}>
								<span className="text-[#472D54] text-xs" >
									Gingerbread Home
								</span>
							</button>
							<button className="flex flex-col shrink-0 items-start bg-[#F7EDF9] text-left py-1.5 px-[11px] rounded-[14px] border border-solid border-[#E2D1E8]"
								onClick={()=>alert("Pressed!")}>
								<span className="text-[#472D54] text-xs" >
									Bunker Home
								</span>
							</button>
							<button className="flex flex-col shrink-0 items-start bg-[#F7EDF9] text-left py-1.5 px-[11px] rounded-[14px] border border-solid border-[#E2D1E8]"
								onClick={()=>alert("Pressed!")}>
								<span className="text-[#472D54] text-xs" >
									Tree Home
								</span>
							</button>
						</div>
						<div className="flex items-center self-stretch gap-2">
							<button className="flex flex-col shrink-0 items-start bg-[#F7EDF9] text-left py-1.5 px-[11px] rounded-[14px] border border-solid border-[#E2D1E8]"
								onClick={()=>alert("Pressed!")}>
								<span className="text-[#472D54] text-xs" >
									Mountain House
								</span>
							</button>
							<button className="flex flex-col shrink-0 items-start bg-[#F7EDF9] text-left py-1.5 px-[11px] rounded-[14px] border border-solid border-[#E2D1E8]"
								onClick={()=>alert("Pressed!")}>
								<span className="text-[#472D54] text-xs" >
									Sandcastle Home
								</span>
							</button>
							<button className="flex flex-col shrink-0 items-start bg-[#F7EDF9] text-left py-1.5 px-[11px] rounded-[14px] border border-solid border-[#E2D1E8]"
								onClick={()=>alert("Pressed!")}>
								<span className="text-[#472D54] text-xs" >
									Family Home
								</span>
							</button>
							<button className="flex flex-col shrink-0 items-start bg-[#F7EDF9] text-left py-1.5 px-[11px] rounded-[14px] border border-solid border-[#E2D1E8]"
								onClick={()=>alert("Pressed!")}>
								<span className="text-[#472D54] text-xs" >
									Fairytale Castle Home
								</span>
							</button>
							<button className="flex flex-col shrink-0 items-start bg-[#F7EDF9] text-left py-1.5 px-[11px] rounded-[14px] border border-solid border-[#E2D1E8]"
								onClick={()=>alert("Pressed!")}>
								<span className="text-[#472D54] text-xs" >
									Haunted House
								</span>
							</button>
						</div>
						<span className="text-[#7A6384] text-[11px] font-bold" >
							THEMES
						</span>
						<div className="flex items-center self-stretch gap-2">
							<button className="flex flex-col shrink-0 items-start bg-[#F7EDF9] text-left py-1.5 px-[11px] rounded-[14px] border border-solid border-[#E2D1E8]"
								onClick={()=>alert("Pressed!")}>
								<span className="text-[#472D54] text-xs" >
									Christmas
								</span>
							</button>
							<button className="flex flex-col shrink-0 items-start bg-[#F7EDF9] text-left py-1.5 px-[11px] rounded-[14px] border border-solid border-[#E2D1E8]"
								onClick={()=>alert("Pressed!")}>
								<span className="text-[#472D54] text-xs" >
									Gothic
								</span>
							</button>
							<button className="flex flex-col shrink-0 items-start bg-[#F7EDF9] text-left py-1.5 px-[11px] rounded-[14px] border border-solid border-[#E2D1E8]"
								onClick={()=>alert("Pressed!")}>
								<span className="text-[#472D54] text-xs" >
									Halloween
								</span>
							</button>
							<button className="flex flex-col shrink-0 items-start bg-[#F7EDF9] text-left py-1.5 px-[11px] rounded-[14px] border border-solid border-[#E2D1E8]"
								onClick={()=>alert("Pressed!")}>
								<span className="text-[#472D54] text-xs" >
									Capybara
								</span>
							</button>
							<button className="flex flex-col shrink-0 items-start bg-[#F7EDF9] text-left py-1.5 px-[11px] rounded-[14px] border border-solid border-[#E2D1E8]"
								onClick={()=>alert("Pressed!")}>
								<span className="text-[#472D54] text-xs" >
									Hello Kitty
								</span>
							</button>
							<button className="flex flex-col shrink-0 items-start bg-[#F7EDF9] text-left py-1.5 px-[11px] rounded-[14px] border border-solid border-[#E2D1E8]"
								onClick={()=>alert("Pressed!")}>
								<span className="text-[#472D54] text-xs" >
									Other
								</span>
							</button>
						</div>
					</div>
					<div className="flex flex-col items-start self-stretch mb-[52px] ml-20 gap-[22px]">
						<span className="text-[#76677C] text-sm" >
							12 builds in the collection
						</span>
						<div className="flex items-start self-stretch gap-5">
							<div className="flex flex-1 flex-col items-start bg-white py-[13px] gap-3 rounded-[20px] border border-solid border-[#EAD8E9]">
								<img
									src={"https://storage.googleapis.com/tagjs-prod.appspot.com/v1/795Jds3RmY/t08cfo5j_expires_30_days.png"} 
									className="w-[281px] h-[170px] ml-[13px] rounded-2xl object-fill"
								/>
								<button className="flex flex-col items-start bg-[#EEE3F5] text-left py-[7px] px-[11px] ml-[13px] rounded-[10px] border-0"
									onClick={()=>alert("Pressed!")}>
									<span className="text-[#725693] text-[11px] font-bold" >
										Tiny Home
									</span>
								</button>
								<span className="text-[#382940] text-lg font-bold ml-[13px]" >
									Blossom Cottage
								</span>
								<span className="text-[#76677C] text-[13px] w-[245px] ml-[13px]" >
									A little pastel haven made for slow, cozy days.
								</span>
								<span className="text-[#725693] text-[13px] font-bold ml-[13px]" >
									View details  →
								</span>
							</div>
							<div className="flex flex-1 flex-col items-start bg-white py-[13px] gap-3 rounded-[20px] border border-solid border-[#EAD8E9]">
								<img
									src={"https://storage.googleapis.com/tagjs-prod.appspot.com/v1/795Jds3RmY/9s3t475o_expires_30_days.png"} 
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
									src={"https://storage.googleapis.com/tagjs-prod.appspot.com/v1/795Jds3RmY/m8ir6nyu_expires_30_days.png"} 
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
									src={"https://storage.googleapis.com/tagjs-prod.appspot.com/v1/795Jds3RmY/0mb8xuyl_expires_30_days.png"} 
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
						<div className="flex items-start self-stretch gap-5">
							<div className="flex flex-1 flex-col items-start bg-white py-[13px] gap-3 rounded-[20px] border border-solid border-[#EAD8E9]">
								<img
									src={"https://storage.googleapis.com/tagjs-prod.appspot.com/v1/795Jds3RmY/w88j04yj_expires_30_days.png"} 
									className="w-[281px] h-[170px] ml-[13px] rounded-2xl object-fill"
								/>
								<button className="flex flex-col items-start bg-[#EEE3F5] text-left py-[7px] px-[11px] ml-[13px] rounded-[10px] border-0"
									onClick={()=>alert("Pressed!")}>
									<span className="text-[#725693] text-[11px] font-bold" >
										Queenslander
									</span>
								</button>
								<span className="text-[#382940] text-lg font-bold ml-[13px]" >
									Pastel Daydream
								</span>
								<span className="text-[#76677C] text-[13px] w-[248px] ml-[13px]" >
									A light-filled retreat with a sweet vintage touch.
								</span>
								<span className="text-[#725693] text-[13px] font-bold ml-[13px]" >
									View details  →
								</span>
							</div>
							<div className="flex flex-1 flex-col items-start bg-white py-[13px] gap-3 rounded-[20px] border border-solid border-[#EAD8E9]">
								<img
									src={"https://storage.googleapis.com/tagjs-prod.appspot.com/v1/795Jds3RmY/n1mkryvy_expires_30_days.png"} 
									className="w-[281px] h-[170px] ml-[13px] rounded-2xl object-fill"
								/>
								<button className="flex flex-col items-start bg-[#EEE3F5] text-left py-[7px] px-[11px] ml-[13px] rounded-[10px] border-0"
									onClick={()=>alert("Pressed!")}>
									<span className="text-[#725693] text-[11px] font-bold" >
										Cozy Cabin
									</span>
								</button>
								<span className="text-[#382940] text-lg font-bold ml-[13px]" >
									Forest Nook
								</span>
								<span className="text-[#76677C] text-[13px] w-[257px] ml-[13px]" >
									A peaceful little escape tucked among the trees.
								</span>
								<span className="text-[#725693] text-[13px] font-bold ml-[13px]" >
									View details  →
								</span>
							</div>
							<div className="flex flex-1 flex-col items-start bg-white py-[13px] gap-3 rounded-[20px] border border-solid border-[#EAD8E9]">
								<img
									src={"https://storage.googleapis.com/tagjs-prod.appspot.com/v1/795Jds3RmY/zjn7vrlw_expires_30_days.png"} 
									className="w-[281px] h-[170px] ml-[13px] rounded-2xl object-fill"
								/>
								<button className="flex flex-col items-start bg-[#EEE3F5] text-left py-[7px] px-[11px] ml-[13px] rounded-[10px] border-0"
									onClick={()=>alert("Pressed!")}>
									<span className="text-[#725693] text-[11px] font-bold" >
										Apartment
									</span>
								</button>
								<span className="text-[#382940] text-lg font-bold ml-[13px]" >
									Strawberry Suite
								</span>
								<span className="text-[#76677C] text-[13px] ml-[13px]" >
									Small space, big personality and lots of pink.
								</span>
								<span className="text-[#725693] text-[13px] font-bold ml-[13px]" >
									View details  →
								</span>
							</div>
							<div className="flex flex-1 flex-col items-start bg-white py-[13px] gap-3 rounded-[20px] border border-solid border-[#EAD8E9]">
								<img
									src={"https://storage.googleapis.com/tagjs-prod.appspot.com/v1/795Jds3RmY/u6uw3z3a_expires_30_days.png"} 
									className="w-[281px] h-[170px] ml-[13px] rounded-2xl object-fill"
								/>
								<button className="flex flex-col items-start bg-[#EEE3F5] text-left py-[7px] px-[11px] ml-[13px] rounded-[10px] border-0"
									onClick={()=>alert("Pressed!")}>
									<span className="text-[#725693] text-[11px] font-bold" >
										Estate House
									</span>
								</button>
								<span className="text-[#382940] text-lg font-bold ml-[13px]" >
									Sweetheart Estate
								</span>
								<span className="text-[#76677C] text-[13px] ml-[13px]" >
									A grand home with a soft, romantic twist.
								</span>
								<span className="text-[#725693] text-[13px] font-bold ml-[13px]" >
									View details  →
								</span>
							</div>
						</div>
					</div>
					<div className="flex items-center mb-16 ml-20 gap-2.5">
						<button className="flex flex-col shrink-0 items-start bg-white text-left py-3.5 px-[21px] rounded-[14px] border border-solid border-[#EAD8E9]"
							onClick={()=>alert("Pressed!")}>
							<span className="text-[#725693] text-sm font-bold" >
								← Previous
							</span>
						</button>
						<button className="flex flex-col shrink-0 items-start bg-[#A784C6] text-left py-[13px] px-5 rounded-[14px] border-0"
							onClick={()=>alert("Pressed!")}>
							<span className="text-white text-sm font-bold" >
								1
							</span>
						</button>
						<button className="flex flex-col shrink-0 items-start bg-white text-left py-3.5 px-[21px] rounded-[14px] border border-solid border-[#EAD8E9]"
							onClick={()=>alert("Pressed!")}>
							<span className="text-[#725693] text-sm font-bold" >
								2
							</span>
						</button>
						<button className="flex flex-col shrink-0 items-start bg-white text-left py-3.5 px-[21px] rounded-[14px] border border-solid border-[#EAD8E9]"
							onClick={()=>alert("Pressed!")}>
							<span className="text-[#725693] text-sm font-bold" >
								Next →
							</span>
						</button>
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
									src={"https://storage.googleapis.com/tagjs-prod.appspot.com/v1/795Jds3RmY/ph5ic6c1_expires_30_days.png"} 
									className="w-4 h-4 object-fill"
								/>
								<span className="text-[#7A6384] text-[13px]" >
									Discord
								</span>
							</div>
							<div className="flex items-center self-stretch py-[1px] gap-1.5">
								<img
									src={"https://storage.googleapis.com/tagjs-prod.appspot.com/v1/795Jds3RmY/vi4nhbw9_expires_30_days.png"} 
									className="w-4 h-4 object-fill"
								/>
								<span className="text-[#7A6384] text-[13px]" >
									Facebook
								</span>
							</div>
							<div className="flex items-center self-stretch py-[1px] gap-1.5">
								<img
									src={"https://storage.googleapis.com/tagjs-prod.appspot.com/v1/795Jds3RmY/8j93lm4a_expires_30_days.png"} 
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