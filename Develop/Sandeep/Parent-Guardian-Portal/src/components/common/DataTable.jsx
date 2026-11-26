import React from 'react';
export default function DataTable({columns,rows,empty='No records to display'}) {
 return <div className="tw"><table><thead><tr>{columns.map((c,i)=><th key={i}>{c}</th>)}</tr></thead><tbody>{rows.length?rows.map((row,i)=><tr key={row.id||i}>{row.cells.map((cell,j)=><td key={j} data-l={columns[j]||''}>{cell}</td>)}</tr>):<tr><td colSpan={columns.length}>{empty}</td></tr>}</tbody></table></div>;
}
