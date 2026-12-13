/** Notes copied from the Figma pages. A note describes that screen. It does not select the journey. */

export const androidFile =
  "https://www.figma.com/design/PoZ9KqljanQhWxm02gBrfl/Entertainer-Design-Lab?node-id=75-402";

export const iosFile =
  "https://www.figma.com/design/PoZ9KqljanQhWxm02gBrfl/Entertainer-Design-Lab?node-id=82-2";

export const observationsBoard =
  "https://www.figma.com/board/STNzir8efrxNsEHabI1BJa/Entertainer?node-id=9-484";

export const androidIntro =
  "Pixel 8 emulator, 10 December 2026. Version 10.12.2. Signed out. Location was allowed. Notifications were not.";

export const androidSummary =
  "A guest can browse Home, Search, the map and a merchant. Account and Buy now both opened the email sign-in. Nothing was bought. Distances are thousands of kilometres because the emulator is not in the UAE.";

export const iosIntro =
  "iPhone 15 Pro, 13 December 2026. Version 10.12.2. Signed in.";

export const iosSummary =
  "Home, a hotel, Delivery, memberships, a partner benefit, and checkout for UAE 2027. Search and Account were not opened. Nothing was paid.";

export const androidScreens = [
  { title: "01 Language", note: "English is selected, with Arabic beside it. Continue is the blue button." },
  { title: "02 Sign in", note: "Email, Google and Facebook. Account and Buy now both returned here while signed out." },
  { title: "03 Location", note: "The screen asks for location, with Allow and Skip for now." },
  { title: "04 System location", note: "The Android permission dialog. While using the app was chosen." },
  { title: "05 Notifications", note: "Never Miss an Offer. Allow and Skip for now." },
  { title: "06 System notifications", note: "Don’t allow was chosen." },
  { title: "07 Home", note: "All Offers, Dining, Wellness, Activities and Retail. The hero repeats AED 650 a year and save over AED 11,050." },
  { title: "08 Explore all places", note: "One card reads TEST Merchant, 7543.2 km. Beside it, Maria Bonita Taco Shop." },
  { title: "09 Popular and places", note: "Burger King and Papa Johns, around 13,000 km. Malls include Dubai Festival City." },
  { title: "10 Top this week", note: "Krispy Kreme and Little Bangkok Thai Restaurant, again around 13,000 km." },
  { title: "11 Moods and new", note: "Easy Day Out and Meat-Free Choices. New This Month includes ThyBlends in DIFC." },
  { title: "12 Merchant", note: "ThyBlends. Buy 1 get 1 free, members only, Adult Workshop, AED 249 savings." },
  { title: "13 Merchant, further down", note: "Kids Workshop, AED 149 savings. The About text starts with the characters <p>." },
  { title: "14 Offer", note: "Adult Workshop. Buy 1 get 1 free. Estimated savings AED 249. Available from 02 Jan 2027." },
  { title: "15 Reviews and map", note: "No reviews. The map says 13045.3 km away." },
  { title: "16 Search", note: "Suggested malls, and chips such as Brunch, Pizza and Sushi." },
  { title: "17 Search results", note: "The query pizza. Pizza Di Rocco, PizzaExpress and Debonairs Pizza, around 13,000 km." },
  { title: "18 Filters, top", note: "Cuisine, offer category, level and type." },
  { title: "19 Filters, rest", note: "Buy One Get One Free is an offer type. The footer said Show 577 Results." },
  { title: "20 Map", note: "The pizza search on a map of Dubai." },
  { title: "21 Map card", note: "Freedom Pizza, 4.2, 13063 km, Dubai Studio City." },
  { title: "22 Sort", note: "Relevance, Distance, Popularity, Newest, Rating." },
  { title: "23 Country", note: "UAE, Saudi Arabia, Qatar, Bahrain, Oman, Kuwait, Singapore. Left on UAE." },
  { title: "24 All Offers", note: "Mood chips include Casual Dining and Cafés and Bakeries." },
  { title: "25 Dining", note: "Casual Dining and Premium Dining." },
  { title: "26 Wellness", note: "Spas and Women’s Salons." },
  { title: "27 Activities", note: "Family Activities and Desert Safaris." },
  { title: "28 Retail", note: "Car Services and Pet Care." },
  { title: "29 Help", note: "A helper. It says it is an AI assistant." },
  { title: "30 Help reply", note: "The reply to How does the ENTERTAINER work? is the assistant’s answer, not a checked rule." },
  { title: "31 Device limit", note: "The email code was refused. Too many devices. Sign-in did not finish." },
] as const;

