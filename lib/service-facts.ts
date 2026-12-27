// Short, quotable answers for each service page ("At a glance").
// Every figure here repeats what the service's own FAQ/specs already state in
// lib/services-data.ts. Do not add prices or numbers the press has not confirmed.

export type ServiceFact = { label: string; value: string }
export type ServiceSummary = { answer: string; facts: ServiceFact[] }

export const SERVICE_FACTS: Record<string, ServiceSummary> = {
  "multicolour-offset-printing": {
    answer:
      "Raja Ganapathi Offset prints multicolour offset jobs in Bhavani, Erode. Offset becomes cost-effective from around 1,000 sheets, and most multicolour runs are ready in 3 to 6 working days.",
    facts: [
      { label: "Best quantity", value: "Around 1,000 sheets and above" },
      { label: "Usual time", value: "3–6 working days, depending on finishing" },
      { label: "Colour check", value: "Proof shown before printing" },
    ],
  },
  "wedding-invitations": {
    answer:
      "Raja Ganapathi Offset designs and prints wedding invitations in Bhavani, Erode, in Tamil, English or both. Plan for 5 to 7 days after you approve the design; die-cut cards can take a little longer.",
    facts: [
      { label: "Usual time", value: "5–7 days after design approval" },
      { label: "Languages", value: "Tamil, English or bilingual" },
      { label: "Before printing", value: "Colour proof and paper samples at the shop" },
    ],
  },
  "visiting-cards": {
    answer:
      "Raja Ganapathi Offset prints paper and PVC visiting cards in Bhavani, Erode, from a box of 100. PVC cards are plastic, waterproof and tear-proof, and feel like an ATM card.",
    facts: [
      { label: "Minimum order", value: "100 cards, paper or PVC" },
      { label: "PVC cards", value: "Waterproof and tear-proof" },
      { label: "Design", value: "In-house, in Tamil or English" },
    ],
  },
  "calendar-printing": {
    answer:
      "Raja Ganapathi Offset prints custom monthly and daily calendars in Bhavani, Erode, with your shop name and Tamil festival dates. Common wall sizes are 12×18, 15×20, 18×23 and 20×30 inches. Confirm designs by October or November for the new year.",
    facts: [
      { label: "Wall sizes", value: "12×18, 15×20, 18×23, 20×30 in, or custom" },
      { label: "Types", value: "Monthly, daily tear-off, desk and pocket" },
      { label: "When to order", value: "October–November for January" },
    ],
  },
  brochures: {
    answer:
      "Raja Ganapathi Offset designs and prints brochures, leaflets and catalogues in Bhavani, Erode. Saddle-stitch suits catalogues up to about 48 pages; thicker ones are perfect bound.",
    facts: [
      { label: "Formats", value: "Tri-fold, gate-fold, Z-fold, A4 and A5" },
      { label: "Binding", value: "Saddle-stitch to about 48 pages, then perfect binding" },
      { label: "Quantity", value: "Short runs for samples, offset for bulk" },
    ],
  },
  "book-printing": {
    answer:
      "Raja Ganapathi Offset prints and binds books, magazines and souvenirs in Bhavani, Erode, with perfect, section-sewn or hardcase binding. Short runs for single authors are accepted as well as bulk orders.",
    facts: [
      { label: "Binding", value: "Perfect, section-sewn or hardcase" },
      { label: "Inside pages", value: "Full colour or black and white" },
      { label: "Quantity", value: "Short runs and bulk" },
    ],
  },
  "bag-printing": {
    answer:
      "Raja Ganapathi Offset prints shop, wedding and event bags in Bhavani, Erode, on cotton, jute, canvas and non-woven fabric. Bags are most economical in bulk, and can carry names, dates and logos.",
    facts: [
      { label: "Materials", value: "Cotton, jute, canvas, non-woven" },
      { label: "Quantity", value: "Most economical in bulk" },
      { label: "Printed with", value: "Names, dates, motifs or your logo" },
    ],
  },
  "business-stationery": {
    answer:
      "Raja Ganapathi Offset prints letterheads, envelopes and matching business stationery in Bhavani, Erode. Artwork is kept on file, so reorders are quick and match the first batch.",
    facts: [
      { label: "Envelopes", value: "Standard, custom and window sizes" },
      { label: "Reorders", value: "Artwork kept on file" },
      { label: "Colour", value: "Matched to your logo" },
    ],
  },
  "stationery-printing": {
    answer:
      "Raja Ganapathi Offset prints bill books, receipt books and challans in Bhavani, Erode, in carbon or carbonless (NCR) sets. Sequential numbering and perforation are standard, and GST-ready formats can be set up.",
    facts: [
      { label: "Copies", value: "Carbon or carbonless (NCR)" },
      { label: "Included", value: "Sequential numbering and perforation" },
      { label: "Formats", value: "GST-ready invoices and challans" },
    ],
  },
  "sticker-labels": {
    answer:
      "Raja Ganapathi Offset prints die-cut sticker labels in Bhavani, Erode, in any size and any shape, including the outline of your logo. Vinyl and laminated labels resist water and oil, which suits ghee, oil and honey.",
    facts: [
      { label: "Shapes", value: "Round, oval, square or your own outline" },
      { label: "Materials", value: "Paper, vinyl or transparent" },
      { label: "For food packs", value: "Waterproof, oil-resistant vinyl or laminated" },
    ],
  },
  "promotional-materials": {
    answer:
      "Raja Ganapathi Offset prints flyers, notices and posters in Bhavani, Erode. Bulk flyers are typically ready in 1 to 3 days, depending on quantity.",
    facts: [
      { label: "Usual time", value: "Bulk flyers in 1–3 days" },
      { label: "Posters", value: "Large sizes on paper, for indoor display" },
      { label: "Languages", value: "Tamil, English or bilingual" },
    ],
  },
  "educational-materials": {
    answer:
      "Raja Ganapathi Offset prints school diaries, question papers and other education materials in Bhavani, Erode. Question papers are handled confidentially and academic jobs are scheduled ahead of term start.",
    facts: [
      { label: "School diaries", value: "Your branding and school calendar" },
      { label: "Question papers", value: "Handled confidentially" },
      { label: "Timing", value: "Scheduled before term begins" },
    ],
  },
  "textile-sample-books": {
    answer:
      "Raja Ganapathi Offset makes textile sample books in Bhavani, Erode, with windowed pages that hold real fabric swatches, plus shade cards and matched sets for sales teams.",
    facts: [
      { label: "Holds", value: "Actual fabric swatches" },
      { label: "Also made", value: "Shade and colour cards" },
      { label: "Quantity", value: "Matched bulk sets for sales teams" },
    ],
  },
  "bhavani-jamakkalam-brochures": {
    answer:
      "Raja Ganapathi Offset prints brochures for Bhavani jamakkalam weavers and sellers, in the town where the carpets are woven. Copy can be written in Tamil and English, and colours are tuned to match the weave.",
    facts: [
      { label: "Languages", value: "Tamil and English copy" },
      { label: "Colour", value: "Tuned to the actual weave" },
      { label: "For exporters", value: "Presentation sets for buyers and exhibitions" },
    ],
  },
}
