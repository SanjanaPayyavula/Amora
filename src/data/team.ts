export interface TeamMember {
  id: string;
  name: string;
  initials: string;
  designation: string;
  department: string;
  isVentureHead?: boolean;
  bio: string;
  focusAreas: string[];
  /** Drop the portrait path here once photography is uploaded to /public/assets/team/ */
  photoUrl: string | null;
  accentGradient: string;
}

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: 'achintya-gurba',
    name: 'Achintya Gurba',
    initials: 'AG',
    designation: 'Venture Head',
    department: 'Leadership & Studio Craft · Amora.co (BVG)',
    isVentureHead: true,
    bio: 'Leading Amora.co as Venture Head under Belvo Ventures Group (BVG), Achintya founded the studio in June 2025 in Kalyan with a singular focus: turning everyday keepsakes and corporate merchandise into heartfelt, tangible brand experiences. Having guided Amora past 1,000+ fulfilled orders, he oversees studio quality standards, bespoke B2B partnerships, and creative product innovation.',
    focusAreas: ['Venture Strategy', 'B2B Gifting Architecture', 'Quality & Proofing Standards'],
    photoUrl: '/assets/team/achintya-gurba.png',
    accentGradient: 'from-[#6D2E58] via-[#8E4474] to-[#C88DA0]',
  },
  {
    id: 'semala-rakshitha',
    name: 'Semala Rakshitha',
    initials: 'SR',
    designation: 'Product & Platform Engineering Lead',
    department: 'Digital Experience & Architecture',
    bio: 'Architects the digital storefront, interactive customiser studio, and corporate quotation infrastructure for Amora.co. Focused on building responsive, seamless web experiences that connect personal keepsake buyers and enterprise procurement teams directly with our Kalyan production desk.',
    focusAreas: ['Full-Stack Web Experience', 'Interactive Customiser Flows', 'Performance & QA'],
    photoUrl: '/assets/team/semala-rakshitha.jpg',
    accentGradient: 'from-[#34232F] via-[#6D2E58] to-[#9A72A0]',
  },
  {
    id: 'pari-singhal',
    name: 'Pari Singhal',
    initials: 'PS',
    designation: 'Creative & Client Experience Lead',
    department: 'Gifting Curation & Studio Operations',
    bio: 'Leads creative gifting curation, client proofing coordination, and presentation aesthetics across Amora.co—ensuring personal keepsakes and executive corporate hampers alike arrive with signature studio warmth and attention to detail.',
    focusAreas: ['Gifting Curation', 'Client Proofing', 'Packaging Aesthetics'],
    photoUrl: '/assets/team/pari-singhal.png',
    accentGradient: 'from-[#5C2349] via-[#8E4474] to-[#EBC6CF]',
  },
  {
    id: 'apurva',
    name: 'Apurva',
    initials: 'AP',
    designation: 'Brand Strategy & Creative Operations',
    department: 'Brand Identity & Curation',
    bio: 'Shapes Amora’s independent brand narrative, visual consistency, and dual-track positioning across No-MOQ personal keepsakes and MOQ 36+ executive hampers—ensuring every touchpoint carries warmth, clarity, and editorial poise.',
    focusAreas: ['Brand Positioning', 'Catalogue Curation', 'Client Experience Journeys'],
    photoUrl: '/assets/team/apurva.jpg',
    accentGradient: 'from-[#5C2349] via-[#A65E7E] to-[#EBC6CF]',
  },
  {
    id: 'priyanshu-kumari',
    name: 'Priyanshu Kumari',
    initials: 'PK',
    designation: 'Design & Content Experience',
    department: 'Editorial & Visual Systems',
    bio: 'Crafts Amora’s editorial content, visual layouts, and storytelling frameworks across the journal, keepsake showcases, and corporate gifting guides—translating physical textures and finishes into engaging digital narratives.',
    focusAreas: ['Editorial Design', 'SEO Journal Content', 'Visual Storytelling'],
    photoUrl: '/assets/team/priyanshu-kumari.jpg',
    accentGradient: 'from-[#422B3B] via-[#76577B] to-[#C88DA0]',
  },
];
