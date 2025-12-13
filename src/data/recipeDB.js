import { imag } from "@tensorflow/tfjs";
import jollofImg from '../images/IMG-20251209-WA0029.jpg'
import egusiImg from '../images/IMG-20251209-WA0028.jpg'
import moimoiImg from '../images/IMG-20251209-WA0033.jpg'
import yamImg from '../images/IMG-20251209-WA0030.jpg'
import friedImg from '../images/fried.webp'
import anfangImg from '../images/afang.webp'
import akaraImg from '../images/akara.webp'
import amalaImg from '../images/amala.webp'
import jollofStatic from "../images/jollof.webp";
import pyam from "../images/p yam.webp"
import moiimg from "../images/moi.webp"
import pbeans from "../images/pbeans.webp"
import plantain from "../images/plantain.webp"
import vg from "../images/vegetable soup.webp"
import tuwo from "../images/tuwo.webp"
import rbjollfimg from '../images/and be.webp'
import rbimg from '../images/OIP.webp'
import ofadaimg from '../images/ofada.webp'
import corimg from '../images/comu.webp'
import nfimg from '../images/frir.webp'
import egimg from '../images/eg.webp'
import iegimg from '../images/ieg.webp'
import yemimg from '../images/yem.webp'
import porimg from '../images/por.webp'
import fryaimg from '../images/frya.webp'
import pspimg from '../images/ps.webp'
import ryimg from '../images/ry.webp'
import pdyimg from '../images/pdy.webp'
import fpyimg from '../images/fpy.webp'
import ewgimg from '../images/ewg.webp'
import bpimg from '../images/bp.webp'
import bypimg from '../images/byp.webp'
import akimg from '../images/ak.webp'

export const recipes = [
  {
    title: "Jollof Rice",
    img: jollofImg,
  },
  {
    title: "Plantain",
    img: plantain,
  },
  // {
  //   title: "porridge",
  //   img: Porridge,
  // },
  {
    title: "Egusi Soup",
    img: egusiImg,
  },
  {
    title: "Akara and Pap",
    img: akaraImg,
  },
  {
    title: "Amala with Ewedu and Gbegiri Soup",
    img: amalaImg,
  },
  {
    title: "Anfang Soup",
    img: anfangImg,
  },
  {
    title: "Moimoi",
    img: moimoiImg,
  },
  {
    title: "Yam and Egg",
    img: yamImg,
  },
  {
    title: "Fried Rice",
    img: friedImg,
  },
  {
    title: "pounded Yam",
    img:pyam
  },
  {
    title: "Beans Porridge",
    img:pbeans
  },
];

// export const SuggestedRecipes = [
//   {
//     title: "Jollof Rice",
//     img: jollofStatic,
//     steps: [
//       "Season the chicken/beef with a teaspoon of salt, one seasoning cubes, half a teaspoon each of curry and thyme, half a cup of sliced onions then let it sit for some minutes.Set on heat and let it boil for 10-15 minutes, would take more time to cook the beef.",
//       "Set aside the meat and the stock in fresh bowls.Peel off the outer back of the ginger/garlic, pound, or grind.",
//       "Parboil rice the normal way, boil about 7 cups of water in a pot, add the four cups of rice and allow boiling for 3 minutes. Then pour out and wash thoroughly with clean water, then set aside in a bowl or plastic sieve.",
//       "Add rice and steam.",
//       "Pick out the parboiled tasty meat and deep-fry, set aside.",
//       "Once you are done with frying the chicken, reduce the oil to 250ml (1 cup) just add the remaining one cup of sliced onions, stir for 1-2 minutes, add the ground tomatoes. I like to cook jollof rice with the same oil I used while frying the meat.Using a fresh oil is just the same as cooking without the beef stock (meat water) which actually holds over 70 percent of the ingredient that is used in making most Nigerian foods.The end result is not the same.",
//       "Frying the tomatoes would take about 20 minutes.Fry until when you lift a portion with your frying spoon, you will notice the oil continues to boil in the spoon.You also notice the tomatoes turning dark.",
//       "Once the tomato is well fried, add the meat water (chicken/beef stock) to the fried tomato in the pot, the ground ginger/garlic, half a teaspoon each of curry and thyme, salt to taste, add 4 cups of water.Add another seasoning cube. Stir and taste, it should taste overly spiced. Don't worry, once the rice is added the taste would balance.",
//       "Add the rice.Then cover and allow the rice to cook on low heat for 30-45 minutes. Remember that you can add water occasionally.Voila!!!Turn and serve with the fried meat.",
//       "This is just how to make jollof rice, you can serve with the fried meat, salad and maybe a bottle of your favorite drinkWondering why my meat is red? I dipped them in tomato sauce.Add 4 tbsp. of tomato sauce in a pot, while still on heat add the fried meat, allow it to heat for few minutes while you continue to turn. Serve chicken and jollof rice as you can see above."
//     ],
//     video: "https://youtu.be/jDbUg4f9EFw?si=65SUpiB019i_TIH9"
//   },

