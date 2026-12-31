import {SiteNav} from './site-nav';
import {NotFoundView} from './not-found-view';

export const metadata={title:'Page not found',robots:{index:false,follow:true}};

export default function NotFound(){
 return <><SiteNav/><NotFoundView/></>;
}
