// id | name | vibe | three things to order | Wikimedia Commons file
const T = {
mix: `pizza|Pizza|Hot, shared, zero dishes|Half pepperoni, half mushroom;Margherita with extra basil;Hawaiian, no apologies|Pizza-3007395.jpg
burger|Burgers|Messy in a good way|Smash burger with grilled onions;Mushroom Swiss;Bacon and blue cheese|RedDot_Burger.jpg
tacos|Street tacos|Two bites each, order six|Al pastor with pineapple;Carne asada;Carnitas and salsa verde|001_Tacos_de_carnitas,_carne_asada_y_al_pastor.jpg
birria|Birria tacos|Crispy, cheesy, dunkable|Quesabirria with consommé;Birria ramen;Three tacos and a horchata|Birria_tacos_from_Teddy's_Red_Tacos,_Venice_CA.jpg
sushi|Sushi|Fresh and a bit fancy|Spicy tuna roll;Salmon nigiri;Rainbow roll to split|Sushi_platter.jpg
ramen|Ramen|A hug in a bowl|Tonkotsu with a soft egg;Spicy miso;Shoyu with extra noodles|Shoyu_Ramen（Tokyo_Ramen）_-_01.jpg
pho|Pho|Light but filling|Rare steak and brisket;Chicken pho;Add spring rolls|Bowl_of_Meatball_pho.jpg
padthai|Thai food|Sweet, sour, spicy|Shrimp pad thai;Green curry with chicken;Drunken noodles, medium heat|Phat_Thai_kung_Chang_Khien_street_stall.jpg
indian|Indian food|Saucy, with naan|Butter chicken and garlic naan;Saag paneer;Lamb vindaloo if you're brave|Butter_Chicken_&_Butter_Naan_-_Home_-_Chandigarh_-_India_-_0006.jpg
burrito|Burritos|One-handed dinner|California burrito with fries inside;Bean and cheese, red sauce;Carnitas, wet style|Burrito.JPG
gyro|Gyros|Garlicky and quick|Lamb gyro with extra tzatziki;Chicken souvlaki plate;Greek salad and feta fries|Pita_giros.JPG
friedchicken|Fried chicken|Crunch above all|Two-piece dark with biscuit;Nashville hot tenders;Chicken and waffles|Fried-Chicken-Set.jpg
bbq|Barbecue|Smoky, needs napkins|Brisket by the half pound;Pork ribs and mac;Pulled pork sandwich|Plate_of_brisket,_BBQ_ribs,_pulled_pork,_South_Texas_beans_and_pickled_jalapeños_from_the_Pinkerton's_BBQ_San_Antonio_location.jpg
steak|Steakhouse|Treat yourselves|Ribeye, medium rare;Steak frites;Filet with a loaded potato|Steak_with_shitaki_mushrooms.jpg
kbbq|Korean BBQ|Cook it at the table|Pork belly with lettuce wraps;Marinated short rib;Kimchi stew on the side|Korean_Barbecue-Samgyeopsal-01.jpg
bibimbap|Bibimbap|Crispy rice, runny egg|Hot stone with beef;Spicy pork;Tofu and extra gochujang|Dolsot-bibimbap.jpg
dimsum|Dim sum|Small plates, big order|Soup dumplings;Shrimp har gow;Barbecue pork buns|Chinese_DimSum_(9023590541).jpg
chinese|Chinese takeout|Leftovers tomorrow|Orange chicken and fried rice;Beef and broccoli;Salt and pepper shrimp|Flickr_preppybyday_4786746354--Orange_chicken.jpg
poke|Poke bowls|Cold, fresh, build your own|Shoyu ahi on rice;Spicy salmon with avocado;Half rice, half greens|Shoyu_and_onion_poke.jpg
wings|Wings|Game-night energy|Buffalo with blue cheese;Lemon pepper;Garlic parmesan|Buffalo_wings-01.jpg
cheesesteak|Cheesesteaks|Hot, greasy, perfect|Whiz with onions;Provolone and mushrooms;Chicken cheesesteak|PatsCheesesteak.jpg
fishchips|Fish and chips|Golden with malt vinegar|Cod and chips;Fish tacos instead;Clam chowder to start|Fish_and_chips_blackpool.jpg
boil|Seafood boil|Bibs on, phones away|Shrimp, corn and sausage;Crawfish, medium;Snow crab to split|Mid_City_Yacht_Club_Crawfish.jpg
enchiladas|Enchiladas|Cheesy plate, hot plate|Chicken with green sauce;Cheese with red sauce;Christmas style, both sauces|Enchilada_Rice_Beans.jpg
breakfast|Breakfast for dinner|Cozy and a bit rebellious|Pancakes and bacon;Chilaquiles;Diner omelette with hash browns|Foodiesfeed.com_pouring-honey-on-pancakes-with-walnuts.jpg
curry|Japanese curry|Mild, rich, comforting|Chicken katsu curry;Beef curry;Curry udon|Beef_curry_rice_003.jpg
salad|Big salad|Feel good after|Chicken Caesar;Cobb with ranch;Southwest with crispy tortilla|Caesar_salad_(2).jpg
shawarma|Shawarma|Garlic sauce on everything|Chicken plate with rice;Beef wrap;Falafel and hummus|Shawarma_2.jpg`,
fast: `innout|In-N-Out|Short menu, long line|Double-Double Animal Style;Animal Style fries;Neapolitan shake|In-N-Out_Double_Double_(43794328775).jpg
mcd|McDonald's|The classic|Big Mac meal;10-piece McNuggets;Large fries and a McFlurry|McDonald’s_Big_Mac_(May_2025).png
tacobell|Taco Bell|Late-night royalty|Crunchwrap Supreme;Crunchy tacos;Cheesy Gordita Crunch and a Baja Blast|Taco_Bell_Crunchy_Taco_(36790432774).jpg
cfa|Chick-fil-A|Polite chicken (closed Sundays)|Spicy Deluxe;Nuggets with Polynesian sauce;Waffle fries and a lemonade|ChickFilA-ChickenSandwich.jpg
wendys|Wendy's|Square patties, Frosty chaser|Baconator;Spicy chicken sandwich;Fries dipped in a Frosty|Baconator_-_Wendy's,_Brighton_2024-06-01.jpg
popeyes|Popeyes|Loud crunch|Spicy chicken sandwich;Bone-in with Cajun fries;Red beans and rice|Popeyes_chicken_sandwich.jpg
canes|Raising Cane's|It's all about the sauce|Box Combo, extra sauce;3 Finger Combo;Swap the slaw for more toast|Raising_Cane's_3_Finger_Combo.jpg
chipotle|Chipotle|Practically a salad|Chicken bowl, half rice;Steak burrito;Chips and guac|2022-02-01_19_25_33_A_burrito_bowl_from_Chipotle_in_the_Franklin_Farm_section_of_Oak_Hill,_Fairfax_County,_Virginia.jpg
fiveguys|Five Guys|Bag full of fries|Bacon cheeseburger, all the way;Little cheeseburger;Cajun fries to share|Five_Guys_Burgers_and_Fries_(7025300923).jpg
kfc|KFC|Bucket night|Original Recipe bucket;Famous Bowl;Pot pie|KFC_-_Pressure-fried_Chicken_-_Kolkata_2013-02-08_4440.JPG
culvers|Culver's|Curds and custard|ButterBurger with cheese;Cheese curds;Custard of the day|Culver's_ButterBurger_Deluxe_with_Cheese_Sauce.jpg
wingstop|Wingstop|Pick a flavor, or four|Lemon pepper;Mango habanero;Cajun fries with ranch|Wingstop_wings.jpg
jack|Jack in the Box|Burgers and tacos, why not|Two tacos;Sourdough Jack;Curly fries|Jack_In_The_Box_Brunch_Burger_(31002112546).jpg
caesars|Little Caesars|Pizza in five minutes|Classic pepperoni;Crazy Bread;Deep dish pepperoni|Little_Caesars_The_Batman_Pizza_2022.jpg
subway|Subway|You're the boss of it|Italian B.M.T.;Steak and cheese;Two cookies, minimum|Subway_Footlong_Signature_Sandwiches.jpg
bk|Burger King|Flame-grilled|Whopper with cheese;Chicken fries;Onion rings|WHOPPER_with_Cheese,_at_Burger_King_(2014.05.04).jpg
arbys|Arby's|They have the meats|Classic roast beef;Beef 'n Cheddar;Curly fries|Arbysbeefandfries.JPG
dq|Dairy Queen|Dinner, then mostly dessert|Chicken strip basket;Cookie dough Blizzard;Chili cheese dog|Dairy_Queen_Blizzard.jpg
whataburger|Whataburger|Big orange comfort|Whataburger with cheese;Patty melt;Honey BBQ chicken strip sandwich|Whataburger_hamburger_and_fries.jpg
panda|Panda Express|Two entrees and a side|Orange chicken;Honey walnut shrimp;Half chow mein, half rice|Flickr_preppybyday_4786746354--Orange_chicken.jpg
sonic|Sonic|Eat in the car|Chili cheese coney;Tots;Cherry limeade|Hot_dog_with_mustard.png`,
home: `lasagna|Lasagna|Worth the wait|Classic beef and ricotta;Skillet lasagna in 30 minutes;Spinach and mushroom|Lasagne_-_stonesoup.jpg
spaghetti|Spaghetti and meatballs|Everyone says yes|Pork and beef meatballs;Turkey meatballs;Jarred sauce, no shame|Spaghetti_and_meatballs_1.jpg
carbonara|Carbonara|Five ingredients, 20 minutes|Bacon and parmesan;Add peas;Real-deal guanciale|Espaguetis_carbonara.jpg
mac|Mac and cheese|Maximum comfort|Baked with breadcrumbs;Stovetop with cheddar;Add hot dogs, be honest|Original_Mac_n_Cheese_.jpg
grilledcheese|Grilled cheese|Ten minutes flat|With tomato soup;Cheddar and apple;Add bacon|Classic_Grilled_Cheese_Sandwich_(25791331763)_(cropped).jpg
stirfry|Stir fry|Cleans out the fridge|Chicken and broccoli;Beef and peppers;Tofu with peanut sauce|Making_Stir-Fry_(3286445383).jpg
fajitas|Fajitas|One pan, big sizzle|Chicken with peppers;Skirt steak and lime;Shrimp, done in 15|Chicken_fajita_platter,_Lone_Star_Texas_Grill,_Windsor,_Ontario,_2025-06-14_03.jpg
meatloaf|Meatloaf|Better than you remember|Classic ketchup glaze;Mini loaves cook faster;Sandwiches tomorrow|MeatloafWithSauce.jpg
chili|Chili|One pot, many bowls|Beef and bean;White chicken chili;Over a baked potato|Bowl_of_chili.jpg
roastchicken|Roast chicken|Smells like a real home|Lemon and garlic;Sheet pan with potatoes;Store rotisserie, we won't tell|Max's_Roasted_Chicken_-_Evan_Swigart.jpg
omelette|Omelettes|Fast and fancy-ish|Ham and cheddar;Mushroom and Swiss;Spanish tortilla|FoodOmelete.jpg
friedrice|Fried rice|Best with leftovers|Egg and scallion;Kimchi and spam;Shrimp and pineapple|Koh_Mak,_Thailand,_Fried_rice_with_seafood,_Thai_fried_rice.jpg
quesadilla|Quesadillas|Crispy, cheesy, done|Chicken and pepper jack;Black bean and corn;Leftover anything|Chuy's_chicken_quesadilla,_Tallahassee.jpg
tikka|Tikka masala|Spice-cabinet flex|Chicken thighs, jarred sauce;Chickpea version;Frozen naan, hot oven|Chicken_tikka_masala_(cropped).jpg
pulledpork|Pulled pork|Slow cooker does the work|On brioche with slaw;Over nachos;In tacos with pickled onion|Pulled_pork_while_pulling.JPG
grits|Shrimp and grits|Southern showstopper|Bacon and scallion;Cajun butter;Extra cheddar grits|Shrimp_and_grits_at_the_Green_Goddess.jpg
pattymelt|Patty melts|Diner at home|Rye, Swiss, onions;Sourdough and cheddar;Secret sauce on the side|Finished_patty_melt,_cut_open.jpg
bburrito|Breakfast burritos|Any hour is fine|Egg, potato, green chile;Chorizo and cheese;Bacon and avocado|New_Mexican_breakfast_burrito.jpg`,
sweet: `icecream|Ice cream|Never wrong|Two scoops, waffle cone;Cookies and cream;Affogato|Vanilla_Ice_Cream_Cone_at_Camp_Manitoulin.jpg
donut|Donuts|Get the dozen|Hot glazed;Maple bar;Old-fashioned|Glazed-Donut.jpg
cheesecake|Cheesecake|One slice, two forks|Plain with berries;Basque style;Oreo|Baked_cheesecake_with_raspberries_and_blueberries.jpg
brownies|Brownies|Corner piece or center?|Warm with ice cream;Salted caramel;Box mix, extra egg|Chocolate_brownies_without_table.jpg
shake|Milkshakes|Dessert with a straw|Strawberry;Chocolate malt;Peanut butter banana|Strawberry_milk_shake_(cropped).jpg
churros|Churros|Cinnamon sugar everywhere|With chocolate;Filled with cajeta;Churro sundae|Chocolate_con_churros_(27343655726).jpg
cookies|Cookies|Warm, obviously|Chocolate chip;Snickerdoodle;Ice cream sandwich|Choco_chip_cookie.png
pie|Pie|Ask for it heated|Apple à la mode;Key lime;Banana cream|Apple_pie_14.jpg
tiramisu|Tiramisu|Coffee and cream|The classic;Pistachio;Share it, or don't|Tiramisu_-_Raffaele_Diomede.jpg
crepes|Crêpes|Thin, folded, fancy|Nutella and banana;Lemon sugar;Strawberries and cream|Crepes_dsc07085.jpg
waffles|Waffles|Syrup in every square|Berries and cream;Liège with pearl sugar;Ice cream on top|Waffles_with_Strawberries.jpg
cinnamon|Cinnamon rolls|The whole house smells good|Cream cheese icing;Pecan sticky bun;Middle piece first|Cinnamon_roll_in_Stockholm.jpg
split|Banana split|Made for two spoons|Three flavors, three sauces;All hot fudge;Extra cherries|Banana_split_1.jpg
sundae|Sundaes|Whipped cream tower|Hot fudge;Strawberry;Caramel pecan|StrawberrySundae.jpg
froyo|Frozen yogurt|Toppings are the point|Tart with fruit;Chocolate with cookie dough;Just a cup of toppings|Yogurtland_Yogurt_High_Res_blue_gradient_bg_2.webp
boba|Boba tea|Drink it, chew it|Brown sugar milk tea;Mango green tea;Taro with boba|Thai_Iced_Bubble_Tea_-_Sonoma_Pho_-_Stierch_-_2019.jpg`
};
export const FOODS = {};
for (const mode in T) for (const line of T[mode].split("\n")) {
  const [id, name, vibe, picks, file] = line.split("|");
  FOODS[id] = { name, vibe, picks: picks.split(";"), file, mode };
}
