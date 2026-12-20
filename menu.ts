export const menu=[
 {name:'Plov',category:'Mains',priceUZS:55000,prepMinutes:60,photo:require('./assets/plov.jpg'),description:'Rice cooked with beef, golden carrots, cumin, chickpeas and roasted garlic.'},
 {name:'Manti',category:'Mains',priceUZS:42000,prepMinutes:35,photo:require('./assets/manti.jpg'),description:'Steamed dumplings filled with minced beef and onions, served with sour cream.'},
 {name:'Achichuk',category:'Salads',priceUZS:18000,prepMinutes:10,photo:require('./assets/salad.jpg'),description:'A fresh salad of ripe tomatoes, thinly sliced onions and purple basil.'},
 {name:'Samsa',category:'Pastries',priceUZS:15000,prepMinutes:30,photo:require('./assets/samsa.jpg'),description:'Flaky pastry filled with beef and onion, sprinkled with sesame seeds.'}
]
export type MenuItem=typeof menu[number]
export const money=(n:number)=>String(n).replace(/\B(?=(\d{3})+(?!\d))/g,' ')+' UZS'
