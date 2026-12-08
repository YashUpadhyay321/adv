/* ==========================================================================
   INSIGHTS / ARTICLES — metadata for listings, featured slots and
   "related articles". The article body lives in its own HTML file in
   /articles/ (copy articles/article-template.html to start a new one).

   Fields
     slug      – must match the file name: articles/<slug>.html
     title     – article headline
     category  – free text; used for filtering on the Insights page
     date      – "YYYY-MM-DD" once published; null shows "Unpublished draft"
     summary   – 1–2 sentence standfirst
     image     – large cover image, path relative to the site root
     thumb     – optional smaller image for listings (falls back to image)
     featured  – one article should be true (the newest is used otherwise)
     sample    – true marks the article as sample content in the UI

   The sample articles are general, non-jurisdiction-specific guidance
   written to demonstrate the layout. Replace them with the advocate's own
   writing before publication.
   ========================================================================== */

window.ARTICLES = [
  {
    slug: "preparing-for-a-legal-consultation",
    title: "Preparing for a first legal consultation",
    category: "Guidance",
    date: null,
    summary:
      "A short checklist of the documents, facts and questions that help make an initial consultation focused and productive.",
    image: "assets/images/books-pen-1600.webp",
    thumb: "assets/images/books-pen-800.webp",
    featured: true,
    sample: true,
  },
  {
    slug: "why-timing-matters-limitation",
    title: "Why timing matters: understanding limitation periods",
    category: "Civil Law",
    date: null,
    summary:
      "Most legal systems set time limits for bringing claims. Why they exist, and why early advice protects your options.",
    image: "assets/images/library-round-1200.webp",
    thumb: "assets/images/library-round-800.webp",
    featured: false,
    sample: true,
  },
  {
    slug: "record-keeping-in-contract-disputes",
    title: "Keeping good records when a contract relationship deteriorates",
    category: "Commercial",
    date: null,
    summary:
      "Correspondence, invoices and notes made at the time often decide contractual disputes. A practical approach to record keeping.",
    image: "assets/images/pages-1600.webp",
    thumb: "assets/images/pages-800.webp",
    featured: false,
    sample: true,
  },
  {
    slug: "alternatives-to-litigation",
    title: "Negotiation, mediation and arbitration: alternatives worth understanding",
    category: "Dispute Resolution",
    date: null,
    summary:
      "Not every dispute needs to reach a courtroom. An overview of the main alternative routes and when each may be suitable.",
    image: "assets/images/library-busts-1600.webp",
    thumb: "assets/images/library-busts-800.webp",
    featured: false,
    sample: true,
  },
];
