// Course catalog: the single source for the mega-menu, technology pages, topic pages and course pages.
//
// To add a course: append an entry to `courses` with a unique `id` and `slug`.
// To reorder: edit `technologyOrder` or the technology's `courseOrder` (ids listed first, in order;
// anything not listed follows in the order it appears in `courses`).
// To hide without deleting: set `visible: false`.

export type Topic = {
  slug: string;
  name: string;
  blurb: string;
};

export type Technology = {
  slug: string;
  name: string;
  blurb: string;
  topics: string[]; // topic slugs
  courseOrder: number[]; // course ids, in display order
  visible: boolean;
};

export type CourseModule = { title: string; topics: string[] };

export type Course = {
  id: number;
  slug: string;
  title: string;
  technology: string; // technology slug
  topics: string[]; // topic slugs
  visible: boolean;
  summary: string;
  description: string[];
  audience?: string;
  outcomes: string[];
  modules: CourseModule[];
  exam?: string;
  image?: string; // banner, e.g. /images/pages/course-x.jpg (defaults to the technology banner)
  delivery: string[];
};

// Training domains named in the live FAQ.
export const topics: Topic[] = [
  { slug: "cloud", name: "Cloud", blurb: "Architecture, migration and operations on the major cloud platforms." },
  { slug: "networking", name: "Networking", blurb: "Enterprise networking, virtualization and infrastructure." },
  { slug: "cybersecurity", name: "Cybersecurity", blurb: "Security operations, governance and secure architecture." },
  { slug: "ai", name: "AI", blurb: "Applied AI and machine learning for technical and business teams." },
  { slug: "data", name: "Data", blurb: "Databases, analytics and data engineering." },
  { slug: "devops", name: "DevOps", blurb: "Automation, containers, CI/CD and service management." },
  { slug: "leadership", name: "Leadership", blurb: "Leadership, management and professional skills." },
];

// Technologies named on the live About page ("partnerships with IBM, Microsoft, VMware,
// ITIL, Citrix, Red Hat, AWS, and Oracle"). REVIEW: confirm each relationship before
// calling it an authorized partnership anywhere on the site.
export const technologies: Technology[] = [
  {
    slug: "microsoft",
    name: "Microsoft",
    blurb: "Azure, Microsoft 365 and Microsoft certification tracks, including SAP on Azure.",
    topics: ["cloud", "data", "ai", "cybersecurity"],
    courseOrder: [1],
    visible: true,
  },
  {
    slug: "aws",
    name: "AWS",
    blurb: "Amazon Web Services architecture, operations and certification programs.",
    topics: ["cloud", "devops", "ai"],
    courseOrder: [],
    visible: true,
  },
  {
    slug: "ibm",
    name: "IBM",
    blurb: "IBM software, cloud and enterprise platform training.",
    topics: ["cloud", "data", "ai"],
    courseOrder: [],
    visible: true,
  },
  {
    slug: "red-hat",
    name: "Red Hat",
    blurb: "Red Hat Enterprise Linux, OpenShift and Ansible automation.",
    topics: ["devops", "cloud"],
    courseOrder: [],
    visible: true,
  },
  {
    slug: "vmware",
    name: "VMware",
    blurb: "Virtualization, cloud infrastructure and end-user computing.",
    topics: ["networking", "cloud"],
    courseOrder: [],
    visible: true,
  },
  {
    slug: "oracle",
    name: "Oracle",
    blurb: "Oracle Database, Oracle Cloud Infrastructure and applications.",
    topics: ["data", "cloud"],
    courseOrder: [],
    visible: true,
  },
  {
    slug: "citrix",
    name: "Citrix",
    blurb: "Virtual apps, desktops and application delivery.",
    topics: ["networking"],
    courseOrder: [],
    visible: true,
  },
  {
    slug: "itil",
    name: "ITIL®",
    blurb: "IT service management frameworks and certification.",
    topics: ["devops", "leadership"],
    courseOrder: [],
    visible: true,
  },
];

// Display order of technologies in menus and listings.
export const technologyOrder = ["microsoft", "aws", "ibm", "red-hat", "vmware", "oracle", "citrix", "itil"];

