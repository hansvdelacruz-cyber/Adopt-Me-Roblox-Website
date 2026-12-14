import React, {useState} from "react";
export default () => {
	const [input1, onChangeInput1] = useState('');
	const [input2, onChangeInput2] = useState('');
	const [input3, onChangeInput3] = useState('');
	const [input4, onChangeInput4] = useState('');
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
							<div className="flex flex-col items-start self-stretch py-3.5 pl-[13px] rounded-xl">
								<span className="text-[#76677C] text-[13px]" >
									✉   Messages
								</span>
							</div>
							<input
								placeholder="⚙   Settings"
								value={input1}
								onChange={(event)=>onChangeInput1(event.target.value)}
								className="self-stretch text-[#725693] bg-white text-[13px] font-bold py-3.5 px-[13px] rounded-xl border-0"
							/>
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
					<div className="flex-1 items-start bg-[#FFFAFD] pt-10 pr-11">
						<div className="flex flex-col items-start self-stretch mb-6 ml-11 gap-[7px]">
							<span className="text-[#382940] text-3xl font-bold mr-[183px]" >
								Settings
							</span>
							<span className="text-[#76677C] text-sm" >
								Manage your creator account and workspace.
							</span>
						</div>
						<div className="flex flex-col items-start bg-white w-[760px] pt-[25px] pl-[25px] pr-[45px] mb-[326px] ml-11 rounded-[18px] border border-solid border-[#EAD8E9]">
							<span className="text-[#382940] text-xl font-bold mb-4" >
								Account details
							</span>
							<span className="text-[#76677C] text-[13px] mb-4" >
								Your login information is private.
							</span>
							<div className="flex flex-col items-start self-stretch mb-4 gap-2">
								<span className="text-[#382940] text-xs font-bold" >
									Display name
								</span>
								<input
									placeholder="Flaur Bee"
									value={input2}
									onChange={(event)=>onChangeInput2(event.target.value)}
									className="self-stretch text-[#76677C] bg-[#F9F1F8] text-[13px] py-4 px-3.5 rounded-[10px] border-0"
								/>
							</div>
							<div className="flex flex-col items-start self-stretch mb-4 gap-2">
								<span className="text-[#382940] text-xs font-bold" >
									Email address
								</span>
								<input
									placeholder="creator@example.com"
									value={input3}
									onChange={(event)=>onChangeInput3(event.target.value)}
									className="self-stretch text-[#76677C] bg-[#F9F1F8] text-[13px] py-4 px-3.5 rounded-[10px] border-0"
								/>
							</div>
							<div className="flex flex-col items-start self-stretch mb-4 gap-2">
								<span className="text-[#382940] text-xs font-bold" >
									Password
								</span>
								<input
									placeholder="••••••••••••"
									value={input4}
									onChange={(event)=>onChangeInput4(event.target.value)}
									className="self-stretch text-[#76677C] bg-[#F9F1F8] text-[13px] py-4 px-3.5 rounded-[10px] border-0"
								/>
							</div>
							<div className="flex items-center mb-4 gap-2.5">
								<button className="flex flex-col shrink-0 items-start bg-[#A784C6] text-left py-3 px-[18px] rounded-xl border-0"
									onClick={()=>alert("Pressed!")}>
									<span className="text-white text-[13px] font-bold" >
										Save changes
									</span>
								</button>
								<button className="flex flex-col shrink-0 items-start bg-white text-left py-[13px] px-[19px] rounded-xl border border-solid border-[#EAD8E9]"
									onClick={()=>alert("Pressed!")}>
									<span className="text-[#725693] text-[13px] font-bold" >
										Change password
									</span>
								</button>
							</div>
							<span className="text-[#76677C] text-[13px] mb-4" >
								Sign out of your account on this device.
							</span>
							<button className="flex flex-col items-start bg-white text-left py-[13px] px-[19px] mb-[60px] rounded-xl border border-solid border-[#EAD8E9]"
								onClick={()=>alert("Pressed!")}>
								<span className="text-[#725693] text-[13px] font-bold" >
									Log out
								</span>
							</button>
						</div>
					</div>
				</div>
			</div>
		</div>
	)
}