import React from 'react';
export default function ChartLine({values,labels}) {
 const min=Math.min(...values)-3,max=Math.max(...values)+3;
 const points=values.map((v,i)=>`${(i+.5)/values.length*100},${78-(v-min)/(max-min)*56}`).join(' ');
 return <div className="lc"><svg viewBox="0 0 100 100" preserveAspectRatio="none"><polyline points={points}/></svg>{values.map((v,i)=><React.Fragment key={i}><span className="pt" style={{left:`${(i+.5)/values.length*100}%`,top:`${78-(v-min)/(max-min)*56}%`}}><em>{v}</em></span><span className="xl" style={{left:`${(i+.5)/values.length*100}%`}}>{labels[i]}</span></React.Fragment>)}</div>;
}
