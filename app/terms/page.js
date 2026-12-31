import {pageMeta} from '../../lib/seo.mjs';
import {RoutePage} from '../route-ui';
const content={
  "title": "Terms of use",
  "intro": "PriceVS provides product comparison information and links to independent merchants.",
  "sections": [
    [
      "Prices and availability",
      "Catalog prices and recorded history may change. Verify the product variant, current price, availability, delivery and return conditions on the merchant’s site."
    ],
    [
      "Orders and payments",
      "Purchases are made with the merchant. Contact the merchant to resolve order, delivery, payment or return questions."
    ],
    [
      "Sample catalog",
      "Where the site labels data as sample, the prices and images are illustrative."
    ]
  ]
};
export const metadata=pageMeta({title:'Terms of Use – Using PriceVS Price Comparisons',description:[content.intro,content.intro+' Read the conditions for using PriceVS and its price comparisons.'],path:'/terms'});
export default function Page(){return <RoutePage title={content.title} description={content.intro}><article className="route-prose">{content.sections.map(([title,body])=><section key={title}><h2>{title}</h2><p>{body}</p></section>)}</article></RoutePage>;}
