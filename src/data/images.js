import heroRestaurant from '../assets/images/hero-restaurant.jpg'
import foodChicken from '../assets/images/food-chicken.jpg'
import foodHummus from '../assets/images/food-hummus.jpg'
import foodLamb from '../assets/images/food-lamb.jpg'
import foodFries from '../assets/images/food-fries.jpg'
import foodFalafel from '../assets/images/food-falafel.jpg'
import foodBurger from '../assets/images/food-burger.jpg'
import foodDessert from '../assets/images/food-dessert.jpg'
import foodHalloumi from '../assets/images/food-halloumi.jpg'
import foodOlives from '../assets/images/food-olives.jpg'
import foodShrimp from '../assets/images/food-shrimp.jpg'
import foodShawarma from '../assets/images/food-shawarma.jpg'
import foodCauliflower from '../assets/images/food-cauliflower.jpg'
import foodFish from '../assets/images/food-fish.jpg'
import foodBroccolini from '../assets/images/food-broccolini.jpg'
import foodSlaw from '../assets/images/food-slaw.jpg'
import foodBaklava from '../assets/images/food-baklava.jpg'
import foodBrownie from '../assets/images/food-brownie.jpg'
import interior from '../assets/images/interior.jpg'
import cocktail from '../assets/images/cocktail.jpg'
import nightlife from '../assets/images/nightlife.jpg'
import kitchen from '../assets/images/kitchen.jpg'
import founders from '../assets/images/founders.jpg'
import drinkClose from '../assets/images/drink-close.jpg'
import drinkLastCall from '../assets/images/drink-last-call.jpg'
import drinkLimewire from '../assets/images/drink-limewire.jpg'
import drinkStatic from '../assets/images/drink-static.jpg'
import drinkSilent from '../assets/images/drink-silent.jpg'
import drinkSoft from '../assets/images/drink-soft.jpg'
import drinkCitrus from '../assets/images/drink-citrus.jpg'
import drinkClub from '../assets/images/drink-club.jpg'
import chicagoNight from '../assets/images/chicago-night.jpg'

/** Map menu image keys → imported local assets. */
export const menuImages = {
  hummus: foodHummus,
  halloumi: foodHalloumi,
  olives: foodOlives,
  falafel: foodFalafel,
  shrimp: foodShrimp,
  chicken: foodChicken,
  lamb: foodLamb,
  shawarma: foodShawarma,
  cauliflower: foodCauliflower,
  burger: foodBurger,
  fish: foodFish,
  fries: foodFries,
  broccolini: foodBroccolini,
  slaw: foodSlaw,
  pie: foodDessert,
  baklava: foodBaklava,
  brownie: foodBrownie,
  'cocktail-screamer': cocktail,
  'cocktail-green': drinkClose,
  'cocktail-last': drinkLastCall,
  'cocktail-limewire': drinkLimewire,
  'cocktail-static': drinkStatic,
  'zero-silent': drinkSilent,
  'zero-soft': drinkSoft,
  'zero-citrus': drinkCitrus,
  'zero-club': drinkClub,
}

export const siteImages = {
  hero: heroRestaurant,
  interior,
  kitchen,
  nightlife,
  founders,
  cocktail,
  drinkClose,
  chicagoNight,
  chicken: foodChicken,
  hummus: foodHummus,
  lamb: foodLamb,
  fries: foodFries,
}

export function getMenuImage(key) {
  return menuImages[key] || foodFalafel
}
