// lib/data.ts
// SINGLE SOURCE OF TRUTH — every fact here is taken directly from the
// finalized resume / executive portfolio. Nothing in this file is invented.
// Edit this file to update content anywhere on the site.

export const profile = {
  name: "Shefali Priya",
  roles: ["Procurement", "Category Management", "Business Operations"],
  location: "Noida / Delhi NCR",
  email: "shefalipriya1222@gmail.com",
  phone: "8340580157",
  linkedin: "https://www.linkedin.com/in/shefali-priya-procurement",
  linkedinLabel: "linkedin.com/in/shefali-priya-procurement",
  education: {
    degree: "PGDM (Marketing & Operations)",
    school: "NIET Business School",
    cohort: "Class of 2026",
  },
  oneLiner:
    "PGDM candidate turning procurement research and business operations experience into decision-ready insight.",
};

export const about = {
  paragraphs: [
    "PGDM (Marketing & Operations) candidate with internship experience in Business Operations, Procurement, and Category Management across Outlook Group and Instant Procurement Services Pvt. Ltd. (ProcMart).",
    "Delivered strategic sourcing support, supplier quotation analysis, and business data research across 3,626 companies, alongside catalogue development and leadership presentations. Certified in Data-Driven Decision-Making using Power BI — with a strong foundation in procurement analytics, category research, business operations, stakeholder communication, and data-driven decision-making.",
  ],
};

export const highlights = [
  { value: 3626, suffix: "", label: "Business Records Researched & Validated" },
  { value: 20, suffix: "+", label: "Category Presentations Delivered" },
  { value: 2, suffix: "", label: "Corporate Internships Completed" },
  { value: null, suffix: "", label: "Power BI Certified", isBadge: true },
];

export const timeline = [
  {
    org: "Outlook Group",
    role: "Operations Intern",
    programme: "Outlook Group Summer Internship Programme",
    date: "16 Jun 2025 – 16 Aug 2025",
    summary:
      "Business Operations — MIS reporting, cross-functional coordination, documentation.",
  },
  {
    org: "ProcMart",
    role: "Intern – Phygital Business (Direct Operations)",
    programme: "Instant Procurement Services Pvt. Ltd.",
    date: "16 Mar 2026 – 30 Jun 2026",
    summary:
      "Industrial Procurement — category research, supplier quotation analysis, catalogue development.",
  },
  {
    org: "NIET Business School",
    role: "PGDM – Marketing & Operations",
    programme: "Postgraduate Diploma in Management",
    date: "Class of 2026",
    summary:
      "Applying category research and procurement analytics learned across both internships.",
  },
  {
    org: "Next Chapter",
    role: "Target Roles",
    programme: "Procurement Analyst · Category Executive · Business Operations Analyst",
    date: "Goal",
    summary:
      "Seeking a full-time role that builds on procurement research, category management, and business operations experience.",
  },
];

export const experience = [
  {
    company: "Instant Procurement Services Pvt. Ltd. (ProcMart)",
    role: "Intern – Phygital Business (Direct Operations)",
    meta: "Reporting to Category Head · 16 Mar 2026 – 30 Jun 2026",
    groups: [
      {
        title: "Research & Classification",
        points: [
          "Researched and validated business classification records for 3,626 companies across OEM, Manufacturer, Trader, Distributor, Vendor, and Service Provider categories.",
          "Improved accuracy of the category database used for sourcing decisions.",
        ],
      },
      {
        title: "Sourcing & Catalogue Development",
        points: [
          "Analyzed supplier quotations across mechanical and chemical categories to support sourcing recommendations.",
          "Designed and finalized the Chemical Product Catalogue in collaboration with the category team; contributed to the Mechanical Product Catalogue.",
        ],
      },
      {
        title: "Reporting & Presentation",
        points: [
          "Presented 20+ category research updates to the Category Head, converting supplier and market data into decision-ready insights.",
          "Prepared research and presentation material supporting AOP'27 business planning; supported dashboard reporting accuracy in CRM and the ProcMart portal.",
        ],
      },
    ],
  },
  {
    company: "Outlook Publishing India Pvt. Ltd.",
    role: "Operations Intern",
    meta: "Outlook Group Summer Internship Programme · 16 Jun 2025 – 16 Aug 2025",
    groups: [
      {
        title: "MIS & Operational Reporting",
        points: ["Prepared operational and MIS reports in Microsoft Excel to track business performance."],
      },
      {
        title: "Cross-Functional Coordination",
        points: ["Coordinated cross-functional and administrative activities to support process monitoring."],
      },
      {
        title: "Data Management & Documentation",
        points: ["Supported operational data management and documentation for business reporting."],
      },
    ],
  },
];

