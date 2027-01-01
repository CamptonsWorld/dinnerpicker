// id | title | one-liner | streaming service (US, checked Dec 31, 2026; blank = look it up) | poster
// Posters: "tv/..." is TVmaze, anything else is an English Wikipedia file path.
const T = {
film: `spidey|Spider-Man: Brand New Day|Everyone forgot Peter Parker. Crime didn't|Netflix|9/9a/Spider-Man_Brand_New_Day_poster.jpg
cliff|The Further Mis-Adventures of Cliff Booth|Brad Pitt, Fincher and Tarantino in 1977|Netflix|a/a2/The_Further_Mis-Adventures_of_Cliff_Booth_poster.jpeg
raygunn|Ray Gunn|The last human detective in an alien city|Netflix|1/14/Ray_Gunn_poster.jpg
mario|The Super Mario Galaxy Movie|Bright, loud, off to space|Netflix|b/bf/The_Super_Mario_Galaxy_Movie_poster.jpeg
kpop|KPop Demon Hunters|Pop stars by day, demon slayers by night|Netflix|9/93/KPDHposter.jpeg
wakeup|Wake Up Dead Man|Benoit Blanc takes another case|Netflix|d/d9/WakeUpDeadMan_poster.jpg
magic2|Practical Magic 2|The Owens witches are back|HBO Max|4/47/Practical_Magic_2_%28film_poster%29.png
verity|Verity|Steamy thriller from the Colleen Hoover novel|Prime Video|6/60/Verity_poster.jpg
shelter|Shelter|Jason Statham, retired, not for long|Prime Video|e/eb/Shelter_2026_poster.jpeg
hailmary|Project Hail Mary|Ryan Gosling alone in space, mostly|Prime Video|3/3b/Project_Hail_Mary_poster.jpg
mk2|Mortal Kombat II|The tournament, the fatalities, all of it|Prime Video|9/9a/Mortal_Kombat_II_%28film%29_poster.jpg
yourmother|Your Mother Your Mother Your Mother|Mahershala Ali in a tense thriller|Prime Video|a/a3/Your_Mother_Your_Mother_Your_Mother_poster.jpg
coyote|Coyote vs. Acme|Wile E. Coyote finally gets a lawyer|Paramount+|c/c0/Coyote_vs._Acme_poster.jpg
weight|The Weight|Ethan Hawke smuggles gold in 1933 Oregon|Paramount+|b/b1/The_Weight_poster_%282026%29.jpg
beast|Heart of the Beast|Brad Pitt and a 58-mile walk to safety|Paramount+|4/49/Heart_of_the_Beast_film_poster.jpg
anymeans|By Any Means|Historical crime with Mark Wahlberg|Paramount+|3/32/By_Any_Means_poster.jpeg
mayday|Mayday|Ryan Reynolds action comedy|Apple TV|0/01/Mayday_poster.jpg
warrior|Way of the Warrior Kid|Chris Pratt helps a bullied kid toughen up|Apple TV|5/5b/Way_of_the_Warrior_Kid_poster.jpg
f1|F1|Brad Pitt goes very fast|Apple TV|3/38/F1_%282025_film%29.png
island|Forgotten Island|DreamWorks does Filipino folklore|Peacock|6/65/Forgotten_Island_poster.jpeg
spa|Spa Weekend|Four friends, one messy getaway|Peacock|0/09/Spa_Weekend_poster.jpg
rebirth|Jurassic World Rebirth|Dinosaurs. Bad idea, again|Peacock|a/a5/Jurassic_World_Rebirth_poster.jpg
amziah|The Rivals of Amziah King|McConaughey in a modern western|Hulu|b/b5/The_Rivals_of_Amziah_King_poster.jpeg
prada2|The Devil Wears Prada 2|Miranda Priestly returns. That's all|Hulu|9/97/The_Devil_Wears_Prada_2_%28film_poster%29.png
toy5|Toy Story 5|Woody and Buzz, one more time|Disney+|0/08/Toy_Story_5_poster.jpg
hoppers|Hoppers|Pixar goes undercover with the animals|Disney+|6/6c/Hoppers_film_poster.jpg
avatar3|Avatar: Fire and Ash|Back to Pandora, clear your evening|Disney+|9/95/Avatar_Fire_and_Ash_poster.jpeg
zoo2|Zootopia 2|Judy and Nick on a new case|Disney+|6/6a/Zootopia_2_%282025_film%29.jpg`,
tv: `hp|Harry Potter|The books again, one season at a time|HBO Max|tv/648/1621498.jpg
pitt|The Pitt|One ER shift, hour by hour|HBO Max|tv/659/1648817.jpg
gilded|The Gilded Age|Old money, new money, big hats|HBO Max|tv/648/1622443.jpg
emily|Emily in Paris|Outfits, croissants, bad decisions|Netflix|tv/652/1630937.jpg
wives|The Hunting Wives|Texas secrets and a lot of wine|Netflix|tv/648/1620785.jpg
from|FROM|Nobody can leave this town|MGM+|tv/621/1554646.jpg
frisco|Frisco King|A New Orleans gangster lands in Texas|Paramount+|tv/657/1644215.jpg
tulsa|Tulsa King|A New York capo starts over in Tulsa|Paramount+|tv/646/1615902.jpg
lioness|Lioness|Undercover work, constant stress|Paramount+|tv/635/1587727.jpg
br2099|Blade Runner 2099|Fifty years after 2049|Prime Video|tv/653/1634189.jpg
reacher|Reacher|Big man solves problems|Prime Video|tv/636/1591350.jpg
rings|The Rings of Power|Middle-earth, long before Frodo|Prime Video|tv/650/1627263.jpg
beastgames|Beast Games|Huge cash, huge chaos|Prime Video|tv/652/1630931.jpg
campus|Off Campus|College hockey romance|Prime Video|tv/624/1562439.jpg
noir|Spider-Noir|A washed-up Spider-Man turned detective|Prime Video|tv/626/1566111.jpg
murders|Only Murders in the Building|Podcasters keep finding bodies|Hulu|tv/652/1630933.jpg
paradise|Paradise|A perfect town with a big secret|Hulu|tv/614/1536865.jpg
alien|Alien: Earth|The ship crashes here this time|Hulu|tv/586/1466409.jpg
vision|VisionQuest|Vision, rebooted and on the run|Disney+|tv/636/1592334.jpg
percy|Percy Jackson and the Olympians|Gods, monsters, summer camp|Disney+|tv/651/1628736.jpg
stick|Stick|A washed-up golfer finds a prodigy|Apple TV|tv/646/1615054.jpg
monkey|Bad Monkey|Florida crime with jokes|Apple TV|tv/649/1623869.jpg
nocturne|Nocturne|An ex-soldier turned homicide detective|Apple TV|tv/643/1609134.jpg
horses|Slow Horses|The worst spies in Britain|Apple TV|tv/641/1604425.jpg
silo|Silo|Ten thousand people, one giant bunker|Apple TV|tv/631/1577677.jpg
shrinking|Shrinking|A therapist stops holding back|Apple TV|tv/610/1527402.jpg
pluribus|Pluribus|A miserable woman versus world happiness|Apple TV|tv/592/1481086.jpg
paper|The Paper|The Office crew at a dying newspaper|Peacock|tv/636/1591367.jpg`,
binge: `office|The Office|You know every line already||tv/481/1204342.jpg
friends|Friends|They'll be there for you||tv/41/104565.jpg
seinfeld|Seinfeld|A show about nothing||tv/83/207960.jpg
parks|Parks and Recreation|Aggressively cheerful||tv/481/1204341.jpg
bb|Breaking Bad|Just one episode, sure||tv/501/1253519.jpg
schitts|Schitt's Creek|Rich people, no money||tv/279/697623.jpg
gilmore|Gilmore Girls|Coffee and fast talking||tv/4/11308.jpg
newgirl|New Girl|Who's that girl?||tv/481/1202650.jpg
b99|Brooklyn Nine-Nine|Cool cool cool||tv/402/1007484.jpg
lasso|Ted Lasso|Relentlessly nice||tv/634/1585930.jpg
severance|Severance|Start it over, spot the clues||tv/548/1371406.jpg
shrek|Shrek|Somebody once told me||7/7b/Shrek_%282001_animated_feature_film%29.jpg
bride|The Princess Bride|As you wish||d/db/Princess_bride.jpg
bttf|Back to the Future|Still perfect||d/d2/Back_to_the_Future.jpg
jurassic|Jurassic Park|The good one||e/e7/Jurassic_Park_poster.jpg
knives|Knives Out|Sweaters and suspects||1/1f/Knives_Out_poster.jpeg
budapest|The Grand Budapest Hotel|Every frame a postcard||1/1c/The_Grand_Budapest_Hotel.png
spirited|Spirited Away|Cozy and strange||d/db/Spirited_Away_Japanese_poster.png
superbad|Superbad|McLovin||8/8b/Superbad_Poster.png
meangirls|Mean Girls|On Wednesdays we wear pink||a/ac/Mean_Girls_film_poster.png
madmax|Mad Max: Fury Road|One long perfect chase||6/6e/Mad_Max_Fury_Road.jpg
lotr|The Fellowship of the Ring|Extended edition, obviously||f/fb/Lord_Rings_Fellowship_Ring.jpg
oceans|Ocean's Eleven|The coolest heist||6/68/Ocean%27s_Eleven_2001_Poster.jpg
blonde|Legally Blonde|What, like it's hard?||b/be/Legally_Blonde_film_poster.png
knight|The Dark Knight|Why so serious?||1/1c/The_Dark_Knight_%282008_film%29.jpg`
};
export const WATCH = {};
for (const mode in T) for (const line of T[mode].split("\n")) {
  const [id, name, vibe, on, img] = line.split("|");
  WATCH["w-" + id] = { name, vibe, on, img, mode };
}
