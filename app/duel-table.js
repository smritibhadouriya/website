'use client';

// Side-by-side table for VS pages. Client component: the RSC payload carries only the text rows.
export function DuelTable({heads,rows}){
 return <div className="comparison-table-wrap"><table className="comparison-table">
  <thead><tr><th scope="col">Comparison</th>{heads.map(head=><th scope="col" key={head}>{head}</th>)}</tr></thead>
  <tbody>{rows.map(([label,...cells])=><tr key={label}><th scope="row">{label}</th>{cells.map((cell,index)=><td key={index}>{cell}</td>)}</tr>)}</tbody>
 </table></div>;
}
