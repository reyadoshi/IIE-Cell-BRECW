export type RoleCategory = "Executive" | "Functional" | "Support";

export interface ClubRole {
  id: string;
  number: string;
  category: RoleCategory;
  title: string;
  holderName: string;
  branch: string;
  tagline: string;
  responsibilities: string[];
}

export const CLUB_ROLES: ClubRole[] = [
  {
    id: "president",
    number: "01",
    category: "Executive",
    title: "President",
    holderName: "Reya Doshi",
    branch: "IT",
    tagline: "Lead with purpose. Bring the cell together.",
    responsibilities: [
      "Lead the IIE Cell Students Club and coordinate its annual activity plan.",
      "Conduct meetings and represent students in institutional IIE Cell reviews.",
      "Review team progress and coordinate directly with the Faculty Coordinator.",
    ],
  },
  {
    id: "vice-president",
    number: "02",
    category: "Executive",
    title: "Vice President",
    holderName: "M. Hamsini",
    branch: "ECE",
    tagline: "Keep people, teams, and plans moving.",
    responsibilities: [
      "Support the President and oversee cross-functional coordinator teams.",
      "Lead the Website Coordinator track and resolve scheduling dependencies.",
      "Manage club operations and reviews in the President’s absence.",
    ],
  },
  {
    id: "general-secretary",
    number: "03",
    category: "Executive",
    title: "General Secretary",
    holderName: "Yashaswi",
    branch: "CSE",
    tagline: "Create clarity through structured communication.",
    responsibilities: [
      "Prepare meeting agendas, minutes, and official club records.",
      "Circulate notices and coordinate internal & campus-wide communication.",
      "Maintain the action register and support annual cohort handover.",
    ],
  },
  {
    id: "joint-secretary",
    number: "04",
    category: "Executive",
    title: "Joint Secretary",
    holderName: "J. Hasini",
    branch: "EEE",
    tagline: "Turn committee decisions into completed actions.",
    responsibilities: [
      "Assist the General Secretary with records, circulars, and notices.",
      "Follow up on assigned tasks and event execution milestones.",
      "Coordinate student volunteers and meeting logistics.",
    ],
  },
  {
    id: "treasurer",
    number: "05",
    category: "Executive",
    title: "Treasurer",
    holderName: "Akshadha",
    branch: "CSM",
    tagline: "Make every approved resource count.",
    responsibilities: [
      "Maintain approved budgets, expense records, and verified receipts.",
      "Track sponsorships and financial documentation with faculty oversight.",
      "Prepare transparent semester financial summaries.",
    ],
  },
  {
    id: "innovation-activity",
    number: "06",
    category: "Functional",
    title: "Innovation Activity Coordinator",
    holderName: "Laaibah",
    branch: "IT",
    tagline: "Find meaningful campus & real-world problems worth solving.",
    responsibilities: [
      "Organize brainstorming, design thinking, and ideation sprints.",
      "Encourage students across branches to identify real-world problems.",
      "Conduct idea competitions and campus innovation challenges.",
    ],
  },
  {
    id: "yukti-startup",
    number: "07",
    category: "Functional",
    title: "YUKTI - Startup & Entrepreneurship Dev. Coordinator",
    holderName: "Vaishnavi Patil",
    branch: "IT",
    tagline: "Help student ideas take their next practical step.",
    responsibilities: [
      "Manage YUKTI innovation submissions and promising startup concepts.",
      "Connect teams with mentors, labs, and pre-incubation facilities.",
      "Organize business plan reviews and founder-mindset sessions.",
    ],
  },
  {
    id: "events-hackathon",
    number: "08",
    category: "Functional",
    title: "Events & Operation Coordinator + Hackathon",
    holderName: "Trisha",
    branch: "IT",
    tagline: "Design experiences and hackathons that spark action.",
    responsibilities: [
      "Plan workshops, seminars, hackathons, and E-Summit operations.",
      "Coordinate registrations, venues, schedules, and competition tracks.",
      "Support team formation and external hackathon participation.",
    ],
  },
  {
    id: "social-media",
    number: "09",
    category: "Functional",
    title: "Social Media Coordinator",
    holderName: "G. Bhavana",
    branch: "EEE",
    tagline: "Give student innovation a clear, compelling voice.",
    responsibilities: [
      "Prepare digital posters, reels, announcements, and event promotions.",
      "Manage official social media updates with faculty approval.",
      "Spotlight student achievements, prototypes, and club milestones.",
    ],
  },
  {
    id: "reporting",
    number: "10",
    category: "Functional",
    title: "Reporting Coordinator",
    holderName: "G. Meghana",
    branch: "ECE",
    tagline: "Build a rigorous record of learning and impact.",
    responsibilities: [
      "Maintain attendance, photographs, feedback, and activity reports.",
      "Prepare evidence for IIE Cell and IIC institutional reporting.",
      "Curate the semester portfolio of innovations and startup projects.",
    ],
  },
  {
    id: "industry-outreach",
    number: "11",
    category: "Functional",
    title: "Industry & Outreach Coordinator",
    holderName: "Open Position",
    branch: "All Branches",
    tagline: "Connect campus ideas with industry experience.",
    responsibilities: [
      "Coordinate interactions with founders, alumni, and domain experts.",
      "Support guest lectures, networking sessions, and industry visits.",
      "Identify external mentorship and collaboration opportunities.",
    ],
  },
  {
    id: "ipr-nisp",
    number: "12",
    category: "Functional",
    title: "IPR & NISP Coordinator",
    holderName: "Tanvi & CSE Rep",
    branch: "IT & CSE",
    tagline: "Help innovators understand, align, and protect their work.",
    responsibilities: [
      "Promote awareness of patents, copyrights, and NISP guidelines.",
      "Coordinate expert-led intellectual property awareness sessions.",
      "Guide disclosure questions to the college’s applicable IP policy.",
    ],
  },
  {
    id: "logistics",
    number: "13",
    category: "Functional",
    title: "Logistics Coordinator",
    holderName: "Sravya",
    branch: "IT",
    tagline: "Seamless infrastructure behind every event.",
    responsibilities: [
      "Manage venue setup, AV equipment, materials, and room allocations.",
      "Coordinate supply readiness ahead of workshops and hackathons.",
      "Ensure smooth on-ground operations during peak event days.",
    ],
  },
  {
    id: "hospitality",
    number: "14",
    category: "Functional",
    title: "Hospitality Coordinator",
    holderName: "Mahalakshmi",
    branch: "CSE",
    tagline: "Warm, thoughtful hosting for every guest and team.",
    responsibilities: [
      "Welcome and host guest speakers, judges, and industry mentors.",
      "Manage registration desks, kits, and participant hospitality.",
      "Coordinate schedules and on-campus reception for visitors.",
    ],
  },
  {
    id: "website",
    number: "15",
    category: "Functional",
    title: "Website Coordinator",
    holderName: "All (VP Lead)",
    branch: "Cross-Functional",
    tagline: "Keep the digital home of IIE Cell fast and current.",
    responsibilities: [
      "Maintain the IIE Cell web presence, updates, and event listings.",
      "Publish approved charters, role directories, and showcase highlights.",
      "Collaborate under the Vice President’s lead on digital initiatives.",
    ],
  },
  {
    id: "marketing",
    number: "16",
    category: "Functional",
    title: "Marketing Coordinator",
    holderName: "All",
    branch: "Cross-Functional",
    tagline: "Amplify campus reach across every department.",
    responsibilities: [
      "Drive student outreach, class announcements, and campaign awareness.",
      "Coordinate cross-department participation for flagship challenges.",
      "Partner with Social Media and Dept Reps to boost turnout.",
    ],
  },
  {
    id: "finance-sponsorship",
    number: "17",
    category: "Functional",
    title: "Finance & Sponsorship Coordination",
    holderName: "Akshadha",
    branch: "CSM",
    tagline: "Support responsible partnerships and resource mobilization.",
    responsibilities: [
      "Assist with sponsorship proposals and ethical partner outreach.",
      "Coordinate with the Treasurer on approved sponsorship records.",
      "Obtain faculty approval prior to any external commitments.",
    ],
  },
  {
    id: "student-volunteers",
    number: "18",
    category: "Support",
    title: "Student Volunteer Team",
    holderName: "1st & 4th Year",
    branch: "Campus-Wide",
    tagline: "The energy that makes every activity run smoothly.",
    responsibilities: [
      "Support event logistics, registrations, and participant guidance.",
      "Assist functional coordinators with setup and live execution.",
      "Help gather attendance logs and participant feedback.",
    ],
  },
];

