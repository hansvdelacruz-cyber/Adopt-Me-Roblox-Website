import { Link } from 'react-router-dom';

export default function Home() {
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
								A LITTLE WORLD OF PRETTY HOMES FOR YOU
							</span>
						</div>
					</div>
					<div className="flex flex-1 justify-center items-center">
						<Link to="/Home" className="text-[#725693] text-sm font-bold mr-[31px]">
							Home
						</Link>
						<Link to="/ExploreHouses" className="text-[#76677C] text-sm mr-[31px] hover:text-[#725693]">
							Explore Houses
						</Link>
						<Link to="/About" className="text-[#76677C] text-sm mr-[30px] hover:text-[#725693]">
							About
						</Link>
						<Link to="/Contact" className="text-[#76677C] text-sm hover:text-[#725693]">
							Contact
						</Link>
					</div>
					<Link to="/ExploreHouses" className="flex flex-col shrink-0 items-start bg-[#A784C6] text-left py-[13px] px-5 rounded-[14px] border-0">
						<span className="text-white text-sm font-bold" >
							Explore houses  ↗
						</span>
					</Link>
				</div>
				<div className="self-stretch pt-[42px]">
					<div className="flex items-center self-stretch bg-[#EEE3F5] p-12 mb-[52px] mx-20 gap-[30px] rounded-[28px]">
						<div className="flex flex-1 flex-col items-start pb-[129px] gap-[18px]">
							<button className="flex flex-col items-start bg-[#EEE3F5] text-left py-[7px] px-[11px] rounded-[10px] border-0"
								onClick={()=>alert("Pressed!")}>
								<span className="text-[#725693] text-[11px] font-bold" >
									✦  A LITTLE WORLD OF HOME
								</span>
							</button>
							<span className="text-[#382940] text-5xl font-bold" >
								Browse Your Dream Home.
							</span>
							<span className="text-[#76677C] text-base" >
								Christmas, Halloween, Gothic, Cute Cores, Sanrios, Pony and etc. All kinds of houses are here for you to explore.
							</span>
							<Link to="/ExploreHouses" className="flex flex-col items-start bg-[#A784C6] text-left py-[13px] px-5 rounded-[14px] border-0">
								<span className="text-white text-sm font-bold" >
									Explore houses  →
								</span>
							</Link>
						</div>
						<img
							src={"https://storage.googleapis.com/tagjs-prod.appspot.com/v1/795Jds3RmY/ohufy4jr_expires_30_days.png"} 
							className="flex-1 h-[330px] rounded-2xl object-fill"
						/>
					</div>
					<div className="flex flex-col items-start self-stretch mb-[52px] ml-20 mr-[399px] gap-[22px]">
						<div className="flex flex-col items-start gap-2">
							<span className="text-[#725693] text-xs font-bold mr-[253px]" >
								HANDPICKED FOR YOU
							</span>
							<span className="text-[#382940] text-3xl font-bold mr-[146px]" >
								Featured houses
							</span>
							<span className="text-[#76677C] text-[15px]" >
								This website has a lot of beautiful houses for you to explore.
							</span>
						</div>
						<div className="flex items-center self-stretch gap-5">
							<div className="flex flex-1 flex-col items-start bg-white py-[13px] gap-3 rounded-[20px] border border-solid border-[#EAD8E9]">
								<img
									src={"https://storage.googleapis.com/tagjs-prod.appspot.com/v1/795Jds3RmY/81u5n2ih_expires_30_days.png"} 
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
								<span className="text-[#76677C] text-[13px] ml-[13px]" >
									A pink garden cottage with a flower path and a reading nook.
								</span>
								<span className="text-[#725693] text-[13px] font-bold ml-[13px]" >
									View details  →
								</span>
							</div>
							<div className="flex flex-1 flex-col items-start bg-white py-[13px] gap-3 rounded-[20px] border border-solid border-[#EAD8E9]">
								<img
									src={"https://storage.googleapis.com/tagjs-prod.appspot.com/v1/795Jds3RmY/u10ydkw3_expires_30_days.png"} 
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
									Lavender trim, a tiny fountain, and room for a slow afternoon.
								</span>
								<span className="text-[#725693] text-[13px] font-bold ml-[13px]" >
									View details  →
								</span>
							</div>
							<div className="flex flex-1 flex-col items-start bg-white py-[13px] gap-3 rounded-[20px] border border-solid border-[#EAD8E9]">
								<img
									src={"https://storage.googleapis.com/tagjs-prod.appspot.com/v1/795Jds3RmY/oa6eh0jl_expires_30_days.png"} 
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
								<span className="text-[#76677C] text-[13px] w-[263px] ml-[13px]" >
									Built among the branches, with a lantern-lit path home.
								</span>
								<span className="text-[#725693] text-[13px] font-bold ml-[13px]" >
									View details  →
								</span>
							</div>
						</div>
					</div>
					<div className="flex flex-col items-start self-stretch mb-[52px] ml-20 mr-[399px] gap-[22px]">
						<div className="flex flex-col items-start gap-2">
							<span className="text-[#725693] text-xs font-bold mr-[133px]" >
								FRESH FROM THE STUDIO
							</span>
							<span className="text-[#382940] text-3xl font-bold mr-[60px]" >
								Recently added
							</span>
							<span className="text-[#76677C] text-[15px]" >
								New spaces to spark your next big idea.
							</span>
						</div>
						<div className="flex items-center self-stretch gap-5">
							<div className="flex flex-1 flex-col items-start bg-white py-[13px] gap-3 rounded-[20px] border border-solid border-[#EAD8E9]">
								<img
									src={"https://storage.googleapis.com/tagjs-prod.appspot.com/v1/795Jds3RmY/yptzq37s_expires_30_days.png"} 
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
								<span className="text-[#76677C] text-[13px] w-[223px] ml-[13px]" >
									A lived-in family room with space for everyone’s favorite chair.
								</span>
								<span className="text-[#725693] text-[13px] font-bold ml-[13px]" >
									View details  →
								</span>
							</div>
							<div className="flex flex-1 flex-col items-start bg-white py-[13px] gap-3 rounded-[20px] border border-solid border-[#EAD8E9]">
								<img
									src={"https://storage.googleapis.com/tagjs-prod.appspot.com/v1/795Jds3RmY/om0ib47k_expires_30_days.png"} 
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
								<span className="text-[#76677C] text-[13px] w-[263px] ml-[13px]" >
									Built among the branches, with a lantern-lit path home.
								</span>
								<span className="text-[#725693] text-[13px] font-bold ml-[13px]" >
									View details  →
								</span>
							</div>
							<div className="flex flex-1 flex-col items-start bg-white py-[13px] gap-3 rounded-[20px] border border-solid border-[#EAD8E9]">
								<img
									src={"https://storage.googleapis.com/tagjs-prod.appspot.com/v1/795Jds3RmY/0bc9efcg_expires_30_days.png"} 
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
									Lavender trim, a tiny fountain, and room for a slow afternoon.
								</span>
								<span className="text-[#725693] text-[13px] font-bold ml-[13px]" >
									View details  →
								</span>
							</div>
						</div>
					</div>
					<div className="flex flex-col items-start self-stretch mb-[52px] ml-20 mr-[146px] gap-[22px]">
						<div className="flex flex-col items-start gap-2">
							<span className="text-[#725693] text-xs font-bold mr-[166px]" >
								FIND YOUR FAVORITE
							</span>
							<span className="text-[#382940] text-3xl font-bold" >
								Pick a kind of home
							</span>
							<span className="text-[#76677C] text-[15px]" >
								Start with a style, then make it your own.
							</span>
						</div>
						<div className="flex items-center self-stretch gap-[18px]">
							<div className="flex flex-1 flex-col items-start bg-[#F9F1F8] pt-6 rounded-[18px]">
								<span className="text-[#725693] text-[28px] font-bold mb-2.5 ml-6" >
									♡
								</span>
								<span className="text-[#382940] text-[17px] font-bold mb-2.5 ml-6" >
									Tiny homes
								</span>
								<span className="text-[#76677C] text-[13px] mb-[35px] ml-6" >
									Small-space builds
								</span>
							</div>
							<div className="flex flex-1 flex-col items-start bg-[#F9F1F8] pt-6 rounded-[18px]">
								<span className="text-[#725693] text-[28px] font-bold mb-2.5 ml-6" >
									✦
								</span>
								<span className="text-[#382940] text-[17px] font-bold mb-2.5 ml-6" >
									Queenslanders
								</span>
								<span className="text-[#76677C] text-[13px] mb-[35px] ml-6" >
									Verandah charm
								</span>
							</div>
							<div className="flex flex-1 flex-col items-start bg-[#F9F1F8] pt-6 rounded-[18px]">
								<span className="text-[#725693] text-[28px] font-bold mb-2.5 ml-6" >
									✿
								</span>
								<span className="text-[#382940] text-[17px] font-bold mb-2.5 ml-6" >
									Haunted houses
								</span>
								<span className="text-[#76677C] text-[13px] mb-[35px] ml-6" >
									Spooky stories
								</span>
							</div>
							<div className="flex flex-1 flex-col items-start bg-[#F9F1F8] pt-6 rounded-[18px]">
								<span className="text-[#725693] text-[28px] font-bold mb-2.5 ml-6" >
									⌂
								</span>
								<span className="text-[#382940] text-[17px] font-bold mb-2.5 ml-6" >
									Tree homes
								</span>
								<span className="text-[#76677C] text-[13px] mb-[35px] ml-6" >
									Up in the trees
								</span>
							</div>
						</div>
					</div>
					<div className="flex flex-col items-start self-stretch bg-[#F8DCE9] py-[38px] pl-[38px] pr-[231px] mb-16 mx-20 gap-3 rounded-3xl">
						<span className="text-[#725693] text-xs font-bold" >
							BUILT WITH HEART  ✿
						</span>
						<span className="text-[#382940] text-[27px] font-bold" >
							A cozy community for creative minds
						</span>
						<span className="text-[#76677C] text-[15px]" >
							Come explore, share a kind word, and find inspiration for your own little world.
						</span>
						<button className="flex flex-col items-start bg-white text-left py-3.5 px-[21px] rounded-[14px] border border-solid border-[#EAD8E9]"
							onClick={()=>alert("Pressed!")}>
							<span className="text-[#725693] text-sm font-bold" >
								Get to know us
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
									src={"https://storage.googleapis.com/tagjs-prod.appspot.com/v1/795Jds3RmY/a6pf0y1x_expires_30_days.png"} 
									className="w-4 h-4 object-fill"
								/>
								<span className="text-[#7A6384] text-[13px]" >
									Discord
								</span>
							</div>
							<div className="flex items-center self-stretch py-[1px] gap-1.5">
								<img
									src={"https://storage.googleapis.com/tagjs-prod.appspot.com/v1/795Jds3RmY/1amug45y_expires_30_days.png"} 
									className="w-4 h-4 object-fill"
								/>
								<span className="text-[#7A6384] text-[13px]" >
									Facebook
								</span>
							</div>
							<div className="flex items-center self-stretch py-[1px] gap-1.5">
								<img
									src={"https://storage.googleapis.com/tagjs-prod.appspot.com/v1/795Jds3RmY/fmf0440u_expires_30_days.png"} 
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