import 'server-only';
import {stores} from './sample.mjs';
export function destination(listing){
 const url=new URL(listing.url);
 const host=new URL(stores[listing.store]).hostname.replace(/^www\./,'');
 if(url.protocol!=='https:'||url.username||url.password||![host,'www.'+host].includes(url.hostname)) throw new Error('Invalid store destination');
 if(listing.store==='Amazon'&&process.env.AMAZON_ASSOCIATE_TAG) url.searchParams.set('tag',process.env.AMAZON_ASSOCIATE_TAG);
 return url;
}
