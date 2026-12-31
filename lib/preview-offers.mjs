const rows=[
 ['Amazon','bank','10% Instant Discount up to ₹1,500 on SBI Credit Cards','','Min. purchase ₹5,000 · Mobiles, electronics & appliances','SBI Card'],
 ['Nykaa','coupon','Extra ₹150 OFF on Makeup & Skincare','NYKAABEAUTY150','Minimum spend ₹1,200'],
 ['Flipkart','bank','10% Instant Discount up to ₹1,750 on HDFC Bank Cards','','Min. purchase ₹4,999 · Selected smartphones & laptops','HDFC Bank'],
 ['Purplle','coupon','Flat 20% OFF on Skincare Bestsellers','GLOW20','Orders over ₹799'],
 ['Croma','bank','Up to ₹3,000 Instant Discount on ICICI Bank Credit Cards','','Selected laptops, tablets & appliances','ICICI Bank'],
 ['Tata CLiQ','coupon','Extra 15% OFF up to ₹500 on Electronics','CLIQEXTRA15','Orders over ₹1,500'],
 ['Reliance Digital','bank','₹2,500 Instant Discount on Axis Bank Cards','','Min. purchase ₹20,000 · Smartphones & TVs','Axis Bank'],
 ['Vijay Sales','coupon','Extra ₹1,000 OFF on Headphones & Speakers','VSAUDIO1000','Orders over ₹9,999'],
 ['Amazon','sale','Amazon Great Indian Festival','','Electronics, appliances and beauty offers'],
 ['Flipkart','sale','Flipkart Big Billion Days','','Smartphones, laptops and audio offers'],
 ['Nykaa','sale','Nykaa Pink Friday Sale','','Beauty, skincare and grooming offers'],
];

export const previewOffers=rows.map(([store,type,title,code,description,bank])=>({store,type,title,code,description,bank,preview:true}));
