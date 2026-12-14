import { Link } from "react-router-dom";

export default function AboutPage() {
	return (
		<div className="flex flex-col bg-white">
			<div className="self-stretch bg-[#FFF9FC]">
				<div className="flex flex-wrap items-center self-stretch bg-[#FFFAFD] py-[22px] px-5 sm:px-8 lg:px-20 gap-4 lg:gap-[38px]">
					<Link to="/" aria-label="Flaur Bee Houses home" className="flex shrink-0 items-center gap-3.5">
						<span className="text-[#A784C6] text-[27px] font-bold">
							✿
						</span>
						<div className="flex flex-col shrink-0 items-start gap-0.5">
							<span className="text-[#382940] text-lg font-bold">
								Flaur Bee Houses
							</span>
							<span className="text-[#76677C] text-[9px] font-bold mr-9">
								A LITTLE WORLD OF HOME
							</span>
						</div>
					</Link>
					<nav aria-label="Public navigation" className="flex flex-1 flex-wrap justify-center items-center gap-x-5 gap-y-1">
						<Link to="/" className="text-[#76677C] text-sm hover:text-[#725693]">
							Home
						</Link>
						<Link to="/houses" className="text-[#76677C] text-sm hover:text-[#725693]">
							Explore Houses
						</Link>
						<Link to="/About" aria-current="page" className="text-[#725693] text-sm font-bold">
							About
						</Link>
						<Link to="/contact" className="text-[#76677C] text-sm hover:text-[#725693]">
							Contact
						</Link>
					</nav>
					<Link to="/houses" className="flex shrink-0 items-start bg-[#A784C6] text-left py-[13px] px-5 rounded-[14px]">
						<span className="text-white text-sm font-bold">
							Explore houses  ↗
						</span>
					</Link>
				</div>
				<div className="self-stretch pt-[42px]">
					<div className="flex items-center self-stretch bg-[#EEE3F5] p-[42px] mb-[52px] ml-20 mr-28 gap-11 rounded-[26px]">
						<div className="flex flex-1 flex-col items-start pb-[76px] gap-[18px]">
							<div className="flex flex-col items-start bg-[#EEE3F5] text-left py-[7px] px-[11px] rounded-[10px]">
								<span className="text-[#725693] text-[11px] font-bold" >
									✿  OUR LITTLE STORY
								</span>
							</div>
							<span className="text-[#382940] text-[42px] font-bold w-[318px]" >
								A little world,\nmade with love.
							</span>
							<span className="text-[#76677C] text-base w-[481px]" >
								Flaur Bee Houses is a cozy corner for sharing imaginative Adopt Me builds and the details that make each one feel like home.
							</span>
							<Link to="/houses" className="flex flex-col items-start bg-[#A784C6] text-left py-[13px] px-5 rounded-[14px]">
								<span className="text-white text-sm font-bold" >
									Explore the collection
								</span>
							</Link>
						</div>
						<img
							src={"https://storage.googleapis.com/tagjs-prod.appspot.com/v1/795Jds3RmY/l3zobzez_expires_30_days.png"} 
							className="flex-1 h-[340px] rounded-2xl object-fill"
						/>
					</div>
					<div className="flex flex-col items-start self-stretch mb-[52px] ml-20 mr-[360px] gap-[18px]">
						<div className="flex flex-col items-start gap-2">
							<span className="text-[#725693] text-xs font-bold mr-[350px]" >
								HELLO, FRIEND
							</span>
							<span className="text-[#382940] text-3xl font-bold" >
								Welcome to Flaur Bee Houses
							</span>
						</div>
						<span className="text-[#76677C] text-[17px]" >
							From a tiny cottage to a grand mansion, every build starts with a little imagination. This showcase celebrates the joy of decorating, creating, and sharing spaces with a kind community.
						</span>
					</div>
					<div className="flex items-center self-stretch mb-[52px] ml-20 mr-[154px] gap-[18px]">
						<div className="flex flex-1 flex-col items-start bg-white pt-7 rounded-[20px]">
							<span className="text-[#725693] text-[28px] font-bold mb-3 ml-7" >
								♡
							</span>
							<span className="text-[#382940] text-lg font-bold mb-3 ml-7" >
								Made with care
							</span>
							<span className="text-[#76677C] text-sm mb-[60px] ml-7" >
								Thoughtful spaces and delightful details.
							</span>
						</div>
						<div className="flex flex-1 flex-col items-start bg-white pt-7 rounded-[20px]">
							<span className="text-[#725693] text-[28px] font-bold mb-3 ml-7" >
								✿
							</span>
							<span className="text-[#382940] text-lg font-bold mb-3 ml-7" >
								Creative inspiration
							</span>
							<span className="text-[#76677C] text-sm mb-[60px] ml-7" >
								Ideas to make your own world bloom.
							</span>
						</div>
						<div className="flex flex-1 flex-col items-start bg-white pt-7 rounded-[20px]">
							<span className="text-[#725693] text-[28px] font-bold mb-3 ml-7" >
								✦
							</span>
							<span className="text-[#382940] text-lg font-bold mb-3 ml-7" >
								A kind community
							</span>
							<span className="text-[#76677C] text-sm mb-[60px] ml-7" >
								A welcoming place to share the love.
							</span>
						</div>
					</div>
					<div className="flex flex-col items-start self-stretch bg-[#F8DCE9] py-[34px] pl-[34px] mb-16 mx-20 gap-[15px] rounded-[22px]">
						<span className="text-[#382940] text-[26px] font-bold" >
							Ready to find your favorite?
						</span>
						<span className="text-[#76677C] text-[15px]" >
							There’s a little something for every kind of dreamer.
						</span>
						<Link to="/houses" className="flex flex-col items-start bg-[#A784C6] text-left py-[13px] px-5 rounded-[14px]">
							<span className="text-white text-sm font-bold" >
								Browse houses
							</span>
						</Link>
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
							<Link to="/houses" className="text-[#76677C] text-sm mr-[37px] hover:text-[#725693]">
								All houses
							</Link>
							<Link to="/houses" className="text-[#76677C] text-sm hover:text-[#725693]">
								Featured builds
							</Link>
							<Link to="/houses" className="text-[#76677C] text-sm mr-[33px] hover:text-[#725693]">
								Categories
							</Link>
						</div>
						<div className="flex flex-col shrink-0 items-start gap-2.5">
							<span className="text-[#725693] text-[11px] font-bold mr-[65px]" >
								COMMUNITY
							</span>
							<Link to="/About" className="text-[#76677C] text-sm mr-[97px] hover:text-[#725693]">
								About
							</Link>
							<Link to="/contact" className="text-[#76677C] text-sm mr-[84px] hover:text-[#725693]">
								Contact
							</Link>
							<Link to="/contact" className="text-[#76677C] text-sm hover:text-[#725693]">
								Share your thoughts
							</Link>
						</div>
						<div className="flex flex-col items-start w-[89px] gap-2.5">
							<span className="text-[#725693] text-[11px] font-bold" >
								FOLLOW ALONG
							</span>
							<div className="flex items-center self-stretch py-[1px] gap-1.5">
								<img
									src={"https://storage.googleapis.com/tagjs-prod.appspot.com/v1/795Jds3RmY/jiqy10jb_expires_30_days.png"} 
									className="w-4 h-4 object-fill"
								/>
								<span className="text-[#7A6384] text-[13px]" >
									Discord
								</span>
							</div>
							<div className="flex items-center self-stretch py-[1px] gap-1.5">
								<img
									src={"https://storage.googleapis.com/tagjs-prod.appspot.com/v1/795Jds3RmY/xrqcf2sx_expires_30_days.png"} 
									className="w-4 h-4 object-fill"
								/>
								<span className="text-[#7A6384] text-[13px]" >
									Facebook
								</span>
							</div>
							<div className="flex items-center self-stretch py-[1px] gap-1.5">
								<img
									src={"https://storage.googleapis.com/tagjs-prod.appspot.com/v1/795Jds3RmY/zad3e2z2_expires_30_days.png"} 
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
	);
}