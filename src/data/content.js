import {
  Award,
  BookOpen,
  ChartColumn,
  Database,
  FileSpreadsheet,
  GraduationCap,
  Handshake,
  Headset,
  Lightbulb,
  Medal,
  MessagesSquare,
  MonitorCog,
  MonitorSmartphone,
  PackageCheck,
  ReceiptText,
  Scale,
  School,
  Sparkles,
  Star,
  Trophy,
  Wifi,
} from 'lucide-react';

/**
 * Single source of truth for the portfolio content.
 * Update contact details and the CV file in /public before publishing.
 */
export const profile = {
  name: 'Khandoker Sakir Hussain',
  shortName: 'KSH',
  availability: 'Open to Opportunities • Malaysia & International',
  roles: ['IT Service Management', 'IT Operations', 'Partner & Procurement Operations'],
  summary:
    "12+ years driving operational excellence across IT service desks, Oracle ERP controls, and partner governance—including 9+ years at bKash, Bangladesh's leading fintech.",
  email: 'kh.sakir@gmail.com',
  phone: '+60 17 648 1160',
  phoneHref: 'tel:+60176481160',
  location: 'Kuala Lumpur, Malaysia',
  linkedin: 'https://linkedin.com/in/khandoker-sakir-hussain',
  cvUrl: '/Khandoker-Sakir-Hussain-CV.pdf',
  cvFileName: 'Khandoker-Sakir-Hussain-CV.pdf',
};

export const navLinks = [
  { label: 'About', href: '#about', id: 'about' },
  { label: 'Experience', href: '#experience', id: 'experience' },
  { label: 'Projects', href: '#projects', id: 'projects' },
  { label: 'Skills', href: '#skills', id: 'skills' },
  { label: 'Contact', href: '#contact', id: 'contact' },
];

export const about = {
  lead: 'Twelve years of turning service, controls, and cross-functional work into operations people can rely on.',
  paragraphs: [
    'I bring 12+ years of experience across Tier 1 & Tier 2 service desk support, incident and request management, IT asset audit support, Oracle ERP goods receipt and invoice controls, and cross-functional project execution.',
    "Nine of those years were spent at bKash, Bangladesh's leading fintech, where reliable service and strong controls are business-critical. I am currently pursuing a Master in Management (MIM) in Malaysia at ICMS (Aug 2026 – Present), building on a B.Sc. from Manarat International University.",
  ],
  focus: [
    'Tier 1 & Tier 2 Service Desk',
    'Incident & Request Management',
    'IT Asset Audit Support',
    'Oracle ERP GR & Invoice Controls',
    'Cross-Functional Project Execution',
  ],
};

export const education = [
  {
    icon: GraduationCap,
    degree: 'Master in Management (MIM)',
    period: 'Aug 2026 – Present',
    institution: 'International University College of Management and Sports (ICMS)',
    location: 'Petaling Jaya, Selangor, Malaysia',
    status: 'In progress',
    current: true,
  },
  {
    icon: School,
    degree: 'Bachelor of Science (B.Sc.)',
    period: 'Apr 2009 – May 2013',
    institution: 'Manarat International University',
    location: 'Dhaka, Bangladesh',
    status: 'Completed',
    current: false,
  },
];

export const tools = [
  { icon: Database, name: 'Oracle ERP' },
  { icon: Headset, name: 'ManageEngine ServiceDesk Plus' },
  { icon: FileSpreadsheet, name: 'Microsoft Office' },
];

export const languages = [
  { name: 'Bangla', level: 'Native', credential: null },
  { name: 'English', level: 'Professional Working Proficiency', credential: 'IELTS 6.5' },
  { name: 'Hindi', level: 'Elementary', credential: null },
];