//   {title: "Nigeria Fried Rice",
//     img: nfimg ,
//     steps:[
//       "Parboil the rice using the method detailed in parboiling rice for cooking fried rice. A well parboiled rice ensures that the grains of the rice will not stick together when the rice is done. Rinse the parboiled rice with cold water and put in a sieve so all the water drains out.",
//       "Pour the chicken stock into a sieve to remove all traces of onions, thyme etc used in cooking the chicken. Pour the stock into a pot and set to boil. Once the water boils, add the parboiled rice. Also, add 1 tablespoon of plain yellow curry powder, then add salt to taste. The plain yellow curry powder is merely for colouring so should not contain chilli.",
//       "The water level should be slightly less than the level of the rice; at most it should be at the same level as the rice. This is to ensure that all the water dries up by the time the rice is cooked and that the rice is not over cooked. This is the quantity of water that will cook the rice and the grains will not stick together. Stir the contents; cover the pot and leave to cook on medium heat. This way the rice does not burn before the water dries up.",
//       "Once the water has dried up, the rice should be cooked perfectly. Perfect fried rice is one that the grains are separated from one another, resistant to the bite but not hard.",
//       "Now, transfer the rice to a casserole dish or another pot to help cool it down quickly. Again, this is essential to keep the grains from sticking to each other. If left in the original hot pot, the rice will continue to cook and eventually stick together.At this point, it is advisable to divide the vegetables into say 4, 5 or even 6 equal parts. The rice will be fried in batches so this number depends on the quantity of rice you can comfortably fry in the pan or pot. Also, divide the cooked rice and the diced cow liver into the same number of equal parts.", 
//       "Now pour a small amount of vegetable oil into a frying pan. This quantity of oil should be such that it would be absorbed by 1 part of the cooked rice and 1 part each of the vegetables. When the oil is hot, add 1 part of diced onions and stir for 10 seconds, followed by 1 part of diced cow liver, one part each of the diced vegetables, then 1 part of cooked rice.",
//       "Add more salt if necessary. More curry powder may also be added at this stage if you need to touch up on the colour. Stir till all the ingredients have mixed well and transfer to a dry pot. Repeat this for the remaining batches of the ingredients."
//     ],
//     video: "https://youtu.be/vxltEx-6IkA?si=_3SxXrm8iyVvHblr"
//   },

//   {title: "Rice and Beans",
//     img: rbimg ,
//     steps:[
//       "Pick the beans, rinse, and cook till tender but not mushy, about 40- 45 minutes on medium-high heat.",
//       "Add diced onions and cover with some water. Leave it to cook for about 40- 45 minutes under medium-high heat until the beans are almost done. You will know it is almost done when it is almost soft.",
//       "Rinse the rice a couple of times until the water is clear and add the rice to the beans and add butter/oil and salt to taste. Cook until done",
//       "Serve with your favorite sauce, soup, or stew"
//     ],
//     video: "https://youtu.be/rDvTka_c7TQ?si=9NAMIPC233l_IYlx"
//   },


//   {title: "Rice and Beans Jollof",
//     img: rbjollfimg ,
//     steps:[
//       "Start by washing the rice and beans separately, set aside. Blend the fresh tomatoes, red bell peppers, onions, and scotch bonnet peppers together and set aside.",
//       "Parboil the beans for about 10 minutes, then add the washed rice, stir and allow to cook for another 10 minutes. Add water if necessary to ensure that the rice and beans are well cooked. Once cooked, set aside.",
//       "Set your cooking pot on heat, add the oil and allow to heat for about 2 minutes, then add the blended tomatoes/peppers. Allow to fry for about 15-20 minutes until the oil begins to float to the top of the sauce.",
//       "Add the seasoning cubes, salt, curry powder, thyme, and stir. Add about 2 cups of water and allow boiling for another 5 minutes.",
//       "Add the cooked rice and beans into the pot, stir thoroughly to combine everything together. Cover and allow to cook on low heat for another 10 minutes. Stir occasionally to avoid burning.",
//       "Once done, turn off the heat and serve hot with fried plantains or any side dish of your choice."
//     ],
//     video: "https://youtu.be/sIG7o_9BlOc?si=929RBeSCiggp5lDi"
//   },