export const iosScreens = [
  { title: "01 Home", note: "UAE is selected. The hero says save over 11,050, and 650 a year. The row includes Hotels and Delivery." },
  { title: "02 Home, further", note: "Family Day Out and Shisha Nights. Hakubo and Dermatica Medica say Members only. Distances are thousands of kilometres." },
  { title: "03 Home, places", note: "Circle Mall and Dubai Festival City. The next heading is Because You Picked Premium Dining." },
  { title: "04 Picked for you", note: "Picked for You. Maria Bonita Taco Shop and Cote Jardin, both Members only." },
  { title: "05 Country", note: "UAE is selected, then Saudi Arabia, Qatar, Bahrain, Oman, Kuwait and Singapore." },
  { title: "06 Hotels", note: "Danat Jebel Dhanna Resort, 5 stars, in Abu Dhabi. Distances are still thousands of kilometres." },
  { title: "07 Hotel", note: "Book the stay first, then redeem at check-in. About and Reviews were not opened." },
  { title: "08 Delivery", note: "Delivering to Current location. The list had not finished loading." },
  { title: "09 Delivery address", note: "The address field was left empty. Nothing was ordered." },
  { title: "10 Delivery location", note: "A map asks to confirm a pin. A hotel in Dubai is in the search field. Not an order." },
  { title: "11 Memberships", note: "UAE 2027 at 650.00, selected. GCC 2027 at 795.00. Valid until 30 Dec 2027." },
  { title: "12 Memberships, further", note: "Share with up to 3 family members. Buy Now stays on the bar. Nothing was paid." },
  { title: "13 Checkout", note: "The public checkout for UAE 2027, at 650.00. Apple Pay, card, Tabby and Tamara. Nothing was paid." },
  { title: "14 Benefits", note: "G8TS. 3 workout classes for AED 150. The code was not on this part of the screen." },
] as const;

export const boardOpenings = [
  { name: "Personalised home", hypothesis: "More relevant offers based on interests." },
  { name: "Contextual discovery", hypothesis: "Offers based on location, time and intent." },
  { name: "Preference-led onboarding", hypothesis: "Bring relevant preferences out of settings." },
  { name: "Savings visibility", hypothesis: "Reinforce the value of membership." },
  { name: "Premium visual experience", hypothesis: "Stronger hierarchy, consistency and interaction." },
] as const;

export const boardNote = "Personalisation does not seem contextual to the user.";

/** His lines from the board, paired only with screens that were opened. */
export const matchedNotes = [
  {
    point: "Personalisation does not seem contextual.",
    match: "iPhone 01 still opens on the membership hero. Further down, iPhone 03 says Because You Picked Premium Dining, and iPhone 04 says Picked for You.",
  },
  {
    point: "Once signed in, there is no welcome. It feels generic.",
    match: "iPhone 01. The first screen is the same membership pitch, not a greeting.",
  },
  {
    point: "Sign-up is offered on the categories. Home does not feel like home.",
    match: "Android 07 and Android 24 to 28 keep the membership hero above the chips. iPhone 03 keeps a Buy now bar on screen.",
  },
  {
    point: "Onboarding has a language choice. It could do more.",
    match: "Android 01. English is selected, Arabic is beside it. A later step that asks someone to pick interests was not opened.",
  },
  {
    point: "The onboarding map repeats a pin marked 241.",
    match: "Android 05. The notifications screen uses that map, and a pin on it reads 241. Language and location use the same map.",
  },
  {
    point: "Search feels odd.",
    match: "Android 16 to 22. A search for pizza kept the word in the field. Results were about 13,000 km away. The iPhone Search tab was not opened. Remembering an earlier search was not tried.",
  },
  {
    point: "The map is clunky.",
    match: "Android 15 is a Google map and reads 13045.3 km. Android 20 and 21 are the pizza search, with a pin for Freedom Pizza. iPhone 10 asks to confirm a pin. Clustering was not tested. The map provider on the iPhone was not recorded.",
  },
  {
    point: "Country jumps between pages.",
    match: "It is a chip on home, then a sheet. Android 23 and iPhone 05. On Android the list did not move when it was swiped.",
  },
  {
    point: "Membership is hard to trust. It is not clear.",
    match: "The same pitch, 650 a year and save over 11,050, is on Android 07, iPhone 01, iPhone 11 and the checkout. iPhone 13 leaves the app for the public website. Nothing was paid.",
  },
  {
    point: "Loading is poor, and some lists are empty.",
    match: "iPhone 08. The delivery list had not finished loading. Android 15. The merchant has no reviews. Offer cards on home and on ThyBlends were filled, so this is not every offer.",
  },
  {
    point: "Sheets should close the same way.",
    match: "Android 14 has a Close control on the offer sheet. iPhone 05 and iPhone 09 are sheets too. Tapping the background to dismiss one was not tried.",
  },
  {
    point: "The assistant can be better.",
    match: "Android 29 and 30. It says it is an AI assistant. The reply on screen was not checked against the product.",
  },
  {
    point: "Favouriting is hidden, and it seemed buggy.",
    match: "Android 08. The place cards have a heart. A favourite was not completed, so the bug was not reproduced.",
  },
  {
    point: "Hierarchy, pills and small interactions can be tighter.",
    match: "iPhone 01. The category pills sit under a large membership hero. A broken transition was not recorded.",
  },
  {
    point: "On iOS, the useful part sits below.",
    match: "iPhone 01 is the membership hero. Moods, places and Picked for You are on iPhone 02, 03 and 04.",
  },
  {
    point: "No dark mode.",
    match: "No dark theme was on the Android or iPhone screens that were opened. Account was not opened, so a setting for it was not checked.",
  },
  {
    point: "Accessibility works, then breaks on components.",
    match: "Android 07. The home hero exposes a name in the accessibility text. Which component breaks was not recorded.",
  },
  {
    point: "VoiceOver was not tested.",
    match: "Not run on the iPhone, and not run on the Android emulator.",
  },
] as const;

export const alsoSeen = [
  "Android 31. Sign-in was refused. The account has too many devices, so a signed-in Android home was not compared with the iPhone.",
  "Android 08. One card reads TEST Merchant, 7543.2 km.",
  "Android 13. The merchant About text starts with the characters <p>.",
] as const;
