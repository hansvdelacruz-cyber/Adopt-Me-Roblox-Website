import React, {useState} from "react";
export default () => {
	const [input1, onChangeInput1] = useState('');
	const [input2, onChangeInput2] = useState('');
	const [input3, onChangeInput3] = useState('');
	const [input4, onChangeInput4] = useState('');
	const [input5, onChangeInput5] = useState('');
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
							<input
								placeholder="◫   Overview"
								value={input1}
								onChange={(event)=>onChangeInput1(event.target.value)}
								className="self-stretch text-[#725693] bg-white text-[13px] font-bold py-3.5 px-[13px] rounded-xl border-0"
							/>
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
					<div className="flex-1 bg-[#FFFAFD] pt-10">
						<div className="flex justify-between items-start self-stretch mb-6 mx-11">
							<div className="flex flex-col shrink-0 items-start gap-[7px]">
								<span className="text-[#382940] text-3xl font-bold" >
									Good morning, creator ✿
								</span>
								<span className="text-[#76677C] text-sm mr-[39px]" >
									Here’s what’s happening in your little world today.
								</span>
							</div>
							<button className="flex flex-col shrink-0 items-start bg-[#A784C6] text-left py-3 px-[18px] rounded-xl border-0"
								onClick={()=>alert("Pressed!")}>
								<span className="text-white text-[13px] font-bold" >
									＋  Add new house
								</span>
							</button>
						</div>
						<div className="flex items-center self-stretch mb-6 ml-11 mr-[60px] gap-3.5">
							<div className="flex flex-1 flex-col items-start bg-white py-6 gap-4 rounded-[18px] border border-solid border-[#EAD8E9]">
								<span className="text-[#76677C] text-[10px] font-bold ml-[19px]" >
									TOTAL HOUSES
								</span>
								<span className="text-[#382940] text-[28px] font-bold ml-[19px]" >
									24
								</span>
							</div>
							<div className="flex flex-1 flex-col items-start bg-white py-6 gap-4 rounded-[18px] border border-solid border-[#EAD8E9]">
								<span className="text-[#76677C] text-[10px] font-bold ml-[19px]" >
									CATEGORIES
								</span>
								<span className="text-[#382940] text-[28px] font-bold ml-[19px]" >
									6
								</span>
							</div>
							<div className="flex flex-1 flex-col items-start bg-white py-6 pl-[19px] gap-4 rounded-[18px] border border-solid border-[#EAD8E9]">
								<span className="text-[#76677C] text-[10px] font-bold" >
									COMMENTS
								</span>
								<span className="text-[#382940] text-[28px] font-bold" >
									128
								</span>
							</div>
							<div className="flex flex-1 flex-col items-start bg-white py-6 gap-4 rounded-[18px] border border-solid border-[#EAD8E9]">
								<span className="text-[#76677C] text-[10px] font-bold ml-[19px]" >
									PRIVATE MESSAGES
								</span>
								<span className="text-[#382940] text-[28px] font-bold ml-[19px]" >
									18
								</span>
							</div>
							<div className="flex flex-1 flex-col items-start bg-white py-6 gap-4 rounded-[18px] border border-solid border-[#EAD8E9]">
								<span className="text-[#76677C] text-[10px] font-bold ml-[19px]" >
									UNREAD MESSAGES
								</span>
								<span className="text-[#382940] text-[28px] font-bold ml-[19px]" >
									4
								</span>
							</div>
						</div>
						<div className="flex items-center self-stretch mb-[292px] ml-11 mr-[68px] gap-[18px]">
							<div className="flex flex-1 flex-col items-start bg-white pt-[25px] pr-[25px] rounded-[18px] border border-solid border-[#EAD8E9]">
								<span className="text-[#382940] text-[19px] font-bold mb-4 ml-[25px]" >
									Recent activity
								</span>
								<span className="text-[#76677C] text-[13px] mb-4 ml-[25px]" >
									A little look at what’s new
								</span>
								<div className="flex flex-col items-start self-stretch bg-[#F9F1F8] py-3 pl-3 mb-4 ml-[25px] gap-[5px] rounded-xl">
									<span className="text-[#382940] text-sm font-bold" >
										✿   New comment on Blossom Cottage
									</span>
									<span className="text-[#76677C] text-xs" >
										       Mia Loves Builds · 2 hours ago
									</span>
								</div>
								<div className="flex flex-col items-start self-stretch bg-[#F9F1F8] py-3 pl-3 mb-4 ml-[25px] gap-[5px] rounded-xl">
									<span className="text-[#382940] text-sm font-bold" >
										✉   New private inquiry
									</span>
									<span className="text-[#76677C] text-xs" >
										       Berry Bloom · 5 hours ago
									</span>
								</div>
								<div className="flex flex-col items-start self-stretch bg-[#F9F1F8] py-3 mb-4 ml-[25px] gap-[5px] rounded-xl">
									<span className="text-[#382940] text-sm font-bold ml-3" >
										⌂   Lavender Reverie was published
									</span>
									<span className="text-[#76677C] text-xs ml-3" >
										       Yesterday · 4:20 PM
									</span>
								</div>
								<div className="flex flex-col items-start self-stretch bg-[#F9F1F8] py-3 pl-3 mb-[62px] ml-[25px] gap-[5px] rounded-xl">
									<span className="text-[#382940] text-sm font-bold" >
										♡   Comment marked as reviewed
									</span>
									<span className="text-[#76677C] text-xs" >
										       Yesterday · 11:08 AM
									</span>
								</div>
							</div>
							<div className="flex flex-col items-start bg-white w-[400px] pt-[25px] px-[25px] rounded-[18px] border border-solid border-[#EAD8E9]">
								<span className="text-[#382940] text-[19px] font-bold mb-4" >
									Quick actions
								</span>
								<span className="text-[#76677C] text-[13px] mb-4" >
									Make a little magic happen.
								</span>
								<input
									placeholder="＋  Add a new house    →"
									value={input2}
									onChange={(event)=>onChangeInput2(event.target.value)}
									className="self-stretch text-[#725693] bg-[#F9F1F8] text-sm font-bold p-3.5 mb-4 rounded-xl border-0"
								/>
								<input
									placeholder="▦  Manage categories    →"
									value={input3}
									onChange={(event)=>onChangeInput3(event.target.value)}
									className="self-stretch text-[#725693] bg-[#F9F1F8] text-sm font-bold p-3.5 mb-4 rounded-xl border-0"
								/>
								<input
									placeholder="♡  Review comments    →"
									value={input4}
									onChange={(event)=>onChangeInput4(event.target.value)}
									className="self-stretch text-[#725693] bg-[#F9F1F8] text-sm font-bold p-3.5 mb-4 rounded-xl border-0"
								/>
								<input
									placeholder="✉  Open your inbox    →"
									value={input5}
									onChange={(event)=>onChangeInput5(event.target.value)}
									className="self-stretch text-[#725693] bg-[#F9F1F8] text-sm font-bold p-3.5 mb-[126px] rounded-xl border-0"
								/>
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>
	)
}