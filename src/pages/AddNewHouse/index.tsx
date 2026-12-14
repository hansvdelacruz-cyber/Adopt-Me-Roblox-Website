import React, {useState} from "react";
export default () => {
	const [input1, onChangeInput1] = useState('');
	const [input2, onChangeInput2] = useState('');
	const [input3, onChangeInput3] = useState('');
	const [input4, onChangeInput4] = useState('');
	const [input5, onChangeInput5] = useState('');
	const [input6, onChangeInput6] = useState('');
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
							<input
								placeholder="＋   Add new house"
								value={input1}
								onChange={(event)=>onChangeInput1(event.target.value)}
								className="self-stretch text-[#725693] bg-white text-[13px] font-bold py-3.5 px-[13px] rounded-xl border-0"
							/>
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
								<span className="text-[#382940] text-3xl font-bold mr-[148px]" >
									Add a new house
								</span>
								<span className="text-[#76677C] text-sm" >
									Name it, choose a style, then share four views of your build.
								</span>
							</div>
							<button className="flex flex-col shrink-0 items-start bg-[#A784C6] text-left py-3 px-[18px] rounded-xl border-0"
								onClick={()=>alert("Pressed!")}>
								<span className="text-white text-[13px] font-bold" >
									Publish house
								</span>
							</button>
						</div>
						<div className="flex items-center self-stretch mb-24 ml-11 mr-[73px] gap-[18px]">
							<div className="flex flex-1 flex-col items-start bg-white pt-[25px] pr-[25px] rounded-[18px] border border-solid border-[#EAD8E9]">
								<span className="text-[#382940] text-[19px] font-bold mb-4 ml-[25px]" >
									House details
								</span>
								<div className="flex flex-col items-start self-stretch mb-4 ml-[25px] gap-2">
									<span className="text-[#382940] text-xs font-bold" >
										Custom house name
									</span>
									<input
										placeholder="e.g. Blossom Cottage"
										value={input2}
										onChange={(event)=>onChangeInput2(event.target.value)}
										className="self-stretch text-[#76677C] bg-[#F9F1F8] text-[13px] py-4 px-3.5 rounded-[10px] border-0"
									/>
								</div>
								<div className="flex items-center self-stretch mb-4 ml-[25px] gap-3.5">
									<div className="flex flex-col items-start w-[300px] gap-2">
										<span className="text-[#382940] text-xs font-bold" >
											Home style
										</span>
										<input
											placeholder="Choose a home style  ▾"
											value={input3}
											onChange={(event)=>onChangeInput3(event.target.value)}
											className="self-stretch text-[#76677C] bg-[#F9F1F8] text-[13px] py-4 px-3.5 rounded-[10px] border-0"
										/>
									</div>
									<div className="flex flex-col items-start w-[300px] gap-2">
										<span className="text-[#382940] text-xs font-bold" >
											Theme
										</span>
										<input
											placeholder="Choose a theme  ▾"
											value={input4}
											onChange={(event)=>onChangeInput4(event.target.value)}
											className="self-stretch text-[#76677C] bg-[#F9F1F8] text-[13px] py-4 px-3.5 rounded-[10px] border-0"
										/>
									</div>
								</div>
								<div className="flex flex-col items-start self-stretch mb-4 ml-[25px] gap-2">
									<span className="text-[#382940] text-xs font-bold" >
										Description
									</span>
									<div className="flex flex-col items-start self-stretch bg-[#F9F1F8] pt-3.5 pl-3.5 rounded-[10px]">
										<span className="text-[#76677C] text-[13px] mb-[50px]" >
											Tell visitors what makes this build special…
										</span>
									</div>
								</div>
								<div className="flex flex-col items-start self-stretch mb-4 ml-[25px] gap-2">
									<span className="text-[#382940] text-xs font-bold" >
										House features
									</span>
									<input
										placeholder="Add features, separated by commas"
										value={input5}
										onChange={(event)=>onChangeInput5(event.target.value)}
										className="self-stretch text-[#76677C] bg-[#F9F1F8] text-[13px] py-4 px-3.5 rounded-[10px] border-0"
									/>
								</div>
								<div className="flex flex-col items-start self-stretch mb-4 ml-[25px] gap-2">
									<span className="text-[#382940] text-xs font-bold" >
										Showcase status
									</span>
									<input
										placeholder="Showcase only  ▾"
										value={input6}
										onChange={(event)=>onChangeInput6(event.target.value)}
										className="self-stretch text-[#76677C] bg-[#F9F1F8] text-[13px] py-4 px-3.5 rounded-[10px] border-0"
									/>
								</div>
								<span className="text-[#382940] text-[13px] mb-[233px] ml-[25px]" >
									○  Feature this house on the home page
								</span>
							</div>
							<div className="flex flex-col items-start bg-white w-[390px] pt-[25px] px-[25px] rounded-[18px] border border-solid border-[#EAD8E9]">
								<span className="text-[#382940] text-[19px] font-bold mb-4" >
									House images
								</span>
								<span className="text-[#76677C] text-[13px] mb-4" >
									Add 4 photos to show the build from every angle.
								</span>
								<div className="flex flex-col items-center self-stretch bg-[#F9F1F8] pt-[25px] mb-4 rounded-2xl">
									<span className="text-[#725693] text-[26px] font-bold mb-3" >
										↑
									</span>
									<span className="text-[#382940] text-sm font-bold mb-3" >
										Drag and drop your images
									</span>
									<span className="text-[#76677C] text-xs mb-3" >
										JPG, PNG or WEBP
									</span>
									<button className="flex flex-col items-start bg-white text-left py-[13px] px-[19px] mb-3.5 rounded-xl border border-solid border-[#EAD8E9]"
										onClick={()=>alert("Pressed!")}>
										<span className="text-[#725693] text-[13px] font-bold" >
											Browse files
										</span>
									</button>
								</div>
								<span className="text-[#382940] text-sm font-bold mb-4" >
									Image previews
								</span>
								<span className="text-[#76677C] text-xs mb-4" >
									4 photos · choose a cover image
								</span>
								<div className="flex flex-col items-start self-stretch bg-[#F9F1F8] py-3 mb-4 gap-[5px] rounded-xl">
									<span className="text-[#382940] text-xs font-bold ml-3" >
										⋮⋮   Exterior.jpg      Replace  ×
									</span>
									<span className="text-[#76677C] text-[11px] ml-3" >
										Cover photo  ·  Uploaded  ·  Add label ▾
									</span>
								</div>
								<div className="flex flex-col items-start self-stretch bg-[#F9F1F8] py-3 mb-4 gap-[5px] rounded-xl">
									<span className="text-[#382940] text-xs font-bold ml-3" >
										⋮⋮   Living-room.png      Replace  ×
									</span>
									<span className="text-[#76677C] text-[11px] ml-3" >
										Uploaded  ·  Add label ▾
									</span>
								</div>
								<div className="flex flex-col items-start self-stretch bg-[#F9F1F8] py-3 mb-4 gap-[5px] rounded-xl">
									<span className="text-[#382940] text-xs font-bold ml-3" >
										⋮⋮   Bedroom.webp      Replace  ×
									</span>
									<span className="text-[#76677C] text-[11px] ml-3" >
										Uploaded  ·  Add label ▾
									</span>
								</div>
								<div className="flex flex-col items-start self-stretch bg-[#F9F1F8] py-3 mb-4 gap-[5px] rounded-xl">
									<span className="text-[#382940] text-xs font-bold ml-3" >
										⋮⋮   Garden-view.jpg      Replace  ×
									</span>
									<span className="text-[#76677C] text-[11px] ml-3" >
										Uploaded  ·  Add label ▾
									</span>
								</div>
								<button className="flex flex-col items-start bg-white text-left py-[13px] px-[19px] mb-[90px] rounded-xl border border-solid border-[#EAD8E9]"
									onClick={()=>alert("Pressed!")}>
									<span className="text-[#725693] text-[13px] font-bold" >
										Save draft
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