export const workflow = [
  { step: "01", title: "Research", desc: "Gather raw business and vendor data across target categories." },
  { step: "02", title: "Validate", desc: "Cross-check records for accuracy and completeness." },
  { step: "03", title: "Classify", desc: "Segment by type — OEM, Manufacturer, Trader, Distributor, Vendor, Service Provider." },
  { step: "04", title: "Document", desc: "Structure findings into category catalogues for internal reference." },
  { step: "05", title: "Present", desc: "Convert findings into decision-ready updates for category leadership." },
];

export const skillGroups = [
  { title: "Analytics", icon: "BarChart3", skills: ["Microsoft Excel", "Power BI", "Google Sheets"] },
  { title: "Business Systems", icon: "Database", skills: ["CRM", "ProcMart Internal Portal & Dashboard"] },
  { title: "Documentation", icon: "FileText", skills: ["Microsoft PowerPoint", "Microsoft Outlook"] },
  { title: "Operations", icon: "Workflow", skills: ["MIS Reporting", "Process Monitoring", "Cross-Functional Coordination"] },
  { title: "Soft Skills", icon: "Users", skills: ["Stakeholder Communication", "Category Presentation", "Business Research", "Data Validation"] },
];

export const certifications = [
  {
    title: "Data-Driven Decision-Making using Power BI",
    issuer: "MSME Technology Development Centre (PPDC)",
    date: "2025",
  },
  {
    title: "Generative AI Mastermind",
    issuer: "Outskill",
    date: "2026",
  },
  {
    title: "AI Tools & ChatGPT Workshop",
    issuer: "be10x",
    date: "2026",
  },
  {
    title: "ProcMart Internship",
    issuer: "Instant Procurement Services Pvt. Ltd.",
    date: "Completion Certificate",
  },
  {
    title: "Outlook Group Summer Internship Programme",
    issuer: "Outlook Publishing India Pvt. Ltd.",
    date: "Completion Certificate",
  },
];

export const projects = [
  {
    title: "Business Classification & Category Database",
    challenge: "A large, unclassified set of business records needed accurate segmentation to support sourcing.",
    approach: "Researched and validated 3,626 companies, classifying each into OEM, Manufacturer, Trader, Distributor, Vendor, or Service Provider.",
    tools: ["Microsoft Excel", "CRM", "ProcMart Internal Portal"],
    outcome: "Improved accuracy of the category database used by the team for sourcing decisions.",
  },
  {
    title: "Procurement Research Methodology",
    challenge: "Category research needed a repeatable, reliable process from raw data to a leadership-ready update.",
    approach: "Applied a five-step workflow — research, validate, classify, document, present — across mechanical and chemical categories.",
    tools: ["Excel", "Power BI", "PowerPoint"],
    outcome: "Delivered 20+ category research presentations directly to the Category Head.",
  },
  {
    title: "Supplier Quotation Analysis",
    challenge: "Sourcing decisions across mechanical and chemical categories needed comparative supplier data.",
    approach: "Analyzed supplier quotations and prepared comparative summaries for the category team.",
    tools: ["Microsoft Excel", "Google Sheets"],
    outcome: "Supported strategic sourcing recommendations to the Category Head.",
  },
  {
    title: "Chemical Product Catalogue",
    challenge: "The chemical category lacked a structured internal reference catalogue.",
    approach: "Designed and finalized the Chemical Product Catalogue in collaboration with the category team; contributed to the Mechanical Product Catalogue.",
    tools: ["Microsoft Excel", "Microsoft PowerPoint"],
    outcome: "Created a standing internal reference document for the category team.",
  },
  {
    title: "CRM & Portal Data Validation",
    challenge: "Dashboard reporting was only as reliable as the underlying CRM and portal data.",
    approach: "Cleaned and verified business records within the CRM and the internal ProcMart portal.",
    tools: ["CRM", "ProcMart Internal Portal & Dashboard"],
    outcome: "Strengthened the accuracy of dashboard reporting used by the category team.",
  },
  {
    title: "AOP'27 Business Planning Support",
    challenge: "Annual operating plan discussions needed grounded category research inputs.",
    approach: "Prepared category research and presentation material supporting AOP'27 business planning.",
    tools: ["Excel", "PowerPoint"],
    outcome: "Contributed research inputs used in AOP'27 business planning discussions.",
  },
];

export const whyHireMe = [
  { title: "Analytical Thinking", desc: "Researched and validated 3,626 business records across six vendor classifications." },
  { title: "Procurement Fundamentals", desc: "Hands-on exposure to sourcing, supplier quotation analysis, and category management at ProcMart." },
  { title: "Business Operations Range", desc: "MIS reporting and cross-functional coordination experience from Outlook Group." },
  { title: "Communication", desc: "Delivered 20+ research presentations directly to a Category Head." },
  { title: "Ownership", desc: "Owned the Chemical Product Catalogue from research through to finalization." },
  { title: "Fast Learner", desc: "Built working proficiency across Excel, Power BI, and CRM systems while completing two internships and a PGDM in parallel." },
];

export const resumeFile = "/Shefali_Priya_Resume.pdf"; // drop your resume PDF into /public with this exact name
