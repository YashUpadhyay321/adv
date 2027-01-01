/* ==========================================================================
   SITE CONFIGURATION — edit this file to personalise the website.

   Everything client-specific lives here. Values wrapped in [square brackets]
   are placeholders and must be replaced with verified information before
   the site is published. Leave a value as an empty string ("") to hide it.

   NOTE: The HTML files also contain the name "Piyush Lakhera" as fallback
   text, so the site reads correctly for search engines and when JavaScript
   is disabled. If the name is ever changed here, also run a project-wide
   find-and-replace (see README.md, "Personalising the site").
   ========================================================================== */

window.SITE_CONFIG = {
  /* ---- Identity ---------------------------------------------------------- */
  advocate: {
    name: "Piyush Lakhera",
    initials: "PL",
    /* Practice name shown with the logo */
    practiceName: "The Office of Piyush Lakhera",
    /* Path to the logo image (e.g. "assets/images/logo.png"). While empty,
       the "PL" monogram is used in the header and disclaimer. */
    logo: "assets/images/logo-mark-240.webp",
    designation: "Advocate & Legal Consultant",
    /* Shown in the hero and contact pages */
    location: "New Delhi, India",
    /* Short statement used in the footer */
    statement:
      "The Office of Mr. Piyush Lakhera is an independent law practice based in New Delhi, advising and representing clients in criminal, white-collar, matrimonial, property, writ and commercial matters.",
  },

  /* ---- Contact ------------------------------------------------------------ */
  contact: {
    email: "office.piyushlakhera@gmail.com",
    phone: "+91 93547 76474",
    /* The office is the only address shown on the site — one line per array item */
    address: ["17, Central Lane, Babar Road", "New Delhi 110001"],
    /* Office address — one line per array item */
    officeAddress: ["17, Central Lane, Babar Road", "New Delhi 110001"],
    hours: ["Monday – Saturday: 10:00 – 18:00", "Consultations by appointment"],
    /* Google Maps embed URL (the src="" value of the embed iframe).
       The map stays hidden when this is empty. */
    mapEmbedUrl: "https://www.google.com/maps?q=17+Central+Lane,+Babar+Road,+New+Delhi+110001&output=embed",
  },

  /* ---- Social / professional profiles (leave "" to hide) ------------------ */
  social: {
    linkedin: "",
    twitter: "",
  },

  /* ---- Enquiry form --------------------------------------------------------
     provider:
       "none"       – validation runs, but nothing is sent. Visitors are told
                      honestly that the form is not yet connected.
       "netlify"    – Netlify Forms (works automatically when hosted on Netlify).
       "formsubmit" – FormSubmit.co. Set `formsubmitEmail` (or the random
                      alias FormSubmit issues after you confirm your address).
     ------------------------------------------------------------------------ */
  form: {
    provider: "none",
    formsubmitEmail: "",
    /* Submissions faster than this (ms after page load) are treated as bots */
    minFillTimeMs: 3000,
  },

  /* ---- Feature switches --------------------------------------------------- */
  features: {
    /* Bar Council of India disclaimer, shown when the site is opened (each
       new browser session) and on every page reload.
       Rule 36 of the BCI Rules restricts advocates from advertising or
       soliciting work; this notice is standard practice for Indian
       advocates' websites. */
    barCouncilDisclaimer: true,
    /* "Selected Professional Matters" section. Off: there are no verified
       matters to show, and BCI rules restrict publicising case work. */
    showSelectedMatters: false,
    /* Small dashed "Placeholder" tags across the site. Turn off once all
       content has been replaced and verified. */
    showPlaceholderNotes: true,
  },

  /* ---- SEO ----------------------------------------------------------------
     Structured data is only emitted when enabled AND only from the fields
     below. Enable it once the live domain is set in siteUrl. Never add
     ratings, reviews or credentials that cannot be substantiated. */
  seo: {
    siteUrl: "https://www.example.com",
    structuredData: {
      enabled: false,
      jobTitle: "Advocate",
      areaServed: "Delhi, India",
    },
  },
};