export const PRINCIPLES = [
  "Identify a problem",
  "Experiment with an idea",
  "Build a working prototype",
  "Explore a venture",
];

export const ABOUT_FACTS = [
  { value: "18", label: "core leadership positions" },
  { value: "4", label: "weeks of purposeful activity" },
  { value: "1", label: "shared vision for impact" },
];

export const JOURNEY_STEPS = [
  {
    step: "01",
    title: "Spot & submit",
    description:
      "Identify a real need. Capture the problem, who faces it and your first idea.",
  },
  {
    step: "02",
    title: "Explore & screen",
    description:
      "Review relevance, feasibility and the value your idea could create.",
  },
  {
    step: "03",
    title: "Meet a mentor",
    description:
      "Connect with guidance, technical expertise and the right resources.",
  },
  {
    step: "04",
    title: "Build & test",
    description:
      "Create a prototype. Gather feedback from potential users and improve it.",
  },
  {
    step: "05",
    title: "Pitch & incubate",
    description:
      "Shape a business model and explore a suitable incubation referral.",
  },
];

export const WEEKLY_RHYTHM = [
  {
    week: "WEEK 01",
    title: "Share a spark.",
    description: "Innovation idea-sharing and problem discovery.",
    takeaway: "A clearly defined problem",
    tone: "ivory" as const,
  },
  {
    week: "WEEK 02",
    title: "Meet a mindset.",
    description: "Startup awareness or an entrepreneur interaction.",
    takeaway: "Insights to shape your idea",
    tone: "sand" as const,
  },
  {
    week: "WEEK 03",
    title: "Make a first version.",
    description: "Prototype demonstration or business model development.",
    takeaway: "Something to test and improve",
    tone: "ivory" as const,
  },
  {
    week: "WEEK 04",
    title: "Pitch the progress.",
    description: "Startup pitches, team reviews or an innovation challenge.",
    takeaway: "Feedback and a next action",
    tone: "sage" as const,
  },
];

