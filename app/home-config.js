import {AirVent,Headphones,Laptop,Pill,Smartphone,Sparkles,Watch} from './icons';

// Home page constants shared by the server model (app/home.js) and the client view (app/home-view.js).
export const techCategories=[[Smartphone,'Smartphones','Mobiles','/category/mobiles'],[Laptop,'Laptops','Laptops','/category/laptops'],[Headphones,'Audio','Audio','/category/audio'],[Watch,'Smartwatches','Eyewear & Watches','/category/eyewear-watches'],[AirVent,'Appliances','Home Appliances','/category/home-appliances']];
export const beautyCategories=[[Sparkles,'Makeup & Skincare','Beauty & Grooming','/category/beauty-grooming'],[Pill,'Wellness','Fitness & Nutrition','/category/fitness-nutrition']];
export const popular=['iPhone 16','Galaxy S24','AirPods','Sony headphones','Niacinamide serum','Foundation','Beard trimmer'];
export const duelSlugs=[['iphone-16','samsung-galaxy-s24-ultra'],['sony-wh-1000xm5','apple-airpods-4'],['asus-tuf-a15','lenovo-loq-gaming']];
export const banks=['HDFC Bank','SBI Card','ICICI Bank','Axis Bank','Amazon Pay ICICI','OneCard'];
export const budgets={
 // [budget, label, categories whose product photo the card shows]
 electronics:[[10000,'Speakers & earbuds',['Audio']],[25000,'Headphones & home',['Audio','Home Appliances']],[50000,'ACs & home appliances',['Home Appliances']],[75000,'Flagship phones',['Mobiles']]],
 beauty:[[549,'Serums & lipsticks',['Beauty & Grooming']],[699,'Makeup & wellness',['Beauty & Grooming','Fitness & Nutrition']],[1499,'Grooming devices',['Beauty & Grooming']],[2499,'All beauty picks',['Fitness & Nutrition','Beauty & Grooming']]],
};
export const faq=[
 ['How does PriceVS find the lowest price?','We match the same product, variant and pack size across Amazon, Flipkart and Nykaa, then sort the listings by price.'],
 ['Is PriceVS free to use?','Yes. PriceVS is free for shoppers. When you buy through a store link we may earn a small commission from the store, at no extra cost to you.'],
 ['Can I compare two products side by side?','Yes. Tap “Compare” on up to four products from the same category, then open the comparison to see prices, discounts, ratings and every store’s price in one table.'],
 ['Are beauty products on PriceVS genuine?','We only link to established retailers and brand stores. Always check the seller name, batch date and return policy on the store page before you buy.'],
 ['Do prices include bank offers?','The listed price is the store price. Where a store shares delivery and bank-offer details, we show an effective price too. Card offers depend on eligibility.'],
 ['How do I keep track of a product?','Tap the heart on any product to save it to your wishlist. Your wishlist shows the latest lowest price each time you visit.'],
];

