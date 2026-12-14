import React, {useState} from "react";
export default () => {
	const [input1, onChangeInput1] = useState('');
	return (
		<div className="flex flex-col bg-white">
			<div className="self-stretch bg-[#FFF9FC] overflow-hidden">
				<div className="flex items-center self-stretch">
					<div className="flex flex-col items-start bg-[#F1E5F2] w-[245px] pt-6 px-6">
						<span className="text-[#382940] text-lg font-bold mb-3" >
							✿  Flaur Bee Houses
						</span>
						<span className="text-[#725693] text-[10px] font-bold mb-3" >
							CREATOR STUDIO
						</span>
						<div className="flex flex-col self-stretch pt-[25px] mb-3 gap-[5px]">
							<div className="flex flex-col items-start self-stretch py-3.5 pl-[13px] rounded-xl">
								<span className="text-[#76677C] text-[13px]" >
									◫   Overview
								</span>
							</div>
							<div className="flex flex-col items-start self-stretch py-3.5 pl-[13px] rounded-xl">
								<span className="text-[#76677C] text-[13px]" >
									⌂   Houses
								</span>
							</div>
							<div className="flex flex-col items-start self-stretch py-3.5 pl-[13px] rounded-xl">
								<span className="text-[#76677C] text-[13px]" >
									＋   Add new house
								</span>
							</div>
							<input
								placeholder="▦   Categories"
								value={input1}
								onChange={(event)=>onChangeInput1(event.target.value)}
								className="self-stretch text-[#725693] bg-white text-[13px] font-bold py-3.5 px-[13px] rounded-xl border-0"
							/>
							<div className="flex flex-col items-start self-stretch py-3.5 pl-[13px] rounded-xl">
								<span className="text-[#76677C] text-[13px]" >
									♡   Comments
								</span>
							</div>
							<div className="flex flex-col items-start self-stretch py-3.5 pl-[13px] rounded-xl">
								<span className="text-[#76677C] text-[13px]" >
									✉   Messages
								</span>
							</div>
							<div className="flex flex-col items-start self-stretch py-3.5 pl-[13px] rounded-xl">
								<span className="text-[#76677C] text-[13px]" >
									⚙   Settings
								</span>
							</div>
						</div>
						<div className="flex flex-col items-start pt-60 mb-[259px] gap-3">
							<span className="text-[#725693] text-[13px] font-bold" >
								View public site  ↗
							</span>
							<span className="text-[#76677C] text-[13px] mr-[74px]" >
								Log out
							</span>
						</div>
					</div>
					<div className="flex-1 bg-[#FFFAFD] pt-10 px-11">
						<div className="flex justify-between items-start self-stretch mb-6">
							<div className="flex flex-col shrink-0 items-start gap-[7px]">
								<span className="text-[#382940] text-3xl font-bold mr-[153px]" >
									Categories
								</span>
								<span className="text-[#76677C] text-sm" >
									Keep house styles and themes easy to browse.
								</span>
							</div>
							<button className="flex flex-col shrink-0 items-start bg-[#A784C6] text-left py-3 px-[18px] rounded-xl border-0"
								onClick={()=>alert("Pressed!")}>
								<span className="text-white text-[13px] font-bold" >
									＋  Add category
								</span>
							</button>
						</div>
						<div className="self-stretch bg-white p-[1px] mb-6 rounded-[18px] border border-solid border-[#EAD8E9]">
							<div className="flex items-center self-stretch bg-[#F9F1F8] py-4">
								<div className="flex flex-col shrink-0 items-start py-2 pr-[170px] ml-4">
									<span className="text-[#76677C] text-[11px] font-bold" >
										CATEGORY
									</span>
								</div>
								<div className="flex flex-col shrink-0 items-start py-2 pr-[287px]">
									<span className="text-[#76677C] text-[11px] font-bold" >
										DESCRIPTION
									</span>
								</div>
								<div className="flex flex-col shrink-0 items-start py-2 pr-[106px]">
									<span className="text-[#76677C] text-[11px] font-bold" >
										HOUSES
									</span>
								</div>
								<div className="flex flex-col shrink-0 items-start py-2 pr-44">
									<span className="text-[#76677C] text-[11px] font-bold" >
										ACTIONS
									</span>
								</div>
							</div>
							<div className="flex items-center self-stretch bg-white py-4">
								<div className="flex flex-col shrink-0 items-start py-[7px] pr-[140px] ml-4">
									<span className="text-[#382940] text-[13px] font-bold" >
										Cozy cottages
									</span>
								</div>
								<div className="flex flex-col shrink-0 items-start py-[7px] pr-[169px]">
									<span className="text-[#382940] text-[13px]" >
										Small homes with a warm heart
									</span>
								</div>
								<div className="flex flex-col shrink-0 items-start py-[7px] pr-24">
									<span className="text-[#382940] text-[13px]" >
										8 houses
									</span>
								</div>
								<div className="flex flex-col shrink-0 items-start py-[7px] pr-[111px]">
									<span className="text-[#382940] text-[13px]" >
										View   Edit   Delete
									</span>
								</div>
							</div>
							<div className="flex items-center self-stretch bg-white py-4">
								<div className="flex flex-col shrink-0 items-start py-[7px] pr-[120px] ml-4">
									<span className="text-[#382940] text-[13px] font-bold" >
										Dreamy mansions
									</span>
								</div>
								<div className="flex flex-col shrink-0 items-start py-[7px] pr-[156px]">
									<span className="text-[#382940] text-[13px]" >
										Beautiful spaces on a grand scale
									</span>
								</div>
								<div className="flex flex-col shrink-0 items-start py-[7px] pr-24">
									<span className="text-[#382940] text-[13px]" >
										5 houses
									</span>
								</div>
								<div className="flex flex-col shrink-0 items-start py-[7px] pr-[111px]">
									<span className="text-[#382940] text-[13px]" >
										View   Edit   Delete
									</span>
								</div>
							</div>
							<div className="flex items-center self-stretch bg-white py-4">
								<div className="flex flex-col shrink-0 items-start py-[7px] pr-[121px] ml-4">
									<span className="text-[#382940] text-[13px] font-bold" >
										Whimsical worlds
									</span>
								</div>
								<div className="flex flex-col shrink-0 items-start py-[7px] pr-[174px]">
									<span className="text-[#382940] text-[13px]" >
										Imaginative and magical builds
									</span>
								</div>
								<div className="flex flex-col shrink-0 items-start py-[7px] pr-24">
									<span className="text-[#382940] text-[13px]" >
										4 houses
									</span>
								</div>
								<div className="flex flex-col shrink-0 items-start py-[7px] pr-[111px]">
									<span className="text-[#382940] text-[13px]" >
										View   Edit   Delete
									</span>
								</div>
							</div>
							<div className="flex items-center self-stretch bg-white py-4">
								<div className="flex flex-col shrink-0 items-start py-[7px] pr-[145px] ml-4">
									<span className="text-[#382940] text-[13px] font-bold" >
										Family homes
									</span>
								</div>
								<div className="flex flex-col shrink-0 items-start py-[7px] pr-[246px]">
									<span className="text-[#382940] text-[13px]" >
										Room for everyone
									</span>
								</div>
								<div className="flex flex-col shrink-0 items-start py-[7px] pr-24">
									<span className="text-[#382940] text-[13px]" >
										4 houses
									</span>
								</div>
								<div className="flex flex-col shrink-0 items-start py-[7px] pr-[111px]">
									<span className="text-[#382940] text-[13px]" >
										View   Edit   Delete
									</span>
								</div>
							</div>
							<div className="flex items-center self-stretch bg-white py-4">
								<div className="flex flex-col shrink-0 items-start py-[7px] pr-[175px] ml-4">
									<span className="text-[#382940] text-[13px] font-bold" >
										Seasonal
									</span>
								</div>
								<div className="flex flex-col shrink-0 items-start py-[7px] pr-[237px]">
									<span className="text-[#382940] text-[13px]" >
										A little festive magic
									</span>
								</div>
								<div className="flex flex-col shrink-0 items-start py-[7px] pr-24">
									<span className="text-[#382940] text-[13px]" >
										3 houses
									</span>
								</div>
								<div className="flex flex-col shrink-0 items-start py-[7px] pr-[111px]">
									<span className="text-[#382940] text-[13px]" >
										View   Edit   Delete
									</span>
								</div>
							</div>
						</div>
						<div className="flex flex-col items-start self-stretch bg-white pt-[25px] pr-[25px] mb-[168px] rounded-[18px] border border-solid border-[#EAD8E9]">
							<span className="text-[#382940] text-[15px] font-bold mb-4 ml-[25px]" >
								Choose a home style and a theme
							</span>
							<span className="text-[#76677C] text-[13px] mb-4 ml-[25px]" >
								Use these options when you add a build; the public gallery can filter by either.
							</span>
							<span className="text-[#7A6384] text-[11px] font-bold mb-4 ml-[25px]" >
								HOME STYLES
							</span>
							<div className="flex items-center self-stretch mb-4 ml-[25px] gap-2">
								<button className="flex flex-col shrink-0 items-start bg-[#F7EDF9] text-left py-1.5 px-[11px] rounded-[14px] border border-solid border-[#E2D1E8]"
									onClick={()=>alert("Pressed!")}>
									<span className="text-[#472D54] text-xs" >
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
							<div className="flex items-center self-stretch mb-4 ml-[25px] gap-2">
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
							<span className="text-[#7A6384] text-[11px] font-bold mb-4 ml-[25px]" >
								THEMES
							</span>
							<div className="flex items-center self-stretch mb-[45px] ml-[25px] gap-2">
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
					</div>
				</div>
			</div>
		</div>
	)
}