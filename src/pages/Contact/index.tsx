import React, {useState} from "react";
export default () => {
	const [input1, onChangeInput1] = useState('');
	const [input2, onChangeInput2] = useState('');
	const [input3, onChangeInput3] = useState('');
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
						<span className="text-[#725693] text-sm font-bold" >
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
				<div className="flex flex-col items-start self-stretch pt-[42px] pr-[158px]">
					<div className="flex flex-col items-start mb-[52px] ml-20 gap-2">
						<span className="text-[#725693] text-xs font-bold mr-[501px]" >
							SAY HELLO
						</span>
						<span className="text-[#382940] text-3xl font-bold mr-80" >
							Let’s get in touch
						</span>
						<span className="text-[#76677C] text-[15px]" >
							Have a question about a house or simply want to say hello? Send a private note.
						</span>
					</div>
					<div className="flex items-start self-stretch mb-16 ml-20 gap-8">
						<div className="flex flex-1 flex-col items-start bg-white pt-[31px] pr-[31px] rounded-[22px] border border-solid border-[#EAD8E9]">
							<span className="text-[#382940] text-[22px] font-bold mb-4 ml-[31px]" >
								Send a private message
							</span>
							<span className="text-[#76677C] text-sm mb-4 ml-[31px]" >
								Your message is only visible to the site owner.
							</span>
							<div className="flex flex-col items-start self-stretch mb-4 ml-[31px] gap-[7px]">
								<span className="text-[#382940] text-[13px] font-bold" >
									Roblox username
								</span>
								<input
									placeholder="Your Roblox username"
									value={input1}
									onChange={(event)=>onChangeInput1(event.target.value)}
									className="self-stretch text-[#76677C] bg-[#F9F1F8] text-sm py-[17px] px-[15px] rounded-xl border-0"
								/>
							</div>
							<div className="flex flex-col items-start self-stretch mb-4 ml-[31px] gap-[7px]">
								<span className="text-[#382940] text-[13px] font-bold" >
									Display name
								</span>
								<input
									placeholder="What should we call you?"
									value={input2}
									onChange={(event)=>onChangeInput2(event.target.value)}
									className="self-stretch text-[#76677C] bg-[#F9F1F8] text-sm py-[17px] px-[15px] rounded-xl border-0"
								/>
							</div>
							<div className="flex flex-col items-start self-stretch mb-4 ml-[31px] gap-[7px]">
								<span className="text-[#382940] text-[13px] font-bold" >
									Subject
								</span>
								<input
									placeholder="What is your message about?"
									value={input3}
									onChange={(event)=>onChangeInput3(event.target.value)}
									className="self-stretch text-[#76677C] bg-[#F9F1F8] text-sm py-[17px] px-[15px] rounded-xl border-0"
								/>
							</div>
							<div className="flex flex-col items-start self-stretch mb-4 ml-[31px] gap-[7px]">
								<span className="text-[#382940] text-[13px] font-bold" >
									Message
								</span>
								<div className="flex flex-col items-start self-stretch bg-[#F9F1F8] pt-[15px] pl-[15px] rounded-xl">
									<span className="text-[#76677C] text-sm mb-[98px]" >
										Write your message here…
									</span>
								</div>
							</div>
							<button className="flex flex-col items-start bg-[#A784C6] text-left py-[13px] px-5 mb-4 ml-[31px] rounded-[14px] border-0"
								onClick={()=>alert("Pressed!")}>
								<span className="text-white text-sm font-bold" >
									Send message  →
								</span>
							</button>
							<span className="text-[#76677C] text-xs mb-[107px] ml-[31px]" >
								Usernames are self-reported and are not verified.
							</span>
						</div>
						<div className="flex flex-col shrink-0 items-start bg-[#EEE3F5] pt-7 pl-7 pr-[50px] rounded-[22px]">
							<span className="text-[#382940] text-xl font-bold mb-[18px]" >
								A note from Flaur Bee  ♡
							</span>
							<span className="text-[#76677C] text-[15px] w-[311px] mb-[18px]" >
								Thank you for visiting this little corner of the internet. I’d love to hear what you think!
							</span>
							<span className="text-[#725693] text-[11px] font-bold mb-[18px]" >
								PRIVATE &amp; PERSONAL
							</span>
							<span className="text-[#76677C] text-sm w-[342px] mb-[18px]" >
								Inquiries are kept private and can only be viewed by the owner.
							</span>
							<span className="text-[#725693] text-[13px] font-bold mb-[137px]" >
								Typical reply time: a few days
							</span>
						</div>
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
									src={"https://storage.googleapis.com/tagjs-prod.appspot.com/v1/795Jds3RmY/bvvd860r_expires_30_days.png"} 
									className="w-4 h-4 object-fill"
								/>
								<span className="text-[#7A6384] text-[13px]" >
									Discord
								</span>
							</div>
							<div className="flex items-center self-stretch py-[1px] gap-1.5">
								<img
									src={"https://storage.googleapis.com/tagjs-prod.appspot.com/v1/795Jds3RmY/iifx03le_expires_30_days.png"} 
									className="w-4 h-4 object-fill"
								/>
								<span className="text-[#7A6384] text-[13px]" >
									Facebook
								</span>
							</div>
							<div className="flex items-center self-stretch py-[1px] gap-1.5">
								<img
									src={"https://storage.googleapis.com/tagjs-prod.appspot.com/v1/795Jds3RmY/vohhe1ug_expires_30_days.png"} 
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