import React, {useState} from "react";
export default () => {
	const [input1, onChangeInput1] = useState('');
	const [input2, onChangeInput2] = useState('');
	const [input3, onChangeInput3] = useState('');
	return (
		<div className="flex flex-col bg-white">
			<div className="self-stretch bg-[#FFFAFD] overflow-hidden">
				<div className="flex justify-between items-center self-stretch bg-[#FFFAFD] p-5">
					<span className="text-[#382940] text-[15px] font-bold" >
						✿  Flaur Bee Houses
					</span>
					<span className="text-[#725693] text-xl font-bold" >
						☰
					</span>
				</div>
				<div className="flex flex-col self-stretch p-5 gap-[30px]">
					<div className="flex flex-col items-start self-stretch bg-[#EEE3F5] py-5 pr-5 gap-3.5 rounded-[20px]">
						<span className="text-[#725693] text-[10px] font-bold ml-5" >
							✦  A LITTLE WORLD OF HOME
						</span>
						<span className="text-[#382940] text-3xl font-bold w-[177px] ml-5" >
							Real builds,\nlittle details.
						</span>
						<span className="text-[#76677C] text-sm w-[257px] ml-5" >
							Browse builds by real players, from tiny cottages to treehouse hideaways.
						</span>
						<button className="flex flex-col items-start bg-[#A784C6] text-left py-[13px] px-5 ml-5 rounded-xl border-0"
							onClick={()=>alert("Pressed!")}>
							<span className="text-white text-sm font-bold" >
								Explore houses  →
							</span>
						</button>
						<img
							src={"https://storage.googleapis.com/tagjs-prod.appspot.com/v1/795Jds3RmY/wfv5kk9n_expires_30_days.png"} 
							className="self-stretch h-[200px] ml-5 rounded-2xl object-fill"
						/>
					</div>
					<div className="flex flex-col items-start self-stretch gap-4">
						<span className="text-[#725693] text-[10px] font-bold" >
							HANDPICKED FOR YOU
						</span>
						<span className="text-[#382940] text-2xl font-bold" >
							Featured houses
						</span>
						<div className="flex flex-col items-start self-stretch bg-white py-[13px] pr-[13px] gap-2.5 rounded-[18px] border border-solid border-[#EAD8E9]">
							<img
								src={"https://storage.googleapis.com/tagjs-prod.appspot.com/v1/795Jds3RmY/tz4dkp2c_expires_30_days.png"} 
								className="self-stretch h-[170px] ml-[13px] rounded-2xl object-fill"
							/>
							<span className="text-[#725693] text-[11px] font-bold ml-[13px]" >
								Tiny Home
							</span>
							<span className="text-[#382940] text-lg font-bold ml-[13px]" >
								Blossom Cottage
							</span>
							<span className="text-[#76677C] text-[13px] ml-[13px]" >
								A garden cottage with a quiet reading nook.
							</span>
							<span className="text-[#725693] text-[13px] font-bold ml-[13px]" >
								View details  →
							</span>
						</div>
						<div className="flex flex-col items-start self-stretch bg-white py-[13px] pr-[13px] gap-2.5 rounded-[18px] border border-solid border-[#EAD8E9]">
							<img
								src={"https://storage.googleapis.com/tagjs-prod.appspot.com/v1/795Jds3RmY/iqnvol81_expires_30_days.png"} 
								className="self-stretch h-[170px] ml-[13px] rounded-2xl object-fill"
							/>
							<span className="text-[#725693] text-[11px] font-bold ml-[13px]" >
								Queenslander
							</span>
							<span className="text-[#382940] text-lg font-bold ml-[13px]" >
								Lavender Reverie
							</span>
							<span className="text-[#76677C] text-[13px] ml-[13px]" >
								Lavender trim and a tiny garden fountain.
							</span>
							<span className="text-[#725693] text-[13px] font-bold ml-[13px]" >
								View details  →
							</span>
						</div>
						<div className="flex flex-col items-start self-stretch bg-white py-[13px] pr-[13px] gap-2.5 rounded-[18px] border border-solid border-[#EAD8E9]">
							<img
								src={"https://storage.googleapis.com/tagjs-prod.appspot.com/v1/795Jds3RmY/mcgz59ei_expires_30_days.png"} 
								className="self-stretch h-[170px] ml-[13px] rounded-2xl object-fill"
							/>
							<span className="text-[#725693] text-[11px] font-bold ml-[13px]" >
								Tree Home
							</span>
							<span className="text-[#382940] text-lg font-bold ml-[13px]" >
								Sugarplum Hideaway
							</span>
							<span className="text-[#76677C] text-[13px] ml-[13px]" >
								A lantern-lit hideout in the branches.
							</span>
							<span className="text-[#725693] text-[13px] font-bold ml-[13px]" >
								View details  →
							</span>
						</div>
					</div>
					<div className="flex flex-col items-start self-stretch gap-3.5">
						<span className="text-[#382940] text-2xl font-bold" >
							Pick a kind of home
						</span>
						<input
							placeholder="Tiny homes"
							value={input1}
							onChange={(event)=>onChangeInput1(event.target.value)}
							className="self-stretch text-[#725693] bg-[#F9F1F8] text-sm font-bold py-5 px-[18px] rounded-[14px] border-0"
						/>
						<input
							placeholder="Queenslanders"
							value={input2}
							onChange={(event)=>onChangeInput2(event.target.value)}
							className="self-stretch text-[#725693] bg-[#F9F1F8] text-sm font-bold py-5 px-[18px] rounded-[14px] border-0"
						/>
						<input
							placeholder="Haunted houses"
							value={input3}
							onChange={(event)=>onChangeInput3(event.target.value)}
							className="self-stretch text-[#725693] bg-[#F9F1F8] text-sm font-bold py-5 px-[18px] rounded-[14px] border-0"
						/>
					</div>
				</div>
				<div className="flex flex-col items-start self-stretch bg-[#EEE3F5] py-6 pr-6 gap-3">
					<span className="text-[#382940] text-[17px] font-bold ml-6" >
						✿  Flaur Bee Houses
					</span>
					<span className="text-[#76677C] text-[13px] ml-6" >
						Home  ·  Explore  ·  About  ·  Contact
					</span>
					<span className="text-[#76677C] text-xs ml-6" >
						A little corner for big imaginations.
					</span>
					<div className="flex items-center self-stretch ml-6 gap-2.5">
						<div className="flex shrink-0 items-center py-[1px] gap-1">
							<img
								src={"https://storage.googleapis.com/tagjs-prod.appspot.com/v1/795Jds3RmY/jxp9yw51_expires_30_days.png"} 
								className="w-4 h-4 object-fill"
							/>
							<span className="text-[#7A6384] text-[10px]" >
								Discord
							</span>
						</div>
						<div className="flex shrink-0 items-center py-[1px] gap-1">
							<img
								src={"https://storage.googleapis.com/tagjs-prod.appspot.com/v1/795Jds3RmY/84t9km6v_expires_30_days.png"} 
								className="w-4 h-4 object-fill"
							/>
							<span className="text-[#7A6384] text-[10px]" >
								Facebook
							</span>
						</div>
						<div className="flex shrink-0 items-center py-[1px] gap-1">
							<img
								src={"https://storage.googleapis.com/tagjs-prod.appspot.com/v1/795Jds3RmY/1y8ydx6a_expires_30_days.png"} 
								className="w-4 h-4 object-fill"
							/>
							<span className="text-[#7A6384] text-[10px]" >
								Instagram
							</span>
						</div>
					</div>
				</div>
			</div>
		</div>
	)
}