export const courses: Course[] = [
  {
    // Content from the live course page.
    id: 1,
    slug: "microsoft-azure-architect-for-sap-workloads-az-120-certification-training",
    title: "Microsoft Azure Architect for SAP Workloads (AZ-120) Certification Training",
    technology: "microsoft",
    topics: ["cloud"],
    visible: true,
    summary:
      "Design, implement and manage SAP solutions on Microsoft Azure, and prepare for the AZ-120 certification exam.",
    description: [
      "Master the skills to design, implement, and manage SAP solutions on Microsoft Azure with our Microsoft Azure Architect for SAP Workloads (AZ-120) Certification Training.",
      "Through hands-on labs and real-world case studies, participants learn to plan and configure Azure resources, optimize performance, ensure security compliance, and manage high-availability SAP environments. Get in-depth guidance aligned with Microsoft's latest AZ-120 certification objectives to prepare for the certification exam and real enterprise projects.",
      "Equip your teams with the skills to bridge Azure Cloud architecture and SAP enterprise systems, enabling digital transformation across your organization.",
    ],
    audience:
      "Teams of IT professionals, solution architects, and cloud engineers responsible for deploying, migrating, and integrating SAP workloads on Azure.",
    outcomes: [
      "Design and deploy end-to-end SAP workloads on Microsoft Azure.",
      "Plan and migrate SAP systems securely and efficiently to Azure.",
      "Optimize performance and manage cost using Azure tools and analytics.",
      "Implement high availability and disaster recovery for SAP environments.",
      "Secure and automate SAP operations with Azure AD, PowerShell, and Automation.",
      "Prepare confidently for the Microsoft AZ-120: Azure Architect for SAP Workloads certification exam.",
    ],
    modules: [
      {
        title: "Introduction to Azure for SAP Workloads",
        topics: [
          "Overview of Microsoft Azure architecture and services",
          "Understanding SAP-certified Azure virtual machines and infrastructure",
          "Key benefits of running SAP on Azure",
          "Core concepts: high availability, scalability, and hybrid scenarios",
        ],
      },
      {
        title: "Planning and Architecting SAP on Azure",
        topics: [
          "Designing Azure architecture for SAP solutions",
          "Sizing and planning for SAP workloads",
          "Network architecture and connectivity planning",
          "Choosing the right compute, storage, and database options for SAP",
        ],
      },
      {
        title: "Implementing and Configuring SAP Workloads",
        topics: [
          "Deploying SAP HANA on Azure",
          "Configuring Azure Virtual Networks and Subnets",
          "Implementing Azure Load Balancer, VPN Gateway, and ExpressRoute",
          "Managing identity and access with Azure AD",
        ],
      },
      {
        title: "Migrating SAP Workloads to Azure",
        topics: [
          "Migration strategies and best practices",
          "Using Azure Migrate and SAP Migration tools",
          "Data transfer and downtime minimization",
          "Validating post-migration SAP performance",
        ],
      },
      {
        title: "Monitoring, Optimization & Security",
        topics: [
          "Monitoring SAP workloads using Azure Monitor and Log Analytics",
          "Cost management and performance optimization",
          "Backup, disaster recovery, and high availability setups",
          "Implementing security controls and compliance policies",
        ],
      },
      {
        title: "Managing and Automating SAP on Azure",
        topics: [
          "Automating SAP operations with Azure Automation and PowerShell",
          "Role-based access and governance",
          "Integrating SAP with Azure services (Logic Apps, Key Vault, etc.)",
          "Troubleshooting and performance tuning",
        ],
      },
      {
        title: "Exam Preparation & Real-World Scenarios",
        topics: [
          "Review of AZ-120 exam objectives",
          "Practice questions and mock tests",
          "Real-world architecture case studies",
          "Expert tips for passing the Microsoft AZ-120 certification exam",
        ],
      },
    ],
    exam: "Microsoft AZ-120: Azure Architect for SAP Workloads",
    image: "/images/pages/course-az-120.jpg",
    delivery: ["Onsite instructor-led", "Virtual instructor-led", "Blended"],
  },
];

// ---------- helpers ----------

/** Listed ids first in the given order, then the rest in source order. Mirrors the admin "arrange order" model. */
function arrange<T>(items: T[], order: (string | number)[], key: (item: T) => string | number): T[] {
  const byKey = new Map(items.map((i) => [String(key(i)), i]));
  const listed = order.map((k) => byKey.get(String(k))).filter((i): i is T => Boolean(i));
  const listedKeys = new Set(order.map(String));
  return [...listed, ...items.filter((i) => !listedKeys.has(String(key(i))))];
}

export function visibleTechnologies(): Technology[] {
  return arrange(technologies, technologyOrder, (t) => t.slug).filter((t) => t.visible);
}

export function getTechnology(slug: string): Technology | undefined {
  return technologies.find((t) => t.slug === slug && t.visible);
}

export function getTopic(slug: string): Topic | undefined {
  return topics.find((t) => t.slug === slug);
}

export function coursesForTechnology(slug: string): Course[] {
  const tech = technologies.find((t) => t.slug === slug);
  if (!tech) return [];
  const own = courses.filter((c) => c.technology === slug);
  return arrange(own, tech.courseOrder, (c) => c.id).filter((c) => c.visible);
}

export function coursesForTopic(slug: string): Course[] {
  return visibleTechnologies().flatMap((t) =>
    coursesForTechnology(t.slug).filter((c) => c.topics.includes(slug)),
  );
}

export function technologiesForTopic(slug: string): Technology[] {
  return visibleTechnologies().filter((t) => t.topics.includes(slug));
}

export function getCourse(slug: string): Course | undefined {
  return courses.find((c) => c.slug === slug && c.visible);
}

export function allVisibleCourses(): Course[] {
  return visibleTechnologies().flatMap((t) => coursesForTechnology(t.slug));
}
