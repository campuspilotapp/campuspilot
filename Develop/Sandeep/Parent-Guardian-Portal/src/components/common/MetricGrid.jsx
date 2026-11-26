import React from 'react';
export default function MetricGrid({items}) {
 return <div className="kpi">{items.map((x,i)=>{const Tag=x.onClick?'button':'div';return <Tag type={x.onClick?'button':undefined} onClick={x.onClick} className={`kc ${x.tone||''} ${x.onClick?'clickable':''}`} key={i}><small>{x.label}</small><b>{x.value}</b><em>{x.note}</em></Tag>})}</div>;
}
