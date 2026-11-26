import React from 'react';
import {NavLink,useNavigate} from 'react-router-dom';
import {LayoutDashboard,CalendarCheck,GraduationCap,FileText,CalendarDays,Wallet,Megaphone,MessageSquare,Video,DoorOpen,Download,Bus,Flag,ClipboardList,LifeBuoy,Mail,Sun,Moon,X} from 'lucide-react';
import logo from '../../assets/logos/ptu.png';
import {usePortal} from '../../context/PortalContext';
const groups=[
 {label:'Home',items:[['/overview','Overview',LayoutDashboard]]},
 {label:'Academics',items:[['/attendance','Attendance',CalendarCheck],['/academics','Academic Progress',GraduationCap],['/examinations','Examinations',FileText],['/timetable','Timetable & Calendar',CalendarDays]]},
 {label:'Finance',items:[['/fees','Fees & Payments',Wallet]]},
 {label:'Communication',items:[['/notices','Notice Board',Megaphone],['/inbox','Inbox',MessageSquare,'messages'],['/meetings','Meetings',Video]]},
 {label:'Requests & services',items:[['/leave','Leave & Permissions',DoorOpen],['/documents','Documents & Certificates',Download],['/services','Transport & Hostel',Bus],['/help','Help Desk & Contacts',Flag],['/surveys','Surveys & Consent',ClipboardList]]}
];
export default function Sidebar({open,onClose}){
 const {dark,setDark,messageThreads,wardIndex}=usePortal();const navigate=useNavigate();
 const unread=messageThreads.filter(t=>t.ward===wardIndex).reduce((s,t)=>s+t.unread,0);
 const toggleTheme=()=>setDark(v=>{const n=!v;document.documentElement.dataset.theme=n?'dark':'light';try{localStorage.setItem('ptu-theme',n?'dark':'light')}catch{}return n});
 return <aside className={`sd ${open?'open':''}`}>
  <div className="sh"><img src={logo} alt=""/><div><b>Puducherry Technological University</b><small>Guardian Console</small></div><button className="ib" onClick={toggleTheme} aria-label="Switch light or dark theme">{dark?<Sun size={16}/>:<Moon size={16}/>}</button><button className="ib" onClick={onClose} aria-label="Close menu"><X size={16}/></button></div>
  {groups.map(group=><React.Fragment key={group.label}><div className="gl">{group.label}</div>{group.items.map(([to,label,Icon,badge])=><NavLink key={to} to={to} onClick={onClose} className={({isActive})=>`nv ${isActive?'on':''}`}><Icon size={17}/><span>{label}</span>{badge==='messages'&&unread>0?<em>{unread}</em>:null}</NavLink>)}</React.Fragment>)}
  <div style={{flex:'1 0 1.25rem'}}/>
  <div className="hc"><div className="hct"><span className="hci"><LifeBuoy size={18}/></span><div><b>Need help?</b><small>Reach the right office in one tap.</small></div></div><div className="hcb"><button onClick={()=>navigate('/help')}><LifeBuoy size={14}/> Help desk</button><button onClick={()=>navigate('/inbox')}><Mail size={14}/> Message</button></div></div>
 </aside>;
}
