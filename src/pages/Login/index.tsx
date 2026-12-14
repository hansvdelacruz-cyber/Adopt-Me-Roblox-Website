import {useState} from "react";
export default function AdminLogin() {
	const [input1, onChangeInput1] = useState('');
	const [input2, onChangeInput2] = useState('');
	return (
		<div className="flex flex-col bg-white">
			<div className="self-stretch bg-[#FFF9FC] overflow-hidden">
				<div className="flex items-center self-stretch">
					<div className="flex flex-1 flex-col items-start bg-[#EEE3F5] pt-20">
						<span className="text-[#382940] text-[22px] font-bold mb-5 ml-20" >
							✿  Flaur Bee Houses
						</span>
						<span className="text-[#382940] text-[42px] font-bold w-[334px] mb-5 ml-20" >
							A little space for\nbig imagination.
						</span>
						<span className="text-[#76677C] text-base w-[373px] mb-5 ml-20" >
							Manage your collection and keep your community blooming.
						</span>
						<div className="flex flex-col items-center self-stretch mb-[343px]">
							<img
								src={"https://storage.googleapis.com/tagjs-prod.appspot.com/v1/795Jds3RmY/i66nfowv_expires_30_days.png"} 
								className="w-[500px] h-[350px] rounded-3xl object-fill"
							/>
						</div>
					</div>
					<div className="flex flex-1 flex-col items-start bg-[#FFFAFD] pt-[210px]">
						<span className="text-[#725693] text-xs font-bold mb-[18px] ml-[100px]" >
							PRIVATE ADMIN SIGN-IN
						</span>
						<span className="text-[#382940] text-[34px] font-bold mb-[18px] ml-[100px]" >
							Welcome back
						</span>
						<span className="text-[#76677C] text-[15px] mb-[18px] ml-[100px]" >
							Use your private username and password to manage the collection.
						</span>
						<div className="flex flex-col items-start w-[500px] mb-[18px] ml-[100px] gap-2">
							<span className="text-[#382940] text-xs font-bold" >
								Admin username
							</span>
							<input
								placeholder="Enter your private username"
								value={input1}
								onChange={(event)=>onChangeInput1(event.target.value)}
								className="self-stretch text-[#76677C] bg-[#F9F1F8] text-[13px] py-4 px-3.5 rounded-[10px] border-0"
							/>
						</div>
						<div className="flex flex-col items-start w-[500px] mb-[18px] ml-[100px] gap-2">
							<span className="text-[#382940] text-xs font-bold" >
								Password
							</span>
							<input
								placeholder="Enter your password"
								value={input2}
								onChange={(event)=>onChangeInput2(event.target.value)}
								className="self-stretch text-[#76677C] bg-[#F9F1F8] text-[13px] py-4 px-3.5 rounded-[10px] border-0"
							/>
						</div>
						<span className="text-[#725693] text-[13px] font-bold mb-[18px] ml-[100px]" >
							Forgot password?
						</span>
						<button className="flex flex-col items-start bg-[#A784C6] text-left py-3 px-[18px] mb-[21px] ml-[100px] rounded-xl border-0"
							onClick={()=>alert("Pressed!")}>
							<span className="text-white text-[13px] font-bold" >
								Sign in  →
							</span>
						</button>
						<span className="text-[#76677C] text-xs mb-[378px] ml-[101px]" >
							Private creator access. Customers never see this page.
						</span>
					</div>
				</div>
			</div>
		</div>
	)
}