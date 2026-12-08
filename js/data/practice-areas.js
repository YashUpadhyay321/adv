/* ==========================================================================
   PRACTICE AREAS — rendered on the homepage, Practice Areas page, footer
   and the enquiry form's "Area of legal concern" select.

   Confirmed areas of practice of Mr. Piyush Lakhera. The descriptions and
   "typical matters" lists should be reviewed by the advocate.

   To add an area, copy one object and give it a unique `slug`
   (lowercase-with-hyphens). Images are paths relative to the site root.
   `icon` is one of: shield, briefcase, users, home, landmark, file-text.
   ========================================================================== */

window.PRACTICE_AREAS = [
  {
    slug: "criminal-law",
    icon: "shield",
    title: "Criminal Law",
    short: "Advice and representation at every stage of criminal proceedings, from investigation and bail to trial and appeal.",
    overview:
      "Criminal proceedings move quickly and carry serious consequences. Representation centres on safeguarding procedural rights, close scrutiny of the record and evidence, and clear communication with the client and family throughout. Mr. Lakhera holds an LL.M. in Criminal Law.",
    issues: [
      "Regular and anticipatory bail",
      "Trial representation before Magistrate and Sessions courts",
      "Quashing of FIRs and criminal proceedings",
      "Advice at the complaint, FIR and investigation stage",
      "Criminal revisions and appeals",
    ],
    advisory:
      "If you are contacted by the police or receive a notice, seek legal advice before giving a detailed statement.",
    image: "assets/images/columns-800.webp",
    placeholder: false,
  },
  {
    slug: "white-collar-crime",
    icon: "briefcase",
    title: "White Collar Crime",
    short: "Defence and advice in economic offences, fraud, cheating and financial disputes with a criminal dimension.",
    overview:
      "White-collar matters combine complex documents with serious criminal exposure. The work involves a careful review of transactions and records, an early assessment of the legal position, and a strategy that weighs both criminal and civil remedies.",
    issues: [
      "Cheating, fraud and criminal breach of trust",
      "Cheque dishonour cases under Section 138 of the Negotiable Instruments Act",
      "Forgery and document-related offences",
      "Investigations by the Economic Offences Wing",
      "Corporate and commercial fraud complaints",
    ],
    advisory:
      "Preserve all documents, emails and bank records. In financial disputes, early advice clarifies whether a civil or criminal route is appropriate.",
    image: "assets/images/pages-800.webp",
    placeholder: false,
  },
  {
    slug: "matrimonial-law",
    icon: "users",
    title: "Matrimonial Law",
    short: "Discreet, considered handling of divorce, maintenance, custody and related proceedings.",
    overview:
      "Matrimonial disputes are deeply personal and often involve both civil and criminal proceedings. The approach is discreet and considered, exploring mediation and settlement where appropriate, alongside firm representation when litigation is necessary.",
    issues: [
      "Divorce and judicial separation",
      "Maintenance and alimony",
      "Child custody and visitation",
      "Protection under the Domestic Violence Act, 2005",
      "Dowry and cruelty-related criminal cases",
    ],
    advisory:
      "Many matrimonial disputes can be resolved through court-annexed mediation. Early advice helps you understand every available route.",
    image: "assets/images/books-pen-800.webp",
    placeholder: false,
  },
  {
    slug: "property-law",
    icon: "home",
    title: "Property Law",
    short: "Resolving title, possession, partition and tenancy disputes, and advising on property transactions.",
    overview:
      "Property matters often involve long histories and many documents. Work begins with a careful review of title and records before advising on the most appropriate route, whether negotiation, a civil suit or interim relief to protect possession.",
    issues: [
      "Title and possession disputes",
      "Partition of family and ancestral property",
      "Injunctions to protect property",
      "Landlord and tenant matters, including eviction",
      "Title verification before purchase",
    ],
    advisory:
      "Before buying property, verify the chain of title and check for encumbrances. Keep original documents and payment records safe.",
    image: "assets/images/architecture-glass-800.webp",
    placeholder: false,
  },
  {
    slug: "writ-law",
    icon: "landmark",
    title: "Writ Law",
    short: "Protecting fundamental rights and challenging unlawful state action through writ jurisdiction.",
    overview:
      "Where a public authority acts unlawfully, arbitrarily or beyond its powers, writ remedies may be available before the High Court or the Supreme Court. Each matter is assessed for maintainability, urgency and the appropriate forum. Mr. Lakhera also holds a Diploma in International Human Rights, Humanitarian Law and Refugee Law.",
    issues: [
      "Writ petitions under Articles 226 and 32 of the Constitution",
      "Enforcement of fundamental rights",
      "Challenges to administrative decisions and inaction",
      "Service matters involving public employers",
      "Human rights matters",
    ],
    advisory:
      "Delay can affect the availability of discretionary writ remedies. Act promptly once an adverse decision is received.",
    image: "assets/images/library-busts-800.webp",
    placeholder: false,
  },
  {
    slug: "commercial-law",
    icon: "file-text",
    title: "Commercial Law",
    short: "Advice and litigation for businesses on contracts, recovery and commercial disputes.",
    overview:
      "Commercial disputes turn on the precise terms agreed and the conduct of the parties. Advice focuses on the strength of the position, the dispute resolution clause and the most efficient route, from a legal notice to a commercial suit or arbitration.",
    issues: [
      "Drafting and review of commercial agreements",
      "Money recovery and summary suits",
      "Disputes before the Commercial Courts",
      "Arbitration proceedings",
      "Partnership and business disputes",
    ],
    advisory:
      "Under the Commercial Courts Act, most commercial suits first require pre-institution mediation. Check your contract's dispute resolution clause before acting.",
    image: "assets/images/desk-writing-800.webp",
    placeholder: false,
  },
];
