import {permanentRedirect} from 'next/navigation';

// /compare has no page of its own: send visitors to the comparison hub.
export default function CompareIndex(){permanentRedirect('/vs');}
