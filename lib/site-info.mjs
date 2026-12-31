// Contact details and policy dates shown in the footer, the contact page and the policies.
// Set PRICEVS_CONTACT_EMAIL (e.g. support@yourdomain.in) in the storefront environment.
export const contactEmail=process.env.PRICEVS_CONTACT_EMAIL?.trim()||'';

// Update when the privacy policy, affiliate disclosure or terms change.
export const policiesUpdated='2026-12-24';
export const policiesUpdatedLabel=new Intl.DateTimeFormat('en-IN',{day:'numeric',month:'long',year:'numeric',timeZone:'Asia/Kolkata'}).format(new Date(policiesUpdated+'T00:00:00+05:30'));
