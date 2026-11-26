import React,{useState} from 'react';
import logo from '../../assets/logos/ptu.png';
import {usePortal} from '../../context/PortalContext';
export default function LoginScreen(){
 const {setAuthenticated,notify}=usePortal();
 const [step,setStep]=useState(1),[mobile,setMobile]=useState('+91 98430 22817'),[otp,setOtp]=useState('482916');
 const sendOtp=()=>{if(!mobile.trim()){notify('Enter your registered mobile number');return;}setStep(2);};
 const verify=()=>{if(!/^\d{6}$/.test(otp)){notify('Enter the 6-digit OTP');return;}setAuthenticated(true);notify('Welcome back, Mr. Arvind');};
 return <div id="lg"><div className="lgb"><div className="lgt"><img src={logo} alt=""/><b>Puducherry Technological University</b></div><div className="lgm"><h2>Stay close to your ward’s campus life</h2><p>Attendance, marks, fees and messages from advisors, together in one secure place for parents and guardians.</p><ul><li>Live attendance and academic progress</li><li>Fee dues, receipts and certificates</li><li>A direct line to advisors and mentors</li></ul></div><small>Guardian Console · Odd semester 2026</small></div><div className="lgf"><div className="lgc"><h1>Sign in</h1><p>Use the mobile number registered with the University.</p>{step===1?<div><div className="fm"><label>Registered mobile number<input autoComplete="tel" inputMode="tel" value={mobile} onChange={e=>setMobile(e.target.value)}/></label></div><button className="bt p" onClick={sendOtp}>Send OTP</button></div>:<div><div className="fm"><label>6-digit OTP<input autoComplete="one-time-code" inputMode="numeric" maxLength={6} value={otp} onChange={e=>setOtp(e.target.value)}/></label></div><button className="bt p" onClick={verify}>Verify & sign in</button><button className="bt g" onClick={()=>setStep(1)}>Change number</button></div>}<small>Preview mode: the OTP is pre-filled. Need help? Contact the University Help Desk.</small></div></div></div>;
}
