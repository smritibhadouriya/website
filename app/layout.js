import {JetBrains_Mono,Plus_Jakarta_Sans} from 'next/font/google';
import {siteName,siteUrl} from '../lib/seo.mjs';
import './styles.css';
import './archive-overrides.css';
import './premium.css';
import './icons.css';
import {MobileDock} from './mobile-dock';
import {CompareTray} from './compare-tray';
import {LocaleRuntime} from './locale';

const jakarta=Plus_Jakarta_Sans({subsets:['latin'],variable:'--font-jakarta',display:'swap'});
// Figures only (prices, timers, codes), so one weight and no preload keeps it off the critical path.
const mono=JetBrains_Mono({subsets:['latin'],weight:['600'],variable:'--font-mono-face',display:'swap',preload:false});

const description='Compare prices on smartphones, laptops, audio, appliances, skincare and makeup across Amazon, Flipkart and Nykaa. See price history before you buy.';
export const metadata={
 metadataBase:new URL(siteUrl),
 applicationName:siteName,
 icons:{icon:'/pricevs-logo.png',apple:'/pricevs-logo.png'},
 title:{default:'PriceVS — Compare Electronics & Beauty Prices in India',template:'%s | PriceVS'},
 description,
 openGraph:{siteName,type:'website',locale:'en_IN',title:'PriceVS — Compare Electronics & Beauty Prices in India',description},
 twitter:{card:'summary_large_image'},
 // One robots meta for all crawlers (a separate googlebot tag would repeat it on every page).
 robots:{index:true,follow:true,'max-image-preview':'large','max-snippet':-1,'max-video-preview':-1},
 ...((process.env.GOOGLE_SITE_VERIFICATION||process.env.BING_SITE_VERIFICATION)&&{verification:{
  ...(process.env.GOOGLE_SITE_VERIFICATION&&{google:process.env.GOOGLE_SITE_VERIFICATION}),
  ...(process.env.BING_SITE_VERIFICATION&&{other:{'msvalidate.01':process.env.BING_SITE_VERIFICATION}}),
 }}),
};
export const viewport={themeColor:'#0b1022'};

export default function Layout({children}){
 return <html lang="en-IN" className={jakarta.variable+' '+mono.variable}><body>{children}<CompareTray/><MobileDock/><LocaleRuntime/></body></html>;
}
