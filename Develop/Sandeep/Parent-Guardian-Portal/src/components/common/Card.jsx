import React from 'react';
export default function Card({title,action,children,compact=false}) {
 return <section className="c"><div className="ch"><h3>{title}</h3><div className="ca">{action}</div></div><div className={`cb ${compact?'np':''}`}>{children}</div></section>;
}
