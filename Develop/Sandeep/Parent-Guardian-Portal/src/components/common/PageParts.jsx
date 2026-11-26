import React from 'react';import {useNavigate} from 'react-router-dom';
import Card from './Card';import PageHeader from './PageHeader';import StatusBadge from './StatusBadge';import DataTable from './DataTable';
import {usePortal} from '../../context/PortalContext';import {money,percent} from '../../utils/format';
export function Heading(props){return <PageHeader {...props}/>;}
export function StudentSummary(){
 const {ward}=usePortal();const navigate=useNavigate();const attendance=percent(ward.subjects.reduce((s,x)=>s+x.present,0),ward.subjects.reduce((s,x)=>s+x.total,0));
 const total=ward.fees.reduce((s,x)=>s+x.amount,0),paid=ward.fees.reduce((s,x)=>s+x.paid,0),due=total-paid;
 const examFee=ward.fees.find(x=>/Examination/.test(x.name));const attendanceClear=ward.subjects.every(x=>x.present/x.total>=.75);const eligible=attendanceClear&&(!examFee||examFee.paid>=examFee.amount);
 return <div className="oh"><div className="who"><span className="av lg">{ward.name.split(' ').map(x=>x[0]).slice(0,2).join('')}</span><div><b>{ward.name}</b><small>{ward.id} · {ward.programme}</small><small>{ward.year} · Section {ward.section}</small></div></div><button onClick={()=>navigate('/attendance')}><small>Attendance</small><b className={`tc ${attendance<75?'er':'ok'}`}>{attendance}%</b></button><button onClick={()=>navigate('/academics')}><small>CGPA</small><b>{ward.cgpa}</b></button><button onClick={()=>navigate('/fees')}><small>Fees due</small><b className={`tc ${due?'wn':'ok'}`}>{money(due)}</b></button><button onClick={()=>navigate('/examinations',{state:{tab:1}})}><small>Exam clearance</small><b className={`tc ${eligible?'ok':'wn'}`}>{eligible?'Cleared':'Action needed'}</b></button></div>;
}
export function TableCard({title,columns,rows,empty,action}){return <Card title={title} action={action}><DataTable columns={columns} rows={rows} empty={empty}/></Card>;}
export function SimpleList({title,items}){return <Card title={title}><div>{items.map((x,i)=><div className="lr" key={i}><span className={`ic ${x.tone||''}`}>{x.icon||'•'}</span><div><b>{x.title}</b><small>{x.subtitle}</small></div>{x.action}</div>)}</div></Card>;}
export function Status({value}){return <StatusBadge>{value}</StatusBadge>;}
export function useWard(){return usePortal().ward;}
export {Card,PageHeader,StatusBadge,DataTable,money,percent};
