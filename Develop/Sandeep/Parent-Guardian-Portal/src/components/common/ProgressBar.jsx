import React from 'react';
export default function ProgressBar({value}) {
 const tone=value<75?'er':value<80?'wn':'ok';
 return <div className={`pb ${tone}`}><i><u style={{width:`${value}%`}}/></i><b>{value}%</b></div>;
}
