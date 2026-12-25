/*
  ============================================================
  EDIT YOUR PORTFOLIO HERE. This is the only file you need to change.
  ============================================================
  Rules (a mistake here breaks the page):
   - Keep every "quote" and every comma exactly as they are.
   - Only change the text between the quotes.
   - To add a line to a list, copy a whole line (from the opening quote to the comma) and paste it below.
   - To make a word bold, put ** around it, like **this**.
   - Do not use a double quote (") inside text. Use a single quote (') instead.
*/
window.SITE = {

  // Browser tab title and search description
  pageTitle: "Vivek Reddy Lingaladinne | Data Analyst",
  description: "Vivek Reddy Lingaladinne, Data Analyst at BIVA, Hyderabad. SQL, Trino, Python, Power BI, ETL, dashboards and analytics agents for retail and procurement data.",

  name: "Vivek Reddy Lingaladinne",
  shortBrand: "vivek.analytics",          // top-left brand text
  roleLine: "data analyst · hyderabad",   // small line under your name in the profile card
  openToRoles: true,                      // true shows the green "open to roles" badge, false hides it
  photo: "profile.jpg",                   // your photo file in this repository
  initials: "VR",                         // shown if the photo is missing

  // ---------------- Top section ----------------
  hero: {
    eyebrow: "Data Analyst · Hyderabad",
    headline: "Retail data, turned into **decisions.**",   // the **word** is shown in amber
    intro: "**Vivek Reddy Lingaladinne.** I work out the business scenario first, ask the developers about new requirements and platform changes, write the SQL, and turn the results into clear reports, dashboards, and agents. Retail, warehouse, and procurement data are my daily work.",
    primaryButton: { label: "View experience →", href: "#experience" },
    secondaryButton: { label: "Get in touch", href: "#contact" },
    resumeButton: { label: "Resume (PDF)", href: "Vivek-Reddy-Resume.pdf" },   // set href to "" to hide
    statsTitle: "career_overview",
    statsRight: "BIVA · Dec 2025 to present",
    stats: [
      { value: "5 KPIs", label: "tracked daily by management: Net Sales, Stock Movement, Fill Rate, Lead Time, Inventory Variance" },
      { value: "3", label: "D2C sources unified: Browntape, Zwing, ERP" },
      { value: "2 / wk", label: "client calls, plus on-site visits" },
      { value: "8.27", label: "CGPA, B.Tech in Electronics and Communication" }
    ]
  },

  // The scrolling strip of skills
  ticker: [
    "SQL", "Trino", "Python", "Power BI · DAX", "ETL Pipelines", "Dimensional Modeling",
    "Excel (Advanced)", "HTML Dashboards", "Data Visualization", "Analytics Agents",
    "Data Validation", "Ginesys ERP", "Machine Learning"
  ],

  // ---------------- 01 Profile ----------------
  profile: {
    title: "Analyst profile",
    comment: "// who is behind the queries",
    whoTitle: "I understand the scenario first, then build what the client needs.",
    who: [
      "**Retail, warehouse, and procurement data** from Ginesys ERP are my daily work. I visit the client office, run live demos, and write down requirements. When something new is needed, I take it to the developers and ask about requirements and platform changes, so what I build fits the platform.",
      "SQL is only part of it. I design the visuals for reports, dashboards, and agents, so business users can read them and act. I also lead a team of freshers: I assign the work and quality-check it before it ships. My background is Electronics and Communication Engineering, with a published IEEE paper on deep learning."
    ],
    education: {
      big: "8.27",
      caption: "CGPA · B.Tech, ECE · SRMIST, Chennai",
      text: "Aug 2020 to Jun 2024. Before that, Intermediate at Narayana Junior College, Nellore: 97.3%."
    },
    howIWork: {
      steps: ["Gather", "Define", "Build", "Demo", "Fix"],
      text: "Requirements first, then definitions, then the build. I check new needs and platform changes with the developers, every demo ends with feedback, and every reported issue ends with a root-cause fix."
    },
    certifications: [
      "Introduction to SQL, Coursera",
      "Data Analytics Professional Certificate, AccioJob",
      "Data Science Workshop, Jobaaj"
    ],
    publications: [
      "IEEE conference paper: Deep Learning for Medical Image Classification (2024)"
    ]
  },

  // ---------------- 02 Experience ----------------
  // To add a new job, copy everything from { to the matching }, and paste it above or below.
  experience: {
    title: "Experience",
    comment: "// where the work happens",
    jobs: [
      {
        role: "Data Analyst",
        when: "Dec 2025 to present",
        company: "BIVA · Hyderabad, India",
        points: [
          "Analyze enterprise-scale retail, warehouse, and procurement data from Ginesys ERP to identify sales trends, inventory anomalies, and vendor-efficiency risks for leadership.",
          "Write and optimize SQL and Trino queries that power dashboards tracking Net Sales, Stock Movement, Fill Rate, Lead Time, and Inventory Variance, used daily by management.",
          "Design and build a D2C performance analytics framework that integrates Browntape, Zwing, and ERP data through connectors, using dimensional models and ETL pipelines to unify omnichannel data.",
          "Build automated Python data-validation pipelines to improve data accuracy and reduce manual reconciliation effort.",
          "Build and iterate analytics agents on the Biva platform using Python and SQL views, delivering stock, vendor, and sales insights to business users.",
          "Design clear visualizations for reports, dashboards, and agents, and develop interactive HTML dashboards that business users can read and act on; architect metric groups for self-serve BI and forecasting.",
          "Understand business scenarios end to end, and raise new requirements and platform changes with the development team so reports, dashboards, and agents match what the client needs.",
          "Visit the RSB Retail India Limited head office, warehouse, and off-site locations to meet business users in person, gather requirements, and map their operational needs to dashboards and KPIs.",
          "Deliver live demos of dashboards and agents to client stakeholders, capturing feedback for the next iteration, and act as a key point of contact on twice-weekly client calls.",
          "Troubleshoot client-reported data and dashboard issues, perform root-cause analysis in SQL, and deliver fixes that restore report accuracy and client trust.",
          "Reconcile data discrepancies between reports and source systems and communicate findings and resolutions clearly to business teams.",
          "Lead a team of freshers: assign tasks, set priorities and deadlines, perform quality checks on their SQL, dashboards, and data outputs before delivery, and give feedback to improve their work."
        ]
      }
    ]
  },

  // ---------------- 03 Projects ----------------
  projects: {
    title: "Projects",
    comment: "// built on my own time",
    items: [
      { date: "JAN 2025", name: "Movie Rental Analysis",
        text: "Built an end-to-end analytics solution on a DVD rental store database, delivering interactive Power BI dashboards to support data-driven decisions and strategic planning.",
        tags: ["SQL", "MySQL", "Excel", "Power BI"] },
      { date: "OCT 2024", name: "Walmart Dataset Dashboard",
        text: "Created a dynamic Excel dashboard to identify top-performing products and categories, analyze sales and revenue trends, and surface factors behind customer retention.",
        tags: ["Excel", "EDA", "Pivot tables"] },
      { date: "JUN 2024", name: "Breast Cancer Classification",
        text: "Developed a Convolutional Neural Network to classify tissue samples into four classes (Benign, In Situ, Invasive, Normal); findings published as an IEEE conference paper.",
        tags: ["Python", "CNN", "Capsule Network", "MATLAB"] },
      { date: "MAR 2024", name: "Zomato Data Analysis",
        text: "Cleaned and analyzed restaurant data to uncover trends in restaurant types, popularity, and online versus offline order patterns.",
        tags: ["Python", "NumPy", "Pandas"] }
    ]
  },

  // ---------------- 04 Skills ----------------
  skills: {
    title: "Skills",
    comment: "// the toolkit",
    groups: [
      { name: "Languages and query tools", items: "SQL (Trino, MySQL, Oracle), Python (Pandas, NumPy)" },
      { name: "BI and visualization", items: "Power BI (DAX, Data Modelling, Interactive Dashboards), Microsoft Excel (Advanced, Pivot Tables), Matplotlib, HTML Dashboards, Report and Dashboard Design" },
      { name: "Analytics agents, ML and AI", items: "Analytics Agent Development (Python), Machine Learning, Deep Learning, Exploratory Data Analysis" },
      { name: "Data engineering", items: "ETL Pipeline Design, Dimensional Modeling, Data Validation Automation" },
      { name: "ERP and platforms", items: "Ginesys ERP, Biva Analytics Platform, Trino, Git, GitHub" },
      { name: "Client engagement", items: "Requirements Gathering, Client Meetings and Live Demos, On-site and Off-site Client Visits (Head Office, Warehouse)" },
      { name: "Delivery and leadership", items: "Business Scenario Analysis, Root-Cause Analysis, Issue Resolution, KPI Frameworks, Stakeholder Management, Team Leadership and Quality Checks" }
    ]
  },

  // ---------------- 05 Contact ----------------
  contact: {
    title: "Contact",
    comment: "// say hello",
    headline: "Let's talk about **your data.**",
    text: "Open to data analyst roles. Email is the quickest way to reach me.",
    // copy: true adds a Copy button. href makes it a link.
    items: [
      { label: "Email", text: "vivekreddylingaladinne@gmail.com", href: "mailto:vivekreddylingaladinne@gmail.com", copy: true },
      { label: "Phone", text: "+91-9342644379", copy: true },
      { label: "LinkedIn", text: "linkedin.com/in/vivek-reddy-lingaladinne-816047275", href: "https://www.linkedin.com/in/vivek-reddy-lingaladinne-816047275" },
      { label: "GitHub", text: "github.com/vivek-reddy-lingaladinne", href: "https://github.com/vivek-reddy-lingaladinne" },
      { label: "Location", text: "Nellore, Andhra Pradesh, India" }
    ]
  },

  footer: "© Vivek Reddy Lingaladinne · data analyst · hyderabad"
};