//   {
//     title: "Egusi And Vegetable Soup",
//     img: egusiImg,
//     steps: [
//       "Grind the four cups of egusi with a dry blender or hand-grinding machine and set them aside in a bowl. Add about a cup of water to it and stir to make a very thick paste.",
//       "Parboil the meat with all the ingredients, it is advisable to parboil meat with some ingredients before adding them to the principal food, this improves the taste of the meat.",
//       "Parboil for about ten minutes, then add water and cook till the meat is tender and the stock (water) is about to dry. Use two seasoning cubes, a teaspoon of salt and a half cup of sliced onions.",
//       "Pour hot water over the stockfish in a bowl and wash thoroughly to remove sand, then set aside. Also, remove the center bone from the roasted fishes, wash and set aside too.",
//       "Set your cooking pot on the fire and add 300ml of palm oil (red oil), allow to heat for a minute but don’t allow to bleach. Add the egusi paste and keep stirring for the next eight to ten minutes to form seed-like crumbs.Then transfer the already cooked meat into the pot, stir.",
//       "Add the washed dry fish, stockfish, ground crayfish, a seasoning cube, ground scotch bonnet pepper, and 2 cups of water. Then cover halfway and allow boiling for the next ten minutes.",
//       "Stir occasionally to avoid burning. One spoon of ground dawadawa (local ingredients), and a taste for salt and pepper.Add a handful of sliced utazi leaves.Allow to simmer on low heat for 2 minutes, stir, and you just made a delicious pot of egusi soup",
//     ],
//     video: "https://youtu.be/SLxSksjC_0g?si=66WCchXUiMGO7jFr"
//   },

//   {title: "Ofada Rice",
//     img:  ofadaimg,
//     steps:[
//       "Wash the Ofada rice thoroughly in cold water. This helps remove excess starch and dirt from the rice.",
//       "Soak the washed rice in water for about 10-15 minutes, then drain it.",
//       "In a pot, add enough water to cover the rice, and bring it to a boil.",
//       "Add the soaked rice to the boiling water and cook until the rice is tender but still firm. This usually takes about 20-25 minutes. Make sure not to overcook it, as Ofada rice has a firmer texture compared to polished white rice.",
//       "Drain the cooked rice and set it aside."
//     ],
//     video: "https://youtu.be/spt-1cvD-nw?si=tIwB2h23QEcMd0Aa"
//   },

//   {title: "Coconut Rice",
//     img:  corimg,
//     steps:[
//       "Start by washing the rice under cold water until the water runs clear. This step is crucial for fluffy rice.",
//       "In a pot, heat the vegetable oil over medium heat.Add the chopped onion and garlic, sautéing until fragrant and translucent.",
//       "Stir in the chopped bell peppers and cook for a few minutes.Add the curry powder to the mixture and stir for about a minute.",
//       "Add the rinsed rice to the pot, stirring to coat the grains with the oil and spices.",
//       "Add the coconut milk and enough broth (or water) to cover the rice by about an inch.",
//       "Cover the pot and let it simmer on low heat for about 20-25 minutes, or until the rice absorbs all the liquid.Make sure to check occasionally and stir to prevent sticking.",
//       "Once cooked, fluff the rice with a fork.You can also mix in vegetables like carrots or peas for a pop of colour and nutrition."
//     ],
//     video: "https://youtu.be/l9BtWjhck1E?si=0LV2q3ls7eWcF05_"
//   },

