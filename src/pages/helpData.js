// SAMPLE DATA: replace with real, verified organisations before launch.
// To add a new one, copy an entry and change the fields. No page code changes needed.

export const AREAS = [
  { id: "human-rights", label: "Human Rights", icon: "⚖️" },
  { id: "criminal", label: "Criminal Defence", icon: "🛡️" },
  { id: "family", label: "Family Law", icon: "🏠" },
  { id: "violence", label: "Domestic & Sexual Violence", icon: "❤️" },
  { id: "employment", label: "Employment", icon: "💼" },
  { id: "property", label: "Property", icon: "🏘️" },
  { id: "child", label: "Child Protection", icon: "👶" },
  { id: "civil", label: "Civil Litigation", icon: "📄" },
  { id: "other", label: "Other", icon: "➕" },
];

export const LOCATIONS = [
  "Lagos", "Abuja", "Ibadan", "Port Harcourt", "Kano",
  "Enugu", "Benin City", "Kaduna", "Other",
];

export const TYPES = ["Law Firm", "NGO", "Legal Aid"];

export const ORGS = [
  {
    id: "1", name: "Adeyemi & Partners", type: "Law Firm", city: "Lagos",
    verified: true, areas: ["human-rights", "criminal", "civil"],
    blurb: "Specialises in fundamental rights, criminal defence and civil litigation.",
    about: "A litigation-focused firm handling rights enforcement cases, bail applications and commercial disputes across Lagos courts.",
    relevant: "fundamental-rights violations, unlawful detention or criminal defence.",
    email: "info@example.com", phone: "+234 000 000 0000",
  },
  {
    id: "2", name: "Safe Hands Legal Aid Initiative", type: "NGO", city: "Abuja",
    verified: true, areas: ["violence", "family", "child"],
    blurb: "Free legal support for survivors of domestic and sexual violence.",
    about: "A non-profit offering free representation, counselling referrals and court accompaniment for survivors and their children.",
    relevant: "domestic abuse, sexual violence, custody concerns or protection orders.",
    email: "help@example.com", phone: "+234 000 000 0001",
  },
  {
    id: "3", name: "Okafor Chambers", type: "Law Firm", city: "Enugu",
    verified: false, areas: ["property", "civil", "family"],
    blurb: "Land disputes, tenancy matters and family property cases.",
    about: "Experienced in title disputes, landlord and tenant issues, and inheritance matters in the South-East.",
    relevant: "land disputes, eviction, inheritance or property ownership questions.",
    email: "chambers@example.com", phone: "+234 000 000 0002",
  },
  {
    id: "4", name: "Workers' Rights Clinic", type: "Legal Aid", city: "Lagos",
    verified: true, areas: ["employment", "civil"],
    blurb: "Advice and representation for unfair dismissal and unpaid wages.",
    about: "A legal aid clinic helping employees understand contracts, dismissal rights and how to claim what they are owed.",
    relevant: "wrongful termination, unpaid salary or workplace harassment.",
    email: "clinic@example.com", phone: "+234 000 000 0003",
  },
  {
    id: "5", name: "Northern Justice Foundation", type: "NGO", city: "Kano",
    verified: true, areas: ["human-rights", "child", "violence"],
    blurb: "Rights advocacy and legal aid for vulnerable women and children.",
    about: "Provides legal education, paralegal support and referrals for communities across Kano and neighbouring states.",
    relevant: "child protection, forced marriage, or rights abuses affecting women and children.",
    email: "contact@example.com", phone: "+234 000 000 0004",
  },
  {
    id: "6", name: "Delta Defence Solicitors", type: "Law Firm", city: "Port Harcourt",
    verified: false, areas: ["criminal", "human-rights"],
    blurb: "Criminal defence, bail and police-detention cases.",
    about: "Represents clients from arrest through trial, with a focus on bail applications and challenging unlawful detention.",
    relevant: "arrest, police detention, bail or being charged with an offence.",
    email: "defence@example.com", phone: "+234 000 000 0005",
  },
  {
    id: "7", name: "Ibadan Family Law Centre", type: "Legal Aid", city: "Ibadan",
    verified: true, areas: ["family", "child"],
    blurb: "Divorce, custody and maintenance support at low or no cost.",
    about: "A community legal centre guiding families through separation, child custody and maintenance claims.",
    relevant: "divorce, child custody, child support or family disputes.",
    email: "centre@example.com", phone: "+234 000 000 0006",
  },
  {
    id: "8", name: "Benin Civil Rights Network", type: "NGO", city: "Benin City",
    verified: false, areas: ["human-rights", "other"],
    blurb: "Documents rights abuses and connects victims to counsel.",
    about: "A rights network that records abuses, supports victims and refers cases to partner lawyers.",
    relevant: "abuse by officials, rights violations, or situations you are unsure how to categorise.",
    email: "network@example.com", phone: "+234 000 000 0007",
  },
];