import React from 'react';
export default function SectionTabs({items,value,onChange}) {
 return <div className="tabs">{items.map((item,i)=><button key={item} className={value===i?'on':''} onClick={()=>onChange(i)}>{item}</button>)}</div>;
}