export const OPERATING_FRAMEWORK = [
  {
    title: "Membership & fair representation",
    content:
      "General membership is open to interested students across disciplines. Encourage representation across departments and years, with a clear registration process and participation expectations. Department representatives collect ideas and bring student feedback to the committee.",
  },
  {
    title: "Selection, tenure & handover",
    content:
      "Publish eligibility and selection criteria before applications. Use a faculty-supervised application and interaction process. A one-year tenure is recommended, with a documented procedure for vacancies and inactive office-bearers. Complete a handover of records, resources and ongoing project actions.",
  },
  {
    title: "Meetings & decisions",
    content:
      "Hold a monthly review and additional planning meetings as needed. Record agendas, minutes, decisions and action owners. The Faculty Coordinator should approve meeting quorum, voting procedures and delegated responsibilities before the charter is adopted.",
  },
  {
    title: "Budgets, sponsorships & approvals",
    content:
      "Prepare a semester activity plan and budget. Maintain receipts, sponsorship records and expense summaries under faculty supervision. Obtain faculty approval before spending, making external commitments, publishing official updates or using the college name and logo externally.",
  },
  {
    title: "Mentorship, resources & IP awareness",
    content:
      "Connect teams with appropriate mentors, laboratories and incubation facilities. Share relevant funding and competition opportunities. Handle unpublished ideas with care and obtain permission before public disclosure. Refer intellectual property ownership and protection questions to the college’s applicable policy and qualified guidance.",
  },
  {
    title: "Documentation & monthly review",
    content:
      "The General Secretary maintains official club records; the Documentation Coordinator maintains activity evidence and project portfolios. Review active teams, prototypes, mentor sessions, user feedback, competition participation and incubation referrals alongside event attendance.",
  },
  {
    title: "Conduct, inclusion & student concerns",
    content:
      "Promote respectful collaboration, equitable participation, honest reporting and appropriate credit for contributions. Students should raise club concerns through the Faculty Coordinator or the college’s established grievance channel. Follow applicable college policies for all activities.",
  },
];
