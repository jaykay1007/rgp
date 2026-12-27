// Practical guides that answer one real customer question each.
// Rendered by app/guides/[guide]/page.tsx. Figures come from the press's own
// 2027 calendar catalogue and service pages. No prices: the press has not
// published any.

export type GuideTable = { caption: string; head: string[]; rows: string[][] }
export type GuideSection = { heading: string; body?: string[]; list?: string[]; table?: GuideTable }

export type Guide = {
  slug: string
  /** The question, as a customer would ask it. Used as the H1 */
  title: string
  /** <title>, kept under ~40 characters because the brand is appended */
  metaTitle: string
  description: string
  /** Direct answer in two or three sentences, shown first */
  answer: string
  sections: GuideSection[]
  service: { label: string; href: string }
  image: { src: string; alt: string }
  published: string
  updated: string
}

const DATE = "2026-12-27"

export const guides: Guide[] = [
  {
    slug: "calendar-sizes",
    title: "Which calendar size should I print for my shop?",
    metaTitle: "Calendar Sizes and Paper Guide",
    description:
      "15×20, 16×22 and 20×29 inch calendars compared: real trimmed size, space for your advertisement, paper weight and number of sheets.",
    answer:
      "For most shops, a 15×20 inch monthly calendar is the safe choice: it trims to 36×50 cm, fits any wall and leaves a 33×10 cm strip for your shop name. Choose 20×29 inches (50×72 cm) when you want a large god picture or a bigger advertisement.",
    sections: [
      {
        heading: "Calendar sizes compared",
        body: [
          "Calendar sizes are named in inches, but the finished sheet is a little smaller after trimming. These are the actual sizes in our 2027 catalogue.",
        ],
        table: {
          caption: "Calendar sizes in the 2027 catalogue",
          head: ["Size name", "Trimmed size", "Space for your ad", "Paper", "Sheets"],
          rows: [
            ["15×20 in", "36×50 cm", "33×10 cm at the top", "110 GSM art or 75 GSM maplitho", "12 or 6"],
            ["16×22 in", "40×55 cm", "Large printed header", "100 GSM art", "12 or 6"],
            ["20×29 in, monthly", "50×72 cm", "47×14 cm at the top", "110 GSM art or 75 GSM maplitho", "12 or 6"],
            ["20×29 in, god picture", "50×72 cm", "47.6×9.6 cm at the bottom", "130 or 170 GSM art", "6 or 3"],
          ],
        },
      },
      {
        heading: "How many sheets do I need?",
        list: [
          "12 sheets: one month on each sheet, with the largest dates.",
          "6 sheets: two months on each sheet. It uses half the paper.",
          "3 sheets: only for large god-picture calendars, printed on heavy 170 GSM art paper.",
        ],
      },
      {
        heading: "Art paper or maplitho?",
        body: [
          "Art paper is coated and smooth, so photographs and god pictures look bright. Maplitho is uncoated and easy to write on, which helps if customers note milk, gas or payment dates on the calendar.",
        ],
      },
      {
        heading: "What should I send to the press?",
        list: [
          "Shop name in Tamil and English, exactly as it should appear.",
          "Address and phone numbers.",
          "Logo or photographs at the best quality you have.",
          "The design number you like, and the quantity.",
        ],
      },
      {
        heading: "When should I order?",
        body: [
          "Confirm your design in October or November. Calendar season is busiest in November and December, and calendars given before January get the best place on the wall.",
        ],
      },
    ],
    service: { label: "Calendar printing", href: "/services/calendar-printing" },
    image: {
      src: "/images/calendars/monthly-sheet-calendar-6006-four-square.jpg",
      alt: "Tamil monthly sheet calendar for January 2027, 15×20 inch size",
    },
    published: DATE,
    updated: DATE,
  },
  {
    slug: "pvc-vs-paper-visiting-cards",
    title: "PVC or paper visiting cards: which is better?",
    metaTitle: "PVC vs Paper Visiting Cards",
    description:
      "PVC cards are waterproof and last for years. Paper cards are easy to write on and suit large quantities. See which fits your work.",
    answer:
      "Choose PVC cards if people will keep and reuse your card, such as clinic patients or regular shop customers: they are waterproof and do not tear. Choose paper cards if you hand out large numbers or need to write on them. Both start from a box of 100 at our press.",
    sections: [
      {
        heading: "PVC and paper cards compared",
        table: {
          caption: "PVC and paper visiting cards",
          head: ["", "PVC card", "Paper card"],
          rows: [
            ["Feel", "Like an ATM card", "Card stock"],
            ["Water", "Waterproof", "Damaged by water unless laminated"],
            ["Tearing", "Does not tear", "Can tear or bend"],
            ["Writing on it", "Needs a permanent marker", "Any pen, if not laminated"],
            ["Good for", "Clinics, shops, membership cards", "Events, sales visits, large quantities"],
            ["Minimum order", "100 cards", "100 cards"],
          ],
        },
      },
      {
        heading: "What should be on the card?",
        list: [
          "Your name and what you do, in the language your customers read.",
          "One main phone number, larger than everything else.",
          "Address with a landmark.",
          "A QR code for your location, if customers visit you.",
        ],
      },
      {
        heading: "Tamil, English or both?",
        body: [
          "If your customers are mostly local, put Tamil on the front and English on the back. Keep the phone number on both sides so nobody has to turn the card over.",
        ],
      },
    ],
    service: { label: "Digital and PVC visiting cards", href: "/services/visiting-cards" },
    image: {
      src: "/images/samples/visiting-cards-digital-pvc-tamil.jpg",
      alt: "Tamil paper and PVC visiting card samples",
    },
    published: DATE,
    updated: DATE,
  },
  {
    slug: "offset-vs-digital-printing",
    title: "Offset or digital printing: which one do I need?",
    metaTitle: "Offset vs Digital Printing",
    description:
      "Offset printing makes sense from around 1,000 sheets. Below that, digital is usually cheaper and faster. Here is how to decide.",
    answer:
      "The quantity decides it. From around 1,000 sheets, offset printing costs less per copy and keeps colour steady through the run. For a few hundred copies or fewer, or when every copy is different, digital printing is usually cheaper and faster.",
    sections: [
      {
        heading: "Offset and digital compared",
        table: {
          caption: "Offset and digital printing",
          head: ["", "Offset", "Digital"],
          rows: [
            ["Best quantity", "Around 1,000 sheets and above", "Small quantities"],
            ["Set-up", "Needs printing plates", "Prints straight from the file"],
            ["Cost per copy", "Falls as quantity rises", "Stays about the same"],
            ["Changing each copy", "Not practical", "Easy, such as names or numbers"],
            ["Usual time with us", "3–6 working days", "Shorter for small jobs"],
          ],
        },
      },
      {
        heading: "Why does offset get cheaper in bulk?",
        body: [
          "Offset needs one plate for each of the four ink colours, and the press has to be adjusted before the first good sheet. That work costs the same for 100 copies or 10,000. Spread over a large run, it becomes very small per copy.",
        ],
      },
      {
        heading: "Which one for my job?",
        list: [
          "Offset: calendars, notices, brochures, bill books, labels in bulk, books in quantity.",
          "Digital: a box of 100 visiting cards, a few sample brochures, cards with a different name on each.",
          "Not sure: bring the design and the quantity, and we will tell you which works out better.",
        ],
      },
    ],
    service: { label: "Multicolour offset printing", href: "/services/multicolour-offset-printing" },
    image: {
      src: "/images/works/brochure-catalog-offset-press-run.jpg",
      alt: "Printed catalogue stacks beside an offset press",
    },
    published: DATE,
    updated: DATE,
  },
  {
    slug: "tamil-wedding-invitation-checklist",
    title: "What should a Tamil wedding invitation include?",
    metaTitle: "Tamil Wedding Card Checklist",
    description:
      "Everything to collect before printing a Tamil wedding invitation (திருமண அழைப்பிதழ்): names, Tamil date, muhurtham, venue, and when to order.",
    answer:
      "A Tamil wedding invitation (திருமண அழைப்பிதழ்) needs the deity line, both families' names, the couple's names, the English and Tamil dates, the muhurtham time, and the full venue address. Allow 5 to 7 days for printing after you approve the design.",
    sections: [
      {
        heading: "Checklist of details to collect",
        list: [
          "Deity line at the top, such as your family deity's name followed by துணை.",
          "Heading: திருமண அழைப்பிதழ்.",
          "Bride's and groom's names, with degrees or jobs if you want them.",
          "Parents' names, and grandparents' names if your family includes them.",
          "English date and day of the week.",
          "Tamil year, month and date, with the star (நட்சத்திரம்) and tithi.",
          "Muhurtham time, with the start and end.",
          "Mandapam name, street, town and a landmark. A QR code for the map helps.",
          "Reception date, time and place, if it is separate.",
          "Names of the hosts, uncles and aunts, in the order your family agrees.",
        ],
      },
      {
        heading: "Mistakes to check for before printing",
        list: [
          "The day of the week does not match the date.",
          "The Tamil date does not match the English date.",
          "A relative's name or initial is missing or misspelt.",
          "Morning and evening are mixed up in the muhurtham time.",
        ],
        body: ["Ask two elders, one from each family, to read the proof aloud before you approve it."],
      },
      {
        heading: "How many cards should I print?",
        body: [
          "Count homes, not guests: one card for each family. Then add some extra for late additions, because printing a few more in the first run is easier than starting a second run.",
        ],
      },
      {
        heading: "When should I order?",
        body: [
          "Printing takes 5 to 7 days after you approve the design, and die-cut cards can take longer. Families usually need several weeks to hand cards over in person, so start with the design as soon as the mandapam is booked.",
        ],
      },
      {
        heading: "Other function invitations",
        body: [
          "The same checklist works for ear-piercing (காதணி விழா) and puberty ceremony (பூப்புனித நீராட்டு விழா) invitations. Replace the couple's names with the child's name and the parents' names.",
        ],
      },
    ],
    service: { label: "Wedding invitations", href: "/services/wedding-invitations" },
    image: {
      src: "/images/samples/wedding-invitation-tamil.jpg",
      alt: "Tamil wedding invitation sample with envelope",
    },
    published: DATE,
    updated: DATE,
  },
]

export const getGuide = (slug: string) => guides.find((g) => g.slug === slug)
export const getGuideForService = (serviceSlug: string) =>
  guides.find((g) => g.service.href === `/services/${serviceSlug}`)