//   {
//     title: "pounded yam",
//     img:pyam,
//     steps:[
//       "Go ahead and peel off the brown outer layer of the yam, slice and wash the white part with lots of clean water.Transfer into a cooking pot and start cooking with just water. Be sure that the sliced yams are almost completely submerged in water.",
//       "Cook for ten to fifteen minutes then check to see if the yams are soft enough for pounding, you can check with a kitchen fork by piercing. Once the yams are soft enough for pounding you are ready for the pounding part. Be sure that the water is not completely dried because you will need it while pounding the yam.Sometimes the yam gets very strong during pounding that you will need to add a little water while pounding, you can use ordinary water but the water left after cooking the yam is most suitable.",
//       "Pick with a fork and transfer into a mortar then go ahead and pound with a pestle, pound until the yam is seedless and can easily be molded, you can add water and pound until you have a smooth soft pounded yam.You need to know that the yam used for the preparation of pounded yam must have stayed for at least three months on the surface, we don’t use newly harvested yams for the preparation of pounded.",
//       ""
//     ],
//     video:"https://youtu.be/qA6JXPPQHck?si=AW727ktNKJUYSCvn"
//   },
  
//   {
// title: "Beans Porridge" ,
// img: pbeans ,
// steps:[
// " Start by picking the beans. Pick to separate sand and impurities from the beans, remove every unwanted material from the beans. That is just the essence of picking the beans. Nigerian beans come mixed with some unwanted materials.Parboil the picked beans for three to five minutes before following with the rest of the procedures. Just add to boiling water, cook for three to five minutes then wash and set aside in a bowl.Grind the fresh red tomatoes/pepper and set aside, also slice onions, we need a cup of sliced onions.",
// "Set your cooking pot on heat, add about two to three cups of water, allow to boil before adding the parboiled beans. cook for 40-50 minutes with just onions. I learned that adding onions at the beginning speeds up the cooking process of beans.Cook the beans for thirty to fifty minutes until it is very soft for consumption. You can check this by pressing the beans against your cooking spoon using your thumb.",
// "Set another pot on heat, add the palm oil and allow to heat for about 4 minutes but don't allow bleaching, add the ground tomatoes and allow it to fry, should take about 15-20 minutes.Once the beans are soft enough we proceed to step 3",
// "Add about a cup of water if the water is already dried, add the ground crayfish, stock cube, fried tomatoes/peppers. Add salt and pepper to taste.At this point you can add sliced ripe plantain in case you like them cooked, you can do this or fry the plantains separately. Cover and cook for another ten minutes, and you are done with the making of my favorite bean's recipe.I like it watery, the same way you will find in the video below.But you can stir it for few seconds and allow it to thicken as it cools off."
// ],
// video:"https://youtu.be/R73Mrs1fJF4"
//   },
//   {
//     title: "Fried Plantain & Egg",
//     img: fpyimg,
//     steps: [
//       "Slice plantain",
//       "Fry until golden",
//       "Prepare egg sauce",
//       "Serve hot"
//     ],
//     video: "https://youtu.be/KtWea5iAeFs?si=Vc46yTrGLrMuL9gw"
//   },
//   {title: "Egusi Ijebu Soup",
//     img:  egimg,
//     steps:[
//       "Blend Egusi, onions, habanero pepper, red bell pepper in a blender till smooth",
//       "Pour Egusi blend into the boiling meat stock. Then add washed iru and crayfish.",
//       "Stir Egusi blend to mix in properly with the meat stock ( you need to keep stirring consistently at intervals to prevent the egusi from clumping together like efoelegusi )",
//       "Add the palm oil and cook soup on medium high for 35-40 mins while stirring consistently. Top up with water as needed because Egusi ijebu should be of a light consistency not thick.",
//       "Add the precooked meats and fish, taste for seasoning and adjust accordingly",
//       "Let simmer for another 5 mins. Turn off heat and leave the pot slightly open to let off steam."
//     ],
//     video: "https://youtu.be/1BucWxJyVew?si=T7HhdYTk3IGANOnd"
//   },
//   {title: "Egusi and Okro Soup",
//     img:  iegimg,
//     steps:[
//       "Season  the fish with  1/2 onion, some of the ground pepper ,seasoning cube and  salt",
//       "Add water and steam on low heat till cooked. Add the prawns just before fish is cooked and steam. Set seafood aside",
//       "Pour previously washed and sun dried Egusi into a dry frying pan and fry till it starts to pop.",
//       "Allow Egusi to cool and blend. Blend 1/4 small onion and pepper and  pound or blend into the egusi till the egusi forms a dough",
//       "Heat the palm oil till it starts to smoke. Add remaining chopped  onion and pepper and fry for 1 minute",
//       "dd water, crayfish and boil. Taste to correct the seasoning",
//       "Drop Egusi  balls into the boiling stock and cover the pot to cook. The egusi will finally separate into fine  curdles after 10 minutes",
//       "Return the sea foods into the soup and cook for 2 minutes",
//       " Add the bitter leaf  and chopped Okro and a cook for another 3 minutes.",
//       "Serve your Egusi and Okro soup with  garri or pounded yam"

