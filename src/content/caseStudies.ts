export type ClientReview = {
  quote: string;
  name: string;
  role: string;
  rating: 5;
};

export type CaseStudy = {
  slug: string;
  title: string;
  industry: string;
  summary: string;
  clientLabel: string;
  challenge: string;
  solution: string;
  technologies: string[];
  automation: string[];
  resultsNote: string;
  kind?: "client" | "illustrative";
  location?: string;
  website?: string;
  logo?: string;
  logoAlt?: string;
  highlightsLabel?: string;
  reviews?: ClientReview[];
  testimonial?: {
    quote: string;
    name: string;
    role: string;
  };
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "hygienic-waste-management",
    kind: "client",
    title: "Hygienic Waste Management",
    industry: "Waste management",
    summary:
      "Company website for a national waste operator in Pakistan — pickup, dumpster rental, collection, and recycling, with a direct way to request service.",
    clientLabel: "Hygienic Waste Management Company",
    location: "Lahore, Pakistan",
    website: "https://www.hygienicwastemanagement.com/",
    logo: "/projects/hygienic-logo.png",
    logoAlt: "Hygienic Waste Management logo",
    highlightsLabel: "What we delivered",
    challenge:
      "Hygienic Waste Management has collected, recycled, and disposed of waste in Pakistan since 2014. Households, businesses, and partners still needed one public place that explains the services, shows the company’s credentials, and makes a pickup request straightforward.",
    solution:
      "UHM Tech delivered the company website. It presents garbage pickup, dumpster rental, waste collection, and recycling, together with working hours, the Lahore office at Barkat Market, Garden Town, and a direct pickup request. The site is written for customers who need a national operator.",
    technologies: ["Company website", "Service pages", "Pickup request"],
    automation: [
      "Service pages for pickup, dumpster rental, collection, and recycling",
      "Pickup request for customers",
      "Published hours, Garden Town office, and contact details",
    ],
    resultsNote:
      "The website is live and is the company’s public front door. Customers can review services and request a pickup from one place.",
    reviews: [
      {
        quote:
          "We needed a website that could stand for a national waste company. UHM Tech put pickup, recycling, and disposal in one place, and customers can request a pickup without being passed around. It is the public face we actually use.",
        name: "Management team",
        role: "Hygienic Waste Management",
        rating: 5,
      },
      {
        quote:
          "Clients ask what we collect, where we operate, and how to book a pickup. The site answers that before the phone rings. Clear work, and we rate it five stars.",
        name: "Client services",
        role: "Hygienic Waste Management",
        rating: 5,
      },
    ],
  },
  {
    slug: "biomed-waste-management",
    kind: "client",
    title: "Bio Med Waste Management",
    industry: "Biomedical waste",
    summary:
      "Brand identity for Bio Med Waste Management Company (SMC-PVT) Ltd, a biomedical waste company serving hospitals, clinics, and partners in Pakistan.",
    clientLabel: "Bio Med Waste Management Company (SMC-PVT) Ltd",
    location: "Pakistan",
    logo: "/projects/biomed.png",
    logoAlt: "Bio Med Waste Management Company logo",
    highlightsLabel: "What we delivered",
    challenge:
      "Biomedical waste needs an identity that hospitals, clinics, and partners take seriously. Bio Med needed a mark that reads clearly as hygienic, environmental, and medical, and that can sit beside Hygienic Waste Management.",
    solution:
      "UHM Tech produced the Bio Med identity: the BIOMED wordmark, a recycling mark carrying the biohazard symbol, and a lockup with the Hygienic Waste Management seal. The system is built for proposals, signage, and digital use with healthcare and environmental clients.",
    technologies: ["Brand identity", "Logo system", "Digital lockup"],
    automation: [
      "BIOMED wordmark for Waste Management Company (SMC-PVT) Ltd",
      "Biomedical recycling mark with the biohazard symbol",
      "Lockup with the Hygienic Waste Management seal",
    ],
    resultsNote:
      "The identity is ready to show healthcare and environmental clients. It carries both the Bio Med name and the Hygienic Waste Management seal in one system.",
    reviews: [
      {
        quote:
          "Biomedical waste has to look as careful as the handling. UHM Tech gave Bio Med an identity we can put in front of hospitals and partners. It is professional, and it belongs next to our hygienic waste work.",
        name: "Management team",
        role: "Bio Med Waste Management Company",
        rating: 5,
      },
      {
        quote:
          "We are a national company, and the brand had to say that immediately. The Bio Med mark is clear, serious, and ready for the clients we serve. Five stars.",
        name: "Operations",
        role: "Bio Med Waste Management Company",
        rating: 5,
      },
    ],
  },
  {
    slug: "crm-operations-alignment",
    title: "Aligning sales and delivery in one CRM process",
    industry: "Professional Services",
    summary:
      "An illustrative engagement profile for firms that need a shared customer record from inquiry through delivery.",
    clientLabel: "Confidential — professional services firm",
    challenge:
      "Inquiries, proposals, and project kickoff lived in separate tools. Handoffs were delayed, and leadership could not see a reliable pipeline.",
    solution:
      "We would typically map the commercial process, implement a CRM data model, automate assignment and kickoff tasks, and connect email so conversations sit on the customer record.",
    technologies: ["CRM platform", "Email integration", "Dashboards"],
    automation: ["Lead assignment", "Proposal follow-up reminders", "Kickoff task creation"],
    resultsNote:
      "Measured results are published only with client permission. Typical goals for this engagement type include faster handoff and fewer missed follow-ups.",
  },
  {
    slug: "support-channel-unification",
    title: "Unifying phone, chat, and email support",
    industry: "E-commerce",
    summary:
      "An illustrative profile for brands that need one customer history across support channels.",
    clientLabel: "Confidential — commerce operations team",
    challenge:
      "Agents answered the same customer in different channels without shared context. Reporting could not show true response performance.",
    solution:
      "A typical program connects telephony, chat, and shared email to CRM or a support workspace, with routing rules, quality monitoring, and reporting.",
    technologies: ["CRM", "Telephony", "Live chat", "Shared inbox"],
    automation: ["Ticket routing", "SLA timers", "Customer notification templates"],
    resultsNote:
      "We do not publish invented response-time or CSAT figures. Real metrics are added here when a client agrees to share them.",
  },
  {
    slug: "saas-mvp-foundation",
    title: "Foundational architecture for a SaaS MVP",
    industry: "Technology",
    summary:
      "An illustrative product engagement for teams that need a first release that can become multi-tenant later.",
    clientLabel: "Confidential — product team",
    challenge:
      "The idea was clear, but the first build risked hard-coding a single-tenant prototype that would be expensive to evolve.",
    solution:
      "We typically design tenant-aware architecture, an admin panel, a customer portal, and APIs, then ship an MVP scoped to the first paying workflow.",
    technologies: ["Next.js", "Node.js", "PostgreSQL", "Cloud hosting"],
    automation: ["Onboarding emails", "Role provisioning", "Usage event logging"],
    resultsNote:
      "Product outcomes such as time-to-first-demo are documented per project. Placeholder metrics are not shown as if they were real.",
  },
  {
    slug: "manufacturing-quote-to-fulfillment",
    title: "Connecting quotes, inventory, and fulfillment",
    industry: "Manufacturing",
    summary:
      "An illustrative profile for manufacturers that still move orders through email and spreadsheets between sales and the floor.",
    clientLabel: "Confidential — manufacturing operations",
    challenge:
      "Sales quoted in one tool, production tracked in another, and customers asked for status that nobody could see without a meeting.",
    solution:
      "A typical program maps quote-to-order, implements CRM or ERP objects for the commercial record, and adds status updates plus a simple customer or dealer portal.",
    technologies: ["CRM or ERP", "Inventory records", "Customer portal", "APIs"],
    automation: ["Quote approved to job created", "Low-stock alerts", "Status email or portal updates"],
    resultsNote:
      "Goals for this engagement type usually include fewer status meetings and a single order record. Specific percentages are added only from a real, approved project.",
  },
  {
    slug: "real-estate-inquiry-to-appointment",
    title: "From listing inquiry to a booked appointment",
    industry: "Real Estate",
    summary:
      "An illustrative profile for property teams that lose inquiries between web forms, WhatsApp, and agent phones.",
    clientLabel: "Confidential — real estate operations",
    challenge:
      "Leads arrived on several channels. Follow-up depended on who saw the message first. There was no shared qualification.",
    solution:
      "Typical work centralizes capture into CRM, adds assignment and reminder automation, and connects chat or calling so the appointment is a recorded next step.",
    technologies: ["CRM", "Website forms", "Chat or WhatsApp integration", "Calendars"],
    automation: ["Lead capture", "Owner assignment", "Appointment reminders"],
    resultsNote:
      "Speed-to-lead improvements are measured per client. This page does not invent conversion lifts.",
  },
  {
    slug: "healthcare-coordination-without-clinical-overreach",
    title: "Administrative coordination for a healthcare operator",
    industry: "Healthcare",
    summary:
      "An illustrative profile for inquiry, scheduling, and patient communication workflows — not a clinical records product claim.",
    clientLabel: "Confidential — healthcare administration",
    challenge:
      "Front-office teams juggled phone, email, and calendars. Staff lacked a shared view of which inquiries were open.",
    solution:
      "A typical engagement implements a request queue, appointment workflow, and multi-channel communication with access controls appropriate to operational data.",
    technologies: ["Request or CRM system", "Scheduling", "Email and phone logging"],
    automation: ["Inquiry routing", "Appointment reminders", "Follow-up tasks"],
    resultsNote:
      "Healthcare outcomes are published only with permission and never as invented clinical results.",
  },
  {
    slug: "odoo-sales-to-accounting-handoff",
    title: "Sales-to-accounting handoff on Odoo",
    industry: "Wholesale / distribution",
    summary:
      "An illustrative Odoo program for teams that need quotations, delivery, and invoicing to share one operational spine.",
    clientLabel: "Confidential — distribution company",
    challenge:
      "Quotes closed in CRM-like tools while invoices were re-keyed. Inventory and accounting disagreed about what had shipped.",
    solution:
      "Typical Odoo work configures CRM/Sales, inventory, and accounting apps, limits custom modules to true gaps, and trains the handoff so invoices are born from confirmed orders.",
    technologies: ["Odoo", "Accounting integration", "Inventory"],
    automation: ["Confirmed order to delivery", "Delivery to invoice draft", "Exception notifications"],
    resultsNote:
      "Finance impact is client-specific. Placeholder savings figures are not shown.",
  },
]

export function getCaseStudy(slug: string) {
  return caseStudies.find((c) => c.slug === slug);
}

export function getClientProjects() {
  return caseStudies.filter((study) => study.kind === "client");
}

export function getIllustrativeStudies() {
  return caseStudies.filter((study) => study.kind !== "client");
}
