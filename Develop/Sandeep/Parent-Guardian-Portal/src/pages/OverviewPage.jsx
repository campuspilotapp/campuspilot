import React,{useMemo} from 'react';
import {useNavigate} from 'react-router-dom';
import {MessageSquare,Wallet,Bell,CheckCircle2} from 'lucide-react';
import {usePortal} from '../context/PortalContext';
import {money,percent} from '../utils/format';
import Card from '../components/common/Card';
import PageHeader from '../components/common/PageHeader';
import MetricGrid from '../components/common/MetricGrid';
import ProgressBar from '../components/common/ProgressBar';
import ChartLine from '../components/common/ChartLine';
import {StudentSummary} from '../components/common/PageParts';
import {notices} from '../data/portalData';
import {usePortalActions} from '../hooks/usePortalActions';
import {drawerChecked} from '../utils/drawerForm';
import {examinationDates as examDates,academicCalendarDates,paymentMethods,referenceDate as today} from '../data/portalState';
function Ring({value}){const dash=value*2.513;return <svg viewBox="0 0 100 100" width="120" height="120" role="img" aria-label={`${value}% paid`}><circle cx="50" cy="50" r="40" fill="none" stroke="var(--ln)" strokeWidth="10"/><circle cx="50" cy="50" r="40" fill="none" stroke="var(--ok)" strokeWidth="10" strokeLinecap="round" strokeDasharray={`${dash} 251.3`} transform="rotate(-90 50 50)"/><text x="50" y="56" textAnchor="middle" fontSize="18" fontWeight="700" fill="var(--ink)">{value}%</text></svg>;}
export default function OverviewPage(){
 const {ward,wardIndex,messageThreads,meetings,openConversation,alerts,markAlertRead,consents,noticeAcknowledgements,acknowledgeNotice,payFees,leaveList}=usePortal();
 const navigate=useNavigate();const {openDrawer,toast}=usePortalActions();
 const total=ward.fees.reduce((s,f)=>s+f.amount,0),paid=ward.fees.reduce((s,f)=>s+f.paid,0),due=total-paid;
 const unread=messageThreads.filter(t=>t.ward===wardIndex).reduce((s,t)=>s+t.unread,0);
 const meeting=meetings.find(m=>m.ward===wardIndex&&m.status!=='Cancelled');
 const shortage=ward.subjects.map((x,i)=>({...x,index:i,pct:percent(x.present,x.total)})).filter(x=>x.pct<75);
 const activeConsents=consents.map((x,i)=>({...x,index:i})).filter(x=>(x.ward===undefined||x.ward===wardIndex)&&x.status==='Pending');
 const overdue=ward.assignments.filter(a=>a.status==='Overdue');
 const ackNeeded=[1,2].filter(i=>!noticeAcknowledgements.includes(i));
 const pending=[];
 shortage.forEach(x=>pending.push({tone:'er',title:`Attendance below 75% · ${x.name}`,detail:`${x.pct}% · attend the next ${Math.max(0,Math.ceil((.75*x.total-x.present)/.25))} classes or request condonation`,label:'Request condonation',action:()=>condone(x)}));
 if(due>0)pending.push({tone:'wn',title:`Fees due by 05 Dec · ${money(due)}`,detail:'Late fee of ₹100 per day applies after the deadline',label:'Pay now',action:()=>paySelected(ward.fees.map((f,i)=>f.amount>f.paid?i:-1).filter(i=>i>=0))});
 activeConsents.forEach(x=>pending.push({tone:'wn',title:`Consent needed · ${x.title}`,detail:x.description,label:'Respond',action:()=>navigate('/surveys')}));
 overdue.forEach(x=>pending.push({tone:'er',title:`Assignment overdue · ${x.title}`,detail:`${x.subject} was due ${x.due}`,label:'View',action:()=>navigate('/academics',{state:{tab:3}})}));
 ackNeeded.forEach(i=>pending.push({tone:'vi',title:`Acknowledge · ${notices[i].title}`,detail:'Required by the institution',label:'Open',action:()=>openNotice(notices[i],i)}));
 if(!meeting)pending.push({tone:'br',title:'Parent–teacher meeting · Sat 28 Nov',detail:`Book a 20-minute slot with ${ward.advisor}`,label:'Book slot',action:()=>navigate('/meetings')});
 const recentAlerts=alerts.filter(a=>(a.ward===undefined||a.ward===wardIndex)).slice(0,4);
 const events=useMemo(()=>{
  const rows=ward.subjects.map((s,i)=>({date:examDates[i],title:`CIA III · ${s.name}`,type:'Exam',to:'/examinations'}));
  meetings.filter(m=>m.ward===wardIndex&&m.status!=='Cancelled').forEach(m=>rows.push({date:m.date,title:`Meeting · ${m.with}`,type:'Meeting',to:'/meetings'}));
  if(due>0)rows.push({date:'2026-12-05',title:`Fee deadline · ${money(due)} due`,type:'Fees',to:'/fees'});
  consents.filter(x=>(x.ward===undefined||x.ward===wardIndex)&&x.date).forEach(x=>rows.push({date:x.date,title:x.title,type:'Consent',to:'/surveys'}));
  leaveList.filter(x=>x.ward===wardIndex&&x.from>=today).forEach(x=>rows.push({date:x.from,title:`${x.type} · ${x.status}`,type:'Leave',to:'/leave'}));
  academicCalendarDates.forEach(x=>rows.push(x));
  return rows.filter(x=>x.date>=today).sort((a,b)=>a.date.localeCompare(b.date)).slice(0,6);
 },[ward,meetings,wardIndex,due,consents,leaveList]);
 function condone(subject){const draft=`Dear ${ward.advisor}, I would like to request condonation for ${subject.name} (${subject.pct}%) for ${ward.name}. Please advise on the documents required.`;openConversation(ward.advisor,'Class Advisor',draft,{type:'condonation',ward:wardIndex,recipient:ward.advisor});toast('Review the draft message and press Send to submit your request');navigate('/inbox');}
 function paySelected(indexes){const amount=indexes.reduce((s,i)=>s+Math.max(0,ward.fees[i].amount-ward.fees[i].paid),0);if(!amount){toast(`No dues pending for ${ward.name.split(' ')[0]}`);return;}openDrawer(`Pay ${money(amount)}`,<><p style={{marginBottom:8}}>Paying for <b>{ward.name}</b></p>{indexes.map(i=><div className="lr" key={i}><div><b>{ward.fees[i].name}</b><small>Due {ward.fees[i].due}</small></div><div className="ra"><b>{money(ward.fees[i].amount-ward.fees[i].paid)}</b></div></div>)}<div className="pay">{paymentMethods.map((m,i)=><label key={m}><input type="radio" name="overview-payment" value={m} defaultChecked={!i}/> {m}</label>)}</div><small>This is a frontend payment simulation. No real money is charged.</small></>,{label:`Pay ${money(amount)}`,onClick:()=>payFees(indexes,drawerChecked('overview-payment')||'UPI')});}
 function openNotice(n,index){const actions=[{label:'View clearance status',to:'/examinations',tab:1},{label:'Book a slot',to:'/meetings',tab:0},{label:'Go to fee payments',to:'/fees',tab:0},{label:'Open transport details',to:'/services',tab:0},{label:'Open calendar',to:'/timetable',tab:1}];const action=actions[index];openDrawer(n.title,<><p style={{marginBottom:12}}><span className="tg br">{n.category}</span> <small>{n.date}</small></p><p style={{marginBottom:16}}>{n.body}</p><button className="bt sm" onClick={()=>toast('Attachment downloaded in preview mode')}>Download attachment</button>{action&&<div style={{marginTop:18}}><button className="bt p" onClick={()=>{navigate(action.to,{state:{tab:action.tab}});document.querySelector('#dr .dh .ib')?.click()}}>{action.label}</button></div>}</>,[1,2].includes(index)&&!noticeAcknowledgements.includes(index)?{label:'Acknowledge notice',onClick:()=>acknowledgeNotice(index)}:null);}
 const openAlert=a=>{markAlertRead(a.id);navigate(a.to||'/alerts')};
 return <>
  <PageHeader title="Good morning, Mr. Arvind" description={`Tuesday, 24 November 2026 · Everything for ${ward.name} in one place`} actions={<><button className="bt" onClick={()=>{openConversation(ward.advisor,'Class Advisor');navigate('/inbox')}}><MessageSquare size={15}/> Message advisor</button><button className="bt p" onClick={()=>paySelected(ward.fees.map((f,i)=>f.amount>f.paid?i:-1).filter(i=>i>=0))}><Wallet size={15}/> Pay fees</button></>}/>
  <StudentSummary/>
  <MetricGrid items={[{label:'Pending actions',value:pending.length,note:pending.length?'Needs your attention':'All caught up',tone:pending.length?'wn':'ok',onClick:()=>document.getElementById('pq')?.scrollIntoView({behavior:'smooth'})},{label:'Unread messages',value:unread,note:'In your inbox',tone:unread?'br':'',onClick:()=>navigate('/inbox')},{label:'Next examination',value:'03 Dec',note:`CIA III · ${ward.subjects[0].name}`,onClick:()=>navigate('/examinations')},{label:'Next meeting',value:meeting?'28 Nov':'Not booked',note:meeting?`${meeting.time} · ${meeting.location}`:'Slots open until 27 Nov',tone:meeting?'':'wn',onClick:()=>navigate('/meetings')}]}/>
  <div className="row r84"><div id="pq"><Card title={`Priority actions · ${pending.length}`}>{pending.length?pending.map((x,i)=><div className="lr" key={`${x.title}-${i}`}><span className={`ic ${x.tone}`}>{x.tone==='er'?'!':x.tone==='wn'?'◷':x.tone==='vi'?'↗':'▣'}</span><div><b>{x.title}</b><small>{x.detail}</small></div><div className="ra"><button className={`bt sm ${x.tone==='er'?'p':''}`} onClick={x.action}>{x.label}</button></div></div>):<div className="emp"><CheckCircle2 size={24}/><b>You are all caught up</b><small>No pending actions for {ward.name.split(' ')[0]}.</small></div>}</Card></div>
   <Card title="Fee summary"><div className="fsm"><Ring value={total?Math.round(paid/total*100):100}/><div className="fsa"><small>Outstanding</small><b>{money(due)}</b></div><dl className="fsl"><div><dt>Total payable</dt><dd>{money(total)}</dd></div><div><dt>Paid so far</dt><dd>{money(paid)}</dd></div></dl><div className="fsb"><button className="bt p" onClick={()=>paySelected(ward.fees.map((f,i)=>f.amount>f.paid?i:-1).filter(i=>i>=0))}>{due?`Pay ${money(due)}`:'No dues'}</button><button className="bt" onClick={()=>navigate('/fees',{state:{tab:1}})}>Receipts</button></div></div></Card>
  </div>
  <div className="row r84"><Card title="Attendance trend" action={<button className="bt sm g" onClick={()=>navigate('/attendance')}>Details</button>}><ChartLine values={ward.attendanceTrend||[94,91,88,85,82]} labels={['Jul','Aug','Sep','Oct','Nov']}/>{ward.subjects.map(x=><div className="lr" key={x.code}><div><b>{x.name}</b><small>{x.faculty}</small></div><div style={{width:200}}><ProgressBar value={percent(x.present,x.total)}/></div></div>)}</Card><Card title="Upcoming">{events.map((e,i)=><button className="lr" key={`${e.date}-${e.title}`} style={{width:'100%',textAlign:'left',border:0,background:'none'}} onClick={()=>navigate(e.to)}><div className="dtl"><b>{e.date.slice(8,10)}</b><small>{new Date(`${e.date}T00:00:00`).toLocaleDateString('en-IN',{month:'short'}).toUpperCase()}</small></div><div><b>{e.title}</b><small>{e.type}</small></div></button>)}</Card></div>
  <div className="row r2"><Card title="Notice board" action={<button className="bt sm" onClick={()=>navigate('/notices')}>All</button>}>{notices.slice(0,3).map((n,i)=><div className="lr" key={n.title}><span className="ic">▤</span><div><b>{n.title}</b><small>{n.category} · {n.date}</small></div><button className="bt sm" onClick={()=>openNotice(n,i)}>Open</button></div>)}</Card><Card title="Recent alerts" action={<button className="bt sm" onClick={()=>navigate('/alerts')}>All</button>}>{recentAlerts.length?recentAlerts.map(a=><div className="lr" key={a.id}><span className={`ic ${a.read?'mu':'br'}`}><Bell size={15}/></span><div><b style={{fontWeight:a.read?500:700}}>{a.title}</b><small>{a.category} · {a.time}</small></div><button className="bt sm" onClick={()=>openAlert(a)}>Open</button></div>):<div className="emp"><b>No recent alerts</b></div>}</Card></div>
 </>;
}