//     ],
//     video: "https://youtu.be/O2QJYYSU0MA?si=C0Cmo-C-gSPnGbIc"
//   },
//   {title: "Yam And Egg Sauce",
//     img:  yemimg,
//     steps:[
//        "Slice your tomatoes, onions, and peppers thinly. A food processor can save time, but be careful not to blend too smoothly.",
//       "Crack your eggs into a bowl, add a pinch of salt, and whisk until fluffy.",
//       "Boil your yam slices separately with a little salt, then drain and keep warm."
//     ],
//     video: "https://youtu.be/e5CXKjxQQyc?si=g51mrKbmLGzjVd4s"
//   },

//   {title: "Yam Porridge",
//     img:  porimg,
//     steps:[
//      "Place your rinsed yam cubes in your large pot. Add just enough water to *cover* the yams. This is a key tip! Too much water will give you a watery porridge. We want it thick and creamy.",
//      "As soon as you add the water, add your blended pepper and onion mix, the ground crayfish, your crumbled stock cubes, and the cleaned pieces of smoked/dry fish.",
//      "Give everything a gentle stir, cover the pot, and bring it to a boil on medium-high heat. Once it's boiling, reduce the heat to a simmer. Let it cook for about 15-20 minutes.The cooking time depends on the size of your yam cubes. You'll know it's ready when you can easily pass a fork through a piece of yam.",
//      "This is my secret to a perfectly creamy, thick porridge! Once the yams are tender, use your wooden spoon to gently mash some of the yam cubes against the side of the pot. You're not making pounded yam; you're just breaking down about a third of the cubes.This mashing action releases the yam's natural starch, which is what creates that signature, luscious, creamy consistency. Stir the mashed bits back into the pot.",
//      "Now, pour your palm oil over the top. Don't stir it in just yet.",
//      "Cover the pot again and let it simmer on low heat for 5-10 more minutes. This allows the oil to cook and for all the flavours to marry, as we say in Nigeria.After 5-10 minutes, stir everything together. The porridge will turn a beautiful, rich orange. If you are using vegetables like Ugu or spinach, add them now. Stir them in and let them wilt for just 2-3 minutes.Finally, taste and adjust your seasoning. Does it need more salt? A pinch more crayfish? Now is the time to make it perfect. Serve it hot, and get ready for comfort in a bowl."
//     ],
//     video: "https://youtu.be/LW7xvo25qyM?si=vBjVnanG8kJe51AD"
//   },

//   {title: "Yam Pepper Soup",
//     img: pspimg ,
//     steps:[
//       "In a large pot, add the meat or fish, chopped onions, seasoning cubes, and a pinch of salt.",
//       "Pour in enough water to cover the ingredients and cook on medium heat until the meat becomes tender.",
//       "If using seafood or fish, cook for a shorter time (about 10-15 minutes) to avoid overcooking.",
//       "Once the meat is tender, add the yam cubes into the pot.Pour in the blended pepper mix and stir well.",
//       "Add ground crayfish, uziza seeds, uda, and ehuru for that authentic Nigerian pepper soup taste.Adjust the seasoning with more salt or Maggi cubes if needed.",
//       "Cover and let it cook for about 15-20 minutes, or until the yam becomes soft and absorbs the flavors.",
//       "Add palm oil or vegetable oil for an extra layer of richness (optional).Sprinkle in freshly chopped scent leaves or parsley for aroma and color.",
//       "Stir gently and allow the soup to simmer for 5 more minutes.Turn off the heat and let the flavors meld for a few minutes before serving."
//     ],
//     video: "https://youtu.be/fNCnK6dKozA?si=cEw4pILwgUCIgUA7"
//   },

//   {title: "Fried Yam",
//     img:  fryaimg,
//     steps:[
//       "Peel and cut the yam tuber into 1 inch cylindrical discs. Make several cuts across the discs to get large chips. Wash the yam chips and place in a bowl.",
//       "Add a little salt and toss the contents to distribute the salt. Set aside for 20 minutes.",
//       "Fry the yam at 350°F.",
//       "When the oil is heated, add a few yam chips, leaving enough room for flipping the chips.",
//       "Stir the chips till they have turned golden.",
//       "Remove the chips and place in the paper towels to absorb the oil."
//     ],
//     video:"https://youtu.be/ZLl8GA52cS8?si=XJDv4snCImiCk4NJ"
//   },

