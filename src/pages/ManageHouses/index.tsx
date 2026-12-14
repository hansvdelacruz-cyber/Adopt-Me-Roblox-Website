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
							<input
								placeholder="⌂   Houses"
								value={input1}
								onChange={(event)=>onChangeInput1(event.target.value)}
								className="self-stretch text-[#725693] bg-white text-[13px] font-bold py-3.5 px-[13px] rounded-xl border-0"
							/>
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
					<div className="flex flex-1 flex-col items-start bg-[#FFFAFD] pt-10 pr-11">
						<div className="flex justify-between items-start self-stretch mb-6 ml-11">
							<div className="flex flex-col shrink-0 items-start gap-[7px]">
								<span className="text-[#382940] text-3xl font-bold mr-[45px]" >
									Manage houses
								</span>
								<span className="text-[#76677C] text-sm" >
									Keep your collection fresh and organized.
								</span>
							</div>
							<button className="flex flex-col shrink-0 items-start bg-[#A784C6] text-left py-3 px-[18px] rounded-xl border-0"
								onClick={()=>alert("Pressed!")}>
								<span className="text-white text-[13px] font-bold" >
									＋  Add new house
								</span>
							</button>
						</div>
						<div className="flex items-center w-[864px] mb-6 ml-11 gap-3">
							<div className="flex flex-1 flex-col items-start gap-2">
								<span className="text-[#382940] text-xs font-bold" >
									Search
								</span>
								<input
									placeholder="⌕  Search houses…"
									value={input2}
									onChange={(event)=>onChangeInput2(event.target.value)}
									className="self-stretch text-[#76677C] bg-[#F9F1F8] text-[13px] py-4 px-3.5 rounded-[10px] border-0"
								/>
							</div>
							<div className="flex flex-col items-start w-[220px] gap-2">
								<span className="text-[#382940] text-xs font-bold" >
									Category
								</span>
								<input
									placeholder="All categories  ▾"
									value={input3}
									onChange={(event)=>onChangeInput3(event.target.value)}
									className="self-stretch text-[#76677C] bg-[#F9F1F8] text-[13px] py-4 px-3.5 rounded-[10px] border-0"
								/>
							</div>
							<div className="flex flex-col items-start w-[180px] gap-2">
								<span className="text-[#382940] text-xs font-bold" >
									Status
								</span>
								<input
									placeholder="All statuses  ▾"
									value={input4}
									onChange={(event)=>onChangeInput4(event.target.value)}
									className="self-stretch text-[#76677C] bg-[#F9F1F8] text-[13px] py-4 px-3.5 rounded-[10px] border-0"
								/>
							</div>
						</div>
						<div className="self-stretch bg-white p-[1px] mb-6 ml-11 rounded-[18px] border border-solid border-[#EAD8E9]">
							<div className="flex items-center self-stretch bg-[#F9F1F8] py-4">
								<div className="flex flex-col shrink-0 items-start py-2 pr-[198px] ml-4">
									<span className="text-[#76677C] text-[11px] font-bold" >
										HOUSE
									</span>
								</div>
								<div className="flex flex-col shrink-0 items-start py-2 pr-[146px]">
									<span className="text-[#76677C] text-[11px] font-bold" >
										TYPE / CATEGORY
									</span>
								</div>
								<div className="flex flex-col shrink-0 items-start py-2 pr-[103px]">
									<span className="text-[#76677C] text-[11px] font-bold" >
										STATUS
									</span>
								</div>
								<div className="flex flex-col shrink-0 items-start py-2 pr-[74px]">
									<span className="text-[#76677C] text-[11px] font-bold" >
										FEATURED
									</span>
								</div>
								<div className="flex flex-col shrink-0 items-start py-2 pr-[161px]">
									<span className="text-[#76677C] text-[11px] font-bold" >
										ACTIONS
									</span>
								</div>
							</div>
							<div className="flex items-center self-stretch bg-white py-4">
								<div className="flex flex-col shrink-0 items-start py-[7px] pr-[129px] ml-4">
									<span className="text-[#382940] text-[13px] font-bold" >
										Blossom Cottage
									</span>
								</div>
								<div className="flex flex-col shrink-0 items-start py-[7px] pr-[138px]">
									<span className="text-[#382940] text-[13px]" >
										Tiny Home · Cozy
									</span>
								</div>
								<div className="flex flex-col shrink-0 items-start py-[7px] pr-[88px]">
									<span className="text-[#382940] text-[13px]" >
										Published
									</span>
								</div>
								<div className="flex flex-col shrink-0 items-start py-[7px] pr-[89px]">
									<span className="text-[#382940] text-[13px]" >
										★  Yes
									</span>
								</div>
								<div className="flex flex-col shrink-0 items-start py-[7px] pr-[78px]">
									<span className="text-[#382940] text-[13px]" >
										Preview   Edit   Delete
									</span>
								</div>
							</div>
							<div className="flex items-center self-stretch bg-white py-4">
								<div className="flex flex-col shrink-0 items-start py-[7px] pr-32 ml-4">
									<span className="text-[#382940] text-[13px] font-bold" >
										Lavender Reverie
									</span>
								</div>
								<div className="flex flex-col shrink-0 items-start py-[7px] pr-[82px]">
									<span className="text-[#382940] text-[13px]" >
										Modern Mansion · Mansion
									</span>
								</div>
								<div className="flex flex-col shrink-0 items-start py-[7px] pr-[88px]">
									<span className="text-[#382940] text-[13px]" >
										Published
									</span>
								</div>
								<div className="flex flex-col shrink-0 items-start py-[7px] pr-[89px]">
									<span className="text-[#382940] text-[13px]" >
										★  Yes
									</span>
								</div>
								<div className="flex flex-col shrink-0 items-start py-[7px] pr-[78px]">
									<span className="text-[#382940] text-[13px]" >
										Preview   Edit   Delete
									</span>
								</div>
							</div>
							<div className="flex items-center self-stretch bg-white py-4">
								<div className="flex flex-col shrink-0 items-start py-[7px] pr-[103px] ml-4">
									<span className="text-[#382940] text-[13px] font-bold" >
										Sugarplum Hideaway
									</span>
								</div>
								<div className="flex flex-col shrink-0 items-start py-[7px] pr-[110px]">
									<span className="text-[#382940] text-[13px]" >
										Treehouse · Whimsical
									</span>
								</div>
								<div className="flex flex-col shrink-0 items-start py-[7px] pr-[88px]">
									<span className="text-[#382940] text-[13px]" >
										Published
									</span>
								</div>
								<div className="flex flex-col shrink-0 items-start py-[7px] pr-[94px]">
									<span className="text-[#382940] text-[13px]" >
										☆  No
									</span>
								</div>
								<div className="flex flex-col shrink-0 items-start py-[7px] pr-[78px]">
									<span className="text-[#382940] text-[13px]" >
										Preview   Edit   Delete
									</span>
								</div>
							</div>
							<div className="flex items-center self-stretch bg-white py-4">
								<div className="flex flex-col shrink-0 items-start py-[7px] pr-[119px] ml-4">
									<span className="text-[#382940] text-[13px] font-bold" >
										Honeycomb Haven
									</span>
								</div>
								<div className="flex flex-col shrink-0 items-start py-[7px] pr-[117px]">
									<span className="text-[#382940] text-[13px]" >
										Family Home · Family
									</span>
								</div>
								<div className="flex flex-col shrink-0 items-start py-[7px] pr-[116px]">
									<span className="text-[#382940] text-[13px]" >
										Draft
									</span>
								</div>
								<div className="flex flex-col shrink-0 items-start py-[7px] pr-[94px]">
									<span className="text-[#382940] text-[13px]" >
										☆  No
									</span>
								</div>
								<div className="flex flex-col shrink-0 items-start py-[7px] pr-[78px]">
									<span className="text-[#382940] text-[13px]" >
										Preview   Edit   Delete
									</span>
								</div>
							</div>
							<div className="flex items-center self-stretch bg-white py-4">
								<div className="flex flex-col shrink-0 items-start py-[7px] pr-[131px] ml-4">
									<span className="text-[#382940] text-[13px] font-bold" >
										Pastel Daydream
									</span>
								</div>
								<div className="flex flex-col shrink-0 items-start py-[7px] pr-[119px]">
									<span className="text-[#382940] text-[13px]" >
										Queenslander · Cozy
									</span>
								</div>
								<div className="flex flex-col shrink-0 items-start py-[7px] pr-[88px]">
									<span className="text-[#382940] text-[13px]" >
										Published
									</span>
								</div>
								<div className="flex flex-col shrink-0 items-start py-[7px] pr-[94px]">
									<span className="text-[#382940] text-[13px]" >
										☆  No
									</span>
								</div>
								<div className="flex flex-col shrink-0 items-start py-[7px] pr-[78px]">
									<span className="text-[#382940] text-[13px]" >
										Preview   Edit   Delete
									</span>
								</div>
							</div>
						</div>
						<span className="text-[#76677C] text-xs mb-[368px] ml-11" >
							Showing 1–5 of 24 houses                              ←  1  2  3  →
						</span>
					</div>
				</div>
			</div>
		</div>
	)
}