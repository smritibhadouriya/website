/** Renders schema.org structured data. Accepts one object or an array; nulls are skipped. */
export function JsonLd({data}){
 const items=[data].flat().filter(Boolean);
 if(!items.length)return null;
 return <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(items.length===1?items[0]:items).replace(/</g,'\\u003c')}}/>;
}