//   {title: "Roasted Yam",
//     img:  ryimg,
//     steps:[
//       "Start by peeling the yam thoroughly and cutting it into thick, round slices or wedges.Rinse the slices in clean water to remove any excess starch.",
//       "Place the yam pieces in a bowl of salted water and let them soak for about 10 minutes.This step helps to season the yam and prevent it from turning brown.",
//       "Drain the yam and pat dry with a kitchen towel. For extra crispiness, you can lightly brush the yam slices with vegetable oil.",
//       "On a Grill or Open Fire: Place the yam slices on a grill rack over medium heat. Roast for 10-15 minutes on each side or until the yam is golden and cooked through. Turn occasionally to prevent burning.",
// "In the Oven: Preheat your oven to 220°C (428°F). Arrange the yam slices on a baking tray lined with parchment paper. Roast for 25-30 minutes, flipping halfway through, until the yam is crispy and golden.",
// "Serve your roasted yam hot with spicy pepper sauce, palm oil, or your favourite dip.Roasted yam pairs perfectly with grilled fish, chicken, or as a standalone snack."
//     ],
//     video:"https://youtu.be/Naewp5-DYvQ?si=Jx3PNfQbEdcMh4kl"
//   },
//   {title: "Pounded Yam",
//     img:  pdyimg,
//     steps:[
//        "Peel and Cut the Yam",
//       "Boil the Yam",
//       "Drain and Start Pounding",
//       " Knead to Perfection",
//       "Serve Hot"
//     ],
//     video:"https://youtu.be/rRbWlnYCjPo?si=kPOM8zZxczzJBW8H"
//   },

//  {title: "Beans Porridge", 
// Img: bpimg,
// Steps:[
//   "pick and rinse",
// "parboil it and pour the water away",
// "Add fresh water,chopped onions and boil on medium heat",
// "season by adding salt ,perper and redoil",
// ],
// Video:"https://youtu.be/r4txaq5k2XQ?si=SpSpFK1yVzpMxQeI"
// },

// {title: "Ewa Gonyi",
// img: ewgimg,
// steps:["pick and wash the beans",
// "put in a pot add enough water and start boiling",
// "add a little salt when it soft and mash slightly with a spoon",
// "heat palm oil until it become bleach ",
// "add chopped onions,blended dried perper",
// "fry slowly on a low heat",
// "add seasoning and salt",
// "continue frying until the pepper becomes dark brown and has strong agonyi roma",
// ],
// video: "https://youtu.be/RZ8j55pjBHE?si=oGFmUJvNM8cSH6qJ"
// },

// {title: "Beans and Yam Porridge",
// img: bypimg,
// steps:["pick and wash beans",
// "put in the pot and add enough water",
// "boil until almost soft",
// " peel and cut yam into medium cubes",
// "add yam into the pot of almost soft beans",
// "add more water if needed",
// "cover and cook until both yam and beans are soft",
// "add blended perper or a mixture of pepper and onions",
// "add palmoil",
// "add seasoning,salt,crayfish,fish and stir gently",
// "continue cooking till your food is ready to be serve",
// ],
// video: "https://youtu.be/fzKcFIgeEFg?si=fcSxtUTJHB6b0gTS"
// },

// {title: "Moimoi",
// img: moiimg,
// steps:[
//   "wash and peel beans",
// "blend the beans,add crayfish,perper,onions",
// "mix the batter,add salt seasoning and oil",
// "prepare your container or either use moimoi leaves,or nylon",
// "portion and wrap ,steam the moimoi check for doneness",
// "serve with any food of yourchoice",
// ],
// video: "https://youtu.be/EtrSIUeuz20?si=pjW62JMG6AVk6xMG"
// },

// {title:"Akara",
// img: akaraImg,
// steps:[
//   "wash and peel beans",
// "whip the batterblend the beans",
// "heat the oil",
// "fry the akara",
// "serve"
// ],
// video: "https://youtu.be/r2hVi_f4M6g?si=I-1qtQvH_wFSDqAd"
// },

