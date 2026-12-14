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
							<div className="flex flex-col items-start self-stretch py-3.5 pl-[13px] rounded-xl">
								<span className="text-[#76677C] text-[13px]" >
									▦   Categories
								</span>
							</div>
							<div className="flex flex-col items-start self-stretch py-3.5 pl-[13px] rounded-xl">
								<span className="text-[#76677C] text-[13px]" >
									♡   Comments
								</span>
							</div>
							<input
								placeholder="✉   Messages"
								value={input1}
								onChange={(event)=>onChangeInput1(event.target.value)}
								className="self-stretch text-[#725693] bg-white text-[13px] font-bold py-3.5 px-[13px] rounded-xl border-0"
							/>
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
					<div className="flex-1 bg-[#FFFAFD] pt-10">
						<div className="flex flex-col items-start self-stretch mb-6 mx-11 gap-[7px]">
							<span className="text-[#382940] text-3xl font-bold mr-9" >
								Private inbox
							</span>
							<span className="text-[#76677C] text-sm" >
								Only you can view these inquiries.
							</span>
						</div>
						<div className="flex items-center self-stretch mb-[226px] ml-11 mr-[60px] gap-4">
							<div className="flex flex-col items-start bg-white w-[340px] pt-[17px] px-[17px] rounded-[18px] border border-solid border-[#EAD8E9]">
								<span className="text-[#382940] text-base font-bold mb-4" >
									Messages  ·  4 unread
								</span>
								<div className="flex flex-col items-start self-stretch bg-[#F9F1F8] py-3 mb-4 gap-1.5 rounded-xl">
									<span className="text-[#382940] text-[13px] font-bold ml-3" >
										●  Mia Loves Builds
									</span>
									<span className="text-[#76677C] text-xs ml-3" >
										Question about Blossom Cottage
									</span>
									<span className="text-[#76677C] text-[11px] ml-3" >
										Today · 10:24 AM
									</span>
								</div>
								<div className="flex flex-col items-start self-stretch bg-[#F9F1F8] py-3 pl-3 mb-4 gap-1.5 rounded-xl">
									<span className="text-[#382940] text-[13px] font-bold" >
										●  Berry Bloom
									</span>
									<span className="text-[#76677C] text-xs" >
										Your beautiful builds
									</span>
									<span className="text-[#76677C] text-[11px]" >
										Yesterday
									</span>
								</div>
								<div className="flex flex-col items-start self-stretch bg-[#F9F1F8] py-3 pl-3 mb-4 gap-1.5 rounded-xl">
									<span className="text-[#382940] text-[13px] font-bold" >
										○  Starry Sky
									</span>
									<span className="text-[#76677C] text-xs" >
										A little hello
									</span>
									<span className="text-[#76677C] text-[11px]" >
										May 10
									</span>
								</div>
								<div className="flex flex-col items-start self-stretch bg-[#F9F1F8] py-3 mb-[230px] gap-1.5 rounded-xl">
									<span className="text-[#382940] text-[13px] font-bold ml-3" >
										○  Peachy Dreams
									</span>
									<span className="text-[#76677C] text-xs ml-3" >
										House inspiration
									</span>
									<span className="text-[#76677C] text-[11px] ml-3" >
										May 8
									</span>
								</div>
							</div>
							<div className="flex flex-1 flex-col items-start bg-white pt-[26px] rounded-[18px] border border-solid border-[#EAD8E9]">
								<span className="text-[#725693] text-[11px] font-bold mb-4 ml-[26px]" >
									UNREAD
								</span>
								<span className="text-[#382940] text-[23px] font-bold mb-4 ml-[26px]" >
									Question about Blossom Cottage
								</span>
								<span className="text-[#382940] text-sm font-bold mb-4 ml-[26px]" >
									Mia Loves Builds  ·  @mialovesbuilds
								</span>
								<span className="text-[#76677C] text-xs mb-4 ml-[26px]" >
									May 12, 2025 at 10:24 AM
								</span>
								<span className="text-[#382940] text-[15px] w-[647px] mb-4 ml-[26px]" >
									Hi! I absolutely love the cozy details in Blossom Cottage. I was wondering how you came up with the little flower garden? Thank you for sharing your creations!
								</span>
								<div className="flex items-center mb-4 ml-[26px] gap-2.5">
									<button className="flex flex-col shrink-0 items-start bg-[#A784C6] text-left py-3 px-[18px] rounded-xl border-0"
										onClick={()=>alert("Pressed!")}>
										<span className="text-white text-[13px] font-bold" >
											Mark as read
										</span>
									</button>
									<button className="flex flex-col shrink-0 items-start bg-white text-left py-[13px] px-[19px] rounded-xl border border-solid border-[#EAD8E9]"
										onClick={()=>alert("Pressed!")}>
										<span className="text-[#725693] text-[13px] font-bold" >
											Archive
										</span>
									</button>
									<button className="flex flex-col shrink-0 items-start bg-white text-left py-[13px] px-[19px] rounded-xl border border-solid border-[#EAD8E9]"
										onClick={()=>alert("Pressed!")}>
										<span className="text-[#725693] text-[13px] font-bold" >
											Delete
										</span>
									</button>
								</div>
								<span className="text-[#76677C] text-xs mb-[362px] ml-[26px]" >
									Reply using an appropriate contact method shared by the sender.
								</span>
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>
	)
}