export const coreCompetencies = [
  {
    icon: Headset,
    title: 'IT Service Management',
    skills: [
      'ITSM',
      'Tier 1 & Tier 2 Support',
      'Incident & Service Request Management',
      'ManageEngine ServiceDesk Plus',
      'Escalation & Resolution',
    ],
  },
  {
    icon: MonitorSmartphone,
    title: 'IT Asset Management',
    skills: [
      'Asset Lifecycle',
      'Inventory Tracking',
      'Allocation & Decommissioning',
      'Annual Audit Support',
      'Cost Optimization',
    ],
  },
  {
    icon: Handshake,
    title: 'Partner & Vendor Management',
    skills: [
      'Performance Reviews',
      'Health Checks',
      'Stakeholder Facilitation',
      'Contract Compliance',
      'Onboarding/Offboarding & NDAs',
    ],
  },
  {
    icon: ReceiptText,
    title: 'Procurement & Invoice Operations',
    skills: [
      'Oracle ERP',
      'Goods Receipt (GR/GRN)',
      'Three-Way Matching (PO, Contract, Invoice)',
      'Dispute Resolution',
      'Liquidated Damages',
    ],
  },
  {
    icon: ChartColumn,
    title: 'Reporting & Project Support',
    skills: [
      'Budget vs. Actual',
      'Consumption & LE Forecasting',
      'IT Spend Visibility',
      'Cross-Functional Coordination',
    ],
  },
];

export const experience = [
  {
    id: 'bkash',
    featured: true,
    defaultOpen: true,
    role: 'Senior Officer',
    company: 'bKash Limited',
    meta: 'Fintech / Mobile Financial Services',
    period: 'May 2016 – Oct 2025',
    tenure: '9 yrs 6 mos',
    location: 'Dhaka, Bangladesh',
    summary:
      'A 9+ year tenure spanning invoice management, Oracle ERP goods receipt and controls, partner governance, and IT service desk operations.',
    highlights: [
      {
        icon: ReceiptText,
        title: 'Invoice Management',
        text: 'Focal point for service-provider invoices; validated claims against POs/contracts, tracked top-sheet approvals in ManageEngine, and coordinated payouts with Finance.',
      },
      {
        icon: PackageCheck,
        title: 'Oracle ERP Goods Receipt & Controls',
        text: 'Managed monthly GR/GRN, inspection, put-away for hardware/bulk SMS, urgent adjustments, LE forecasts, and open-PO closure.',
      },
      {
        icon: Scale,
        title: 'Disputes & Liquidated Damages',
        text: 'Settled liquidated damages per PO/contract terms and resolved billing/PO inconsistencies with Supply Chain & Procurement.',
      },
      {
        icon: Handshake,
        title: 'Partner Governance',
        text: 'Conducted performance reviews, contractual health checks, onboarding/offboarding, access revocation, NDA sign-offs, and vendor events.',
      },
      {
        icon: Headset,
        title: 'IT Service Desk & Audits',
        text: 'Delivered Tier 1/2 support via ManageEngine ServiceDesk Plus; led physical IT asset inspections and responded to internal/external auditors.',
      },
      {
        icon: Lightbulb,
        title: 'Product Research & Project Support',
        text: 'Evaluated cost-effective IT upgrades; supported MS Office, licensed software, and firewall upgrades, plus regional office setups.',
      },
    ],
  },
  {
    id: 'expert-online',
    featured: false,
    defaultOpen: false,
    role: 'Customer Support Engineer',
    company: 'Expert Online',
    meta: 'ISP',
    period: 'Jan 2015 – Apr 2016',
    tenure: '1 yr 4 mos',
    location: 'Dhaka, Bangladesh',
    summary:
      'Frontline technical support for ISP customers—troubleshooting connectivity and hardware issues, coordinating with field engineers, and preparing weekly management reports.',
    highlights: [
      {
        icon: Wifi,
        text: 'Diagnosed and resolved fiber, broadband, LAN, Wi-Fi, router, and ONU/ONT issues; coordinated with field engineers.',
      },
      {
        icon: MessagesSquare,
        text: 'Handled customer complaints across phone, ticketing portal, and social media; prepared weekly management reports.',
      },
    ],
  },
  {
    id: 'itelglobe',
    featured: false,
    defaultOpen: false,
    role: 'Junior IT Executive',
    company: 'Itelglobe Limited',
    meta: null,
    period: 'Oct 2013 – Nov 2014',
    tenure: '1 yr 2 mos',
    location: 'Dhaka, Bangladesh',
    summary:
      'Early-career IT support across Windows systems, networks, hardware, applications, and remote-access issues.',
    highlights: [
      {
        icon: MonitorCog,
        text: 'Installed and configured Windows systems, monitored network/software performance, and resolved hardware, application, and remote-access issues.',
      },
    ],
  },
];