// // {title:"jollof spaghetti”
// // img:,
// // steps:["blend perper mix tomato,perper and aonions",
// // ""
// // ""
// // ""
// // ],
// // video:
// // }
// //   // {title: ,
//   //   img:  ,
//   //   steps:[
     
//   //   ],
//   //   video:
//   // },
//   // {title: ,
//   //   img:  ,
//   //   steps:[

//   //   ],
//   //   video:
//   // },
//   // {title: ,
//   //   img:  ,
//   //   steps:[

//   //   ],
//   //   video:
//   // },
//   // {title: ,
//   //   img:  ,
//   //   steps:[

//   //   ],
//   //   video:
//   // },



// ];

export const SuggestedRecipes = [
  {
    title: "Jollof Rice",
    img: jollofStatic,
    steps: [
      "Season the chicken/beef with a teaspoon of salt, one seasoning cube, half a teaspoon each of curry and thyme, half a cup of sliced onions, then let it sit for some minutes. Set on heat and let it boil for 10-15 minutes.",
      "Set aside the meat and the stock in fresh bowls. Peel off the outer layer of ginger/garlic, pound or grind.",
      "Parboil rice: boil about 7 cups of water, add 4 cups of rice, allow boiling for 3 minutes, pour out, wash thoroughly, then set aside.",
      "Add rice and steam.",
      "Pick out the parboiled meat and deep-fry, set aside.",
      "Reduce oil to 250ml (1 cup), add remaining onions, stir, then add ground tomatoes. Cook in oil used for frying meat for better flavor.",
      "Fry tomatoes for about 20 minutes until oil floats and tomatoes darken.",
      "Add meat water, ground ginger/garlic, curry, thyme, salt, 4 cups of water, and seasoning cube. Stir and taste.",
      "Add rice, cover, and cook on low heat for 30-45 minutes. Add water occasionally. Serve with fried meat.",
      "Optional: Dip fried meat in tomato sauce for extra color."
    ],
    video: "https://youtu.be/jDbUg4f9EFw?si=65SUpiB019i_TIH9"
  },
  {
    title: "Nigeria Fried Rice",
    img: nfimg,
    steps: [
      "Parboil the rice. Rinse with cold water and drain.",
      "Pour chicken stock through a sieve to remove onion/thyme. Boil stock, add parboiled rice, curry powder, and salt.",
      "Ensure water is slightly less than rice level. Stir, cover, and cook on medium heat.",
      "Once water dries up, transfer rice to a casserole to cool and prevent sticking.",
      "Divide vegetables and rice for frying in batches.",
      "Heat oil, add onions, diced cow liver, vegetables, and rice in batches. Stir, adjust seasoning, and transfer to a dry pot."
    ],
    video: "https://youtu.be/vxltEx-6IkA?si=_3SxXrm8iyVvHblr"
  },
  {
    title: "Rice and Beans",
    img: rbimg,
    steps: [
      "Pick, rinse, and cook beans until tender but not mushy (40-45 mins).",
      "Add diced onions and cover with water, cook until beans are almost done.",
      "Rinse rice until water is clear, add to beans with butter/oil and salt. Cook until done.",
      "Serve with your favorite sauce, soup, or stew."
    ],
    video: "https://youtu.be/rDvTka_c7TQ?si=9NAMIPC233l_IYlx"
  },
  {
    title: "Rice and Beans Jollof",
    img: rbjollfimg,
    steps: [
      "Wash rice and beans separately. Blend tomatoes, bell peppers, onions, and scotch bonnet.",
      "Parboil beans 10 mins, add rice, cook another 10 mins, add water if needed.",
      "Heat oil, add blended tomatoes/peppers, fry 15-20 mins until oil floats.",
      "Add seasoning cubes, salt, curry powder, thyme, stir, add 2 cups water, boil 5 mins.",
      "Add cooked rice and beans, stir, cover, cook low heat 10 mins.",
      "Serve with fried plantains or any side dish."
    ],
    video: "https://youtu.be/sIG7o_9BlOc?si=929RBeSCiggp5lDi"
  },
  {
    title: "Egusi And Vegetable Soup",
    img: egusiImg,
    steps: [
      "Grind 4 cups of egusi with a dry blender, add 1 cup water to make thick paste.",
      "Parboil meat with ingredients for taste.",
      "Cook meat 10 mins, add water and cook until tender.",
      "Wash stockfish and dry fish, set aside.",
      "Heat 300ml palm oil, add egusi paste, stir 8-10 mins, add cooked meat.",
      "Add dry fish, stockfish, crayfish, seasoning cube, scotch bonnet, 2 cups water, cover halfway, boil 10 mins.",
      "Add dawadawa, salt, utazi leaves, simmer 2 mins. Soup is ready."
    ],
    video: "https://youtu.be/SLxSksjC_0g?si=66WCchXUiMGO7jFr"
  },
  {
    title: "Ofada Rice",
    img: ofadaimg,
    steps: [
      "Wash rice thoroughly in cold water.",
      "Soak rice 10-15 mins, drain.",
      "Boil water in pot, add rice, cook until tender but firm (20-25 mins).",
      "Drain and set aside."
    ],
    video: "https://youtu.be/spt-1cvD-nw?si=tIwB2h23QEcMd0Aa"
  },
  {
    title: "Coconut Rice",
    img: corimg,
    steps: [
      "Wash rice until water runs clear.",
      "Heat oil, sauté onion and garlic until translucent.",
      "Add chopped bell peppers, cook a few mins, then curry powder.",
      "Add rice, stir to coat with oil and spices.",
      "Add coconut milk and broth/water to cover rice by 1 inch.",
      "Cover, simmer low 20-25 mins, check and stir occasionally.",
      "Fluff rice with fork, optionally mix in vegetables."
    ],
    video: "https://youtu.be/l9BtWjhck1E?si=0LV2q3ls7eWcF05_"
  },
  {
    title: "Pounded Yam",
    img: pdyimg,
    steps: [
      "Peel and cut yam.",
      "Boil yam until soft.",
      "Drain, pound until smooth and stretchy.",
      "Knead to perfection.",
      "Serve hot."
    ],
    video: "https://youtu.be/rRbWlnYCjPo?si=kPOM8zZxczzJBW8H"
  },
  {
    title: "Moimoi",
    img: moiimg,
    steps: [
      "Wash and peel beans.",
      "Blend beans with crayfish, pepper, onions.",
      "Mix batter, add salt, seasoning, oil.",
      "Prepare container or moimoi leaves/nylon.",
      "Portion, wrap, steam, check doneness.",
      "Serve with any food of choice."
    ],
    video: "https://youtu.be/EtrSIUeuz20?si=pjW62JMG6AVk6xMG"
  },
  {
    title: "Akara",
    img: akaraImg,
    steps: [
      "Wash and peel beans.",
      "Whip batter, blend beans.",
      "Heat oil, fry akara.",
      "Serve."
    ],
    video: "https://youtu.be/r2hVi_f4M6g?si=I-1qtQvH_wFSDqAd"
  },
  {
    title: "Yam Porridge",
    img: porimg,
    steps: [
      "Place rinsed yam cubes in pot, add water to cover.",
      "Add blended pepper/onion mix, crayfish, stock cubes, smoked fish.",
      "Stir, cover, bring to boil, then simmer 15-20 mins until yam soft.",
      "Mash about a third of yam for creaminess.",
      "Pour palm oil over, cover, simmer 5-10 mins.",
      "Add vegetables like Ugu or spinach, stir 2-3 mins, adjust seasoning, serve hot."
    ],
    video: "https://youtu.be/LW7xvo25qyM?si=vBjVnanG8kJe51AD"
  }
];

export const recipeDB = {
  "Rice": ["Jollof Rice", "Rice and Beans", "Ofada Rice", "Coconut Rice", "Nigerian Fried Rice", "Rice and Beans Jollof"],
  "Egusi": ["Egusi and Vegetable Soup", "Egusi And Okro Soup", "Egusi Ijebu Soup"],
  "Beans": ["Moi-Moi", "Beans Porridge", "Beans and Yam Porridge", "Ewa Gonyi", "Akara", ],
  "Yam": ["Yam And Egg Sauce", "Yam Porridge", "Pounded Yam", "Fried Yam", "Roasted Yam", "Yam Pepper Soup"],
  "Wateryam":["Ikokore", "Ojojo"],
  "Plantain": ["Fried Plantain & Egg", "Plantain Chips", "Dodo", "Boli", "Plantain Porridge", "Boiled Plaintain"],
  "sphagetti": ["Spaghetti Bolognese", "Spaghetti Carbonara"],
  "Garri": ["Efo Riro with Garri", "Egusi Soup with Garri"],

  
};