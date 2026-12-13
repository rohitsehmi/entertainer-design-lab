import type { EvidenceRecord } from "@/contracts/evidence";

/**
 * Observations from the public UAE homepage.
 * Not the app, and not an internal design system.
 */
export const observedWebsitePaints = [
  {
    id: "canvas",
    name: "Page background",
    value: "#FFFFFF",
    note: "The page background is white. The footer is #FAFAFA.",
  },
  {
    id: "ink",
    name: "Heading and body",
    value: "#282828",
    note: "rgb(40, 40, 40), measured on the main heading, navigation and membership copy.",
  },
  {
    id: "secondary",
    name: "Country label",
    value: "#737373",
    note: "rgb(115, 115, 115) on the country label. Category sentences stayed #282828.",
  },
  {
    id: "action",
    name: "Buy Now fill",
    value: "#0866FF",
    note: "rgb(8, 102, 255), with a white label.",
  },
  {
    id: "line",
    name: "Outline border",
    value: "#C7C7C7",
    note: "A 1px border on a transparent control. The label is #282828.",
  },
  {
    id: "accent",
    name: "Wordmark smiley",
    value: "#FFA400",
    note: "Sampled from the logo file. It was not a CSS fill on the page.",
  },
] as const;

const source = "https://www.theentertainerme.com/";
const sourceDate = "2026-12-09";

