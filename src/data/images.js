import heroRestaurant from '../assets/images/hero-restaurant.jpg'
import foodChicken from '../assets/images/food-chicken.jpg'
import foodHummus from '../assets/images/food-hummus.jpg'
import foodLamb from '../assets/images/food-lamb.jpg'
import foodFries from '../assets/images/food-fries.jpg'
import foodFalafel from '../assets/images/food-falafel.jpg'
import foodBurger from '../assets/images/food-burger.jpg'
import foodDessert from '../assets/images/food-dessert.jpg'
import foodHalloumi from '../assets/images/food-halloumi.jpg'
import interior from '../assets/images/interior.jpg'
import cocktail from '../assets/images/cocktail.jpg'
import nightlife from '../assets/images/nightlife.jpg'
import kitchen from '../assets/images/kitchen.jpg'
import founders from '../assets/images/founders.jpg'
import drinkClose from '../assets/images/drink-close.jpg'
import chicagoNight from '../assets/images/chicago-night.jpg'

/** Map menu image keys → imported local assets. */
export const menuImages = {
  hummus: foodHummus,
  halloumi: foodHalloumi,
  olives: foodHummus,
  falafel: foodFalafel,
  shrimp: cocktail,
  chicken: foodChicken,
  lamb: foodLamb,
  shawarma: foodChicken,
  cauliflower: foodFalafel,
  burger: foodBurger,
  fish: foodLamb,
  fries: foodFries,
  broccolini: foodFalafel,
  slaw: foodHummus,
  pie: foodDessert,
  baklava: foodDessert,
  brownie: foodDessert,
  'cocktail-screamer': cocktail,
  'cocktail-green': drinkClose,
  'cocktail-last': cocktail,
  'cocktail-limewire': drinkClose,
  'cocktail-static': cocktail,
  'zero-silent': drinkClose,
  'zero-soft': drinkClose,
  'zero-citrus': drinkClose,
  'zero-club': drinkClose,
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
