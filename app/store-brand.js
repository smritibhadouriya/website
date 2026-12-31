import {Star} from './icons';
import {compact,money} from '../lib/sample.mjs';

// Rendered on the server or client: no state, no browser APIs.
const storeIcons = {
 Amazon: '/brands/amazon.png',
 Flipkart: '/brands/flipkart.png',
 Croma: '/brands/croma.png',
 'Reliance Digital': '/brands/reliance-digital.png',
 Myntra: '/brands/myntra.png',
 Ajio: '/brands/ajio.png',
 'Vijay Sales': '/brands/vijay-sales.png',
 Nykaa: '/brands/nykaa.png',
 'Tata CLiQ': '/brands/tata-cliq.png',
 FirstCry: '/mockup-media/firstcry.png',
 Purplle: '/mockup-media/purplle.png',
 Decathlon: '/mockup-media/decathlon.png',
};

const logoKey=store=>store.toLowerCase().replace(/[^a-z0-9]+/g,'-');

export function StoreBrand({store, iconOnly = false}) {
 const image = storeIcons[store];
 return <span className="store-brand" translate="no">
  {/* Logo as a CSS background (.sb-* in premium.css): decorative, so no <img> without alt text in the page. */}
  {image ? <span className={'sb-logo sb-'+logoKey(store)} aria-hidden="true"/> : <span className="store-fallback" aria-hidden="true">{store.slice(0,1)}</span>}
  <span className={iconOnly ? 'sr-only' : undefined}>{store}</span>
 </span>;
}

export function Rating({product}) {
 if (!product.rating) return null;
 return <span className="rating">
  <b>{product.rating.toFixed(1)}<Star size={10} fill="currentColor"/></b>
  {product.reviews>0 && <span>{'('+compact(product.reviews)+' ratings)'}</span>}
 </span>;
}

export function StoreRows({product, limit}) {
 return <div className="store-list">
  {product.listings.slice(0, limit).map(({store, price}, index) => <div className={index === 0 ? 'store-row winner' : 'store-row'} key={store}>
   <StoreBrand store={store}/>
   <strong>{money(price)}</strong>
   {index === 0 && <span className="lowest">Lowest</span>}
  </div>)}
 </div>;
}