export const careerSnapshot = [
  { value: '12+', label: 'Years in IT operations, service management & governance' },
  { value: '9+', label: 'Years at bKash, Bangladesh’s leading fintech' },
  { value: '3', label: 'Organisations — fintech, ISP & IT services' },
];

export const projectsAndRecognition = [
  {
    id: 'oracle-erp-migration',
    icon: Trophy,
    year: '2021',
    title: 'Oracle ERP Migration',
    text: 'Supported project coordination for the new Oracle ERP rollout; recognized for smooth completion.',
  },
  {
    id: 'core-platform-migration',
    icon: Award,
    year: '2020',
    title: 'Core Platform – Fintech Migration',
    text: 'Provided facilitation support and received formal recognition.',
  },
  {
    id: 'invoice-process-upgrade',
    icon: Star,
    year: null,
    title: 'Invoice Process Upgrade & Partner Meet Event',
    text: 'Coordinated cross-functional teams and partners for upgraded invoicing workflows.',
  },
  {
    id: 'partner-excellence-award',
    icon: Medal,
    year: '2024',
    title: 'Partner Excellence Award Program',
    text: 'Team Award recognition.',
    featured: true,
  },
  {
    id: 'additional-recognitions',
    icon: Sparkles,
    year: '2017 – 2018',
    title: 'Additional Recognitions',
    items: [
      { icon: MonitorCog, title: 'MS Office Upgrade', year: '2018' },
      { icon: BookOpen, title: 'National Book Fair', year: '2017' },
    ],
  },
];

export const recognitionNote = 'Formal recognitions and project milestones · 2017 – 2024';

export const contactMethods = [
  {
    id: 'location',
    label: 'Location',
    value: profile.location,
    copyValue: profile.location,
    copyNoun: 'Location',
    copyAriaLabel: 'Copy location to clipboard',
    href: null,
  },
  {
    id: 'phone',
    label: 'Phone',
    value: profile.phone,
    copyValue: profile.phone,
    copyNoun: 'Phone number',
    copyAriaLabel: 'Copy phone number to clipboard',
    href: profile.phoneHref,
  },
  {
    id: 'email',
    label: 'Email',
    value: profile.email,
    copyValue: profile.email,
    copyNoun: 'Email address',
    copyAriaLabel: 'Copy email address to clipboard',
    href: `mailto:${profile.email}`,
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    value: profile.linkedin,
    // Break hints so narrow screens wrap the URL at sensible points.
    valueParts: ['https://', 'linkedin.com/in/', 'khandoker-', 'sakir-', 'hussain'],
    copyValue: profile.linkedin,
    copyNoun: 'LinkedIn URL',
    copyAriaLabel: 'Copy LinkedIn URL to clipboard',
    href: profile.linkedin,
    external: true,
  },
];

export const contactCopy = {
  title: "Let's Connect",
  description:
    'Currently based in Kuala Lumpur, Malaysia. Open to IT Service Management, Operations, and Partner Management opportunities in Malaysia and internationally.',
  form: {
    eyebrow: 'Send a message',
    heading: 'Tell me about the opportunity.',
    helper: 'Share a few details and your email app will open with the message ready to send.',
    submitLabel: 'Send message',
    privacyNote: 'Nothing is stored on this site — the form hands off to your email app.',
  },
};
