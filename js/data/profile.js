/* ==========================================================================
   PROFESSIONAL PROFILE — timeline, education, enrolment, memberships,
   publications and selected matters for Mr. Piyush Lakhera.

   Years are not yet known and remain as [Year] placeholders. Remove an
   entry's year field text or update it once confirmed. Empty arrays hide
   the corresponding block automatically.
   ========================================================================== */

window.PROFILE = {
  /* Professional journey */
  timeline: [
    {
      year: "[Year]",
      title: "B.A. (Hons.) History",
      text: "Sri Guru Tegh Bahadur Khalsa College, University of Delhi.",
    },
    {
      year: "[Year]",
      title: "LL.B.",
      text: "Campus Law Centre, Faculty of Law, University of Delhi.",
    },
    {
      year: "[Year]",
      title: "Enrolment as an Advocate",
      text: "Enrolled with the Bar Council of Delhi.",
    },
    {
      year: "[Year]",
      title: "LL.M. in Criminal Law",
      text: "University School of Law and Legal Studies, Guru Gobind Singh Indraprastha University (GGSIPU).",
    },
    {
      year: "[Year]",
      title: "Diploma in International Human Rights, Humanitarian Law and Refugee Law",
      text: "Specialised study of international human rights and humanitarian law.",
    },
    {
      year: "[Year] – Present",
      title: "The Chamber of Mr. Piyush Lakhera",
      text: "Founded an independent law practice as Advocate and Legal Consultant, with chambers at the Dwarka Court Complex, New Delhi.",
    },
  ],

  /* Rendered as credential cards. title = the large abbreviation, degree =
     the full name, focus = specialisation (optional), level = small label.
     featured: true shows the card in the dark, highlighted style. */
  education: [
    {
      title: "LL.M.",
      degree: "Master of Laws",
      focus: "Criminal Law",
      level: "Postgraduate",
      institution: "University School of Law and Legal Studies",
      university: "Guru Gobind Singh Indraprastha University",
      year: "[Year]",
      featured: true,
    },
    {
      title: "LL.B.",
      degree: "Bachelor of Laws",
      level: "Graduate",
      institution: "Campus Law Centre, Faculty of Law",
      university: "University of Delhi",
      year: "[Year]",
    },
    {
      title: "Diploma",
      degree: "International Human Rights, Humanitarian Law and Refugee Law",
      level: "Specialised study",
      institution: "[Institution]",
      year: "[Year]",
    },
    {
      title: "B.A. (Hons.)",
      degree: "Bachelor of Arts (Honours)",
      focus: "History",
      level: "Undergraduate",
      institution: "Sri Guru Tegh Bahadur Khalsa College",
      university: "University of Delhi",
      year: "[Year]",
    },
  ],

  /* Shown as a definition list on the Experience page */
  enrolment: [
    { label: "Enrolled with", value: "Bar Council of Delhi" },
    { label: "Year of enrolment", value: "[Year]" },
    { label: "Enrolment number", value: "[Enrolment number]" },
    { label: "Chambers", value: "Chamber No. 628, Lawyers’ Chamber Block, Dwarka Court Complex, New Delhi" },
    { label: "Office", value: "17, Central Lane, Babar Road, New Delhi – 110001" },
    { label: "Practice", value: "The Chamber of Mr. Piyush Lakhera — Advocate & Legal Consultant" },
  ],

  /* Quick facts used on the homepage introduction and About page */
  facts: [
    { label: "Education", value: "LL.M. (Criminal Law), GGSIPU · LL.B., Campus Law Centre, University of Delhi" },
    { label: "Enrolment", value: "Bar Council of Delhi" },
    { label: "Chambers", value: "Dwarka Court Complex, New Delhi" },
  ],

  /* At-a-glance figures — leave value as "—" until verified */
  figures: [
    { value: "6", label: "Areas of practice", note: "" },
    { value: "—", label: "Years in practice", note: "[To be confirmed]" },
    { value: "LL.M.", label: "Criminal Law", note: "GGSIPU" },
  ],

  /* Rendered as cards, like education. title = organisation, degree = a
     short description, focus = role held, year = year joined (shown as
     "Since …"). A single entry spans the full width. */
  memberships: [
    {
      title: "Bar Council of Delhi",
      degree: "The statutory body that enrols and regulates advocates in Delhi.",
      focus: "Enrolled Advocate",
      level: "Statutory body",
      institution: "Constituted under the Advocates Act, 1961",
      university: "New Delhi",
      year: "[Year]",
      featured: true,
    },
  ],

  publications: [],

  /* Selected matters — disabled in config.js (showSelectedMatters: false).
     Never include client names, case numbers or confidential details. */
  matters: [],
};
