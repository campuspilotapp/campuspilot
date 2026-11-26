import React from 'react';
import {useNavigate,useLocation} from 'react-router-dom';
import {ChevronRight,ArrowLeft} from 'lucide-react';
import {usePortal} from '../../context/PortalContext';
const labels={'/overview':'Overview','/wards':'My Wards','/attendance':'Attendance','/academics':'Academic Progress','/examinations':'Examinations','/timetable':'Timetable & Calendar','/fees':'Fees & Payments','/notices':'Notice Board','/inbox':'Inbox','/meetings':'Meetings','/mentor':'Mentor Desk','/leave':'Leave & Permissions','/services':'Transport & Hostel','/help':'Help Desk','/surveys':'Surveys & Consent','/alerts':'Alerts','/documents':'Documents & Certificates','/profile':'Profile & Settings'};
export default function PageHeader({title,description,actions}){
 const navigate=useNavigate();const location=useLocation();const {navStack,setNavStack}=usePortal();const crumbs=navStack.filter((p,i,a)=>labels[p]&&p!=='/overview'&&p!==undefined&&a.indexOf(p)===i).slice(-2);const goHome=()=>{setNavStack([]);navigate('/overview',{state:{skipHistory:true}})};const goCrumb=path=>{setNavStack(prev=>prev.slice(0,Math.max(0,prev.lastIndexOf(path))));navigate(path,{state:{skipHistory:true}})};
 return <div className="ph"><div><div className="cr">{navStack.length>0&&<button className="bk" onClick={()=>navigate(-1)} aria-label="Go back" title="Go back"><ArrowLeft size={15}/></button>}<nav aria-label="Breadcrumb"><ol>{location.pathname!=='/overview'&&<li><button onClick={goHome}>Home</button></li>}{crumbs.filter(p=>p!==location.pathname).map(p=><li key={p}><button onClick={()=>goCrumb(p)}>{labels[p]}</button></li>)}<li aria-current="page"><span>{title}</span></li></ol></nav></div><h1>{title}</h1><p>{description}</p></div><div className="pa">{actions}</div></div>;
}