export const evidenceRegister: EvidenceRecord[] = [
  {
    id: "web-logo",
    title: "Wordmark",
    status: "observed",
    observation:
      "The header logo is a transparent PNG, 375 by 108, with the alt text “the ENTERTAINER”. The smiley is #FFA400 and the wordmark is #0866FF, the same blue as the Buy Now button. The file is saved here. The site also publishes a 16 by 16 favicon. The mark here is marquee. Deesyn is the studio.",
    source,
    sourceDate,
    confidence: "high",
    limit: "Their mark, copied from the public homepage for reference. It is not redrawn, and it is not a licence to use it outside this site.",
  },
  {
    id: "web-app-picture",
    title: "Picture of the app",
    status: "observed",
    observation:
      "The homepage publishes a phone picture of the app. It shows a UAE control, category tiles including All Offers, Dining and Activities, and featured offer cards with a photo, a name, a distance and a place. The file is saved here.",
    source,
    sourceDate,
    confidence: "high",
    limit: "A marketing picture on the website, with a status bar at 9:41. Not a screen captured from a phone, and not proof of how the app behaves.",
  },
  {
    id: "web-homepage",
    title: "UAE homepage",
    status: "observed",
    observation:
      "The page title is “The ENTERTAINER UAE - Buy One Get One Free Dubai & Abu Dhabi”. The main heading is “Live more of the city you love”. The visible actions are View memberships, Get the app, Buy Now and Buy as Gift.",
    source,
    sourceDate,
    confidence: "high",
    limit: "One visit to the UAE homepage in a desktop browser. Not the iOS or Android app.",
  },
  {
    id: "web-countries",
    title: "Countries on the selector",
    status: "observed",
    observation:
      "The country control lists United Arab Emirates, Saudi Arabia, Qatar, Bahrain, Oman, Kuwait and Singapore. This visit stayed on UAE.",
    source,
    sourceDate,
    confidence: "high",
    limit: "A selector on that page. It does not say that every country has the same offers.",
  },
  {
    id: "web-steps",
    title: "Three steps on the homepage",
    status: "observed",
    observation:
      "The page lists three steps. Download the app from the App Store or Google Play. Choose a membership. Then make plans and start exploring.",
    source,
    sourceDate,
    confidence: "high",
    limit: "A marketing sequence. No session was recorded in the app.",
  },
  {
    id: "web-memberships",
    title: "Two membership cards",
    status: "observed",
    observation:
      "Two cards are on the page. Their image alts are “UAE 2027” and “GCC 2027”. UAE 2027 links to /checkout/uae-2027 and shows 650 beside a symbol named AED. The card says members save up to 11,050. GCC 2027 links to /checkout/gcc-uae-2027 and shows 795. The card says members save up to 13,515, across UAE, Qatar, Saudi Arabia, Bahrain, Oman and Singapore. Both cards say you can add up to 3 family members, and both say “Pay for 2027. Get the rest of 2026 FREE.” Below the cards, the page offers 4 interest-free instalments, with Tabby and Tamara marks. The page’s counter data also names the currency as AED.",
    source,
    sourceDate,
    confidence: "high",
    limit: "Prices and savings lines as displayed. Nothing was bought. Another country may differ. The AED symbol was read on the 650 price. 795 is the figure on the other card.",
  },
  {
    id: "web-categories",
    title: "Four categories",
    status: "observed",
    observation: "The membership section groups what the membership covers as Dining, Activities, Wellness and Hotels.",
    source,
    sourceDate,
    confidence: "high",
    limit: "Names on the marketing page, not a full list of categories in the app.",
  },
  {
    id: "web-counters",
    title: "Homepage counters",
    status: "observed",
    observation:
      "Once the counters finished, the page showed 150 M+ saved by members, 2,000+ merchants to explore, 8,100+ offers in the UAE, and 150+ recommended categories. The data behind the counters is currency AED, savings 150 with unit M, merchants 2000 and offers 8100.",
    source,
    sourceDate,
    confidence: "high",
    limit: "A marketing counter on the UAE homepage. Before the animation the same figures read as 0. Not an audited total.",
  },
  {
    id: "web-faq",
    title: "Homepage FAQ",
    status: "observed",
    observation:
      "The FAQ says the company was founded in 2001 and describes a lifestyle app. It lists year-long memberships for the UAE, Qatar, Saudi Arabia, Bahrain, Oman and Singapore, plus a GCC membership. It says memberships run from 2 January to 30 December, that most offers are buy one get one free for the items named in the offer, and that a standard membership includes three core offers per merchant plus reusable bonus offers. It points readers to the Rules of Use. The account answer says you download the app, enter an email and a name, and can look through categories before buying.",
    source,
    sourceDate,
    confidence: "high",
    limit: "The FAQ’s wording on that page. The Rules of Use were not opened. This does not show redemption inside the app.",
  },
  {
    id: "web-visual",
    title: "Paints and type on the homepage",
    status: "observed",
    observation:
      "Measured again on 10 December 2026 at a 997px viewport. The page background is white and the footer is #FAFAFA. The main heading is Inter Tight, 52px, line height 64px, weight 700, colour #282828. Section headings are Inter Tight, 44px, line height 52px, weight 700, tracking -0.5px. A membership price is Inter Tight, 28px on a 34px line, weight 700. A savings line is Inter Tight, 20px on a 26px line, weight 700. Body and controls use Noto Sans and Noto Sans Arabic. Navigation and Buy Now are 15px, weight 600, on a 20px line. Buy Now is #0866FF with a white label, 8px corners and 16px padding. View memberships is a 1px #C7C7C7 border, #282828 text, 8px corners and 16px padding. A members line is 16px on a 20px line. A category sentence is 14px on a 20px line. A small membership line is 12px on an 18px line. The country label is #737373. The wordmark smiley remains #FFA400 from the logo file. Marquee uses these paints and sizes. Hover, a dark theme and status colours were not on the page.",
    source,
    sourceDate: "2026-12-10",
    confidence: "high",
    limit: "Computed styles from one viewport on the marketing site. Not the app, and not a design system. The homepage did not show a dark theme, a hover colour, or status colours.",
  },
  {
    id: "web-wild-wadi-hero",
    title: "Wild Wadi outlet photograph",
    status: "observed",
    observation:
      "The public outlet page for Wild Wadi shows a hero photograph, 1125 by 1065. The file is saved here and used as the fill of Marquee Image in the Figma file. The page title includes the outlet name and the line Buy One Get One Free. The card examples were not rewritten to this merchant.",
    source: "https://www.theentertainerme.com/outlets/wild-wadi/detail?m=1286",
    sourceDate: "2026-12-09",
    confidence: "high",
    limit:
      "One public outlet page. The photograph is theirs. It is not an app screenshot, and it is not a licence to use it outside this site. The offers on that page were not checked out.",
  },
  {
    id: "web-source-notes",
    title: "Notes left in the page source",
    status: "observed",
    observation:
      "Comments in the public HTML say the offer cards use logical offsets so the stack mirrors in Arabic, that prices are kept left to right, and that a looping row is forced left to right so a translate animation does not leave the screen. They also describe each testimonial dot as a 44 by 44 tap target.",
    source,
    sourceDate,
    confidence: "medium",
    limit: "Comments in the source. The Arabic version of the site was not opened, so the mirroring was not seen.",
  },
];
