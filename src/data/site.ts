import adnsuLogo from '../assets/partners/adnsu.png'
import aimLogo from '../assets/partners/aim.png'
import yvaLogo from '../assets/partners/yva.png'
import ASANService from '../assets/ASAN.png'

export const services = [
  {
    slug: 'web-development',
    title: 'Web Development',
    description: 'Custom websites and web applications built for performance, accessibility, and scale.',
  },
  {
    slug: 'robotics',
    title: 'Robotics',
    description: 'Intelligent automation systems and robotic solutions for industrial and commercial use.',
  },
  {
    slug: 'ai-assistance',
    title: 'AI Assistance',
    description: 'Practical AI integrations that streamline workflows and improve decision-making.',
  },
  {
    slug: 'programming',
    title: 'Programming',
    description: 'Clean, maintainable code across platforms — from APIs to embedded systems.',
  },
  {
    slug: 'robots',
    title: 'Robots',
    description: 'End-to-end robot design, deployment, and support tailored to your operations.',
  },
] as const

export const webDevelopmentPackages = [
  {
    id: 'beginner',
    name: 'Beginner',
    price: 150,
    currency: 'AZN',
    description: 'A focused single-page website to establish your online presence quickly.',
    features: [
      '1 page website',
      'Responsive design for all devices',
      'Contact form',
    ],
    highlighted: false,
  },
  {
    id: 'standard',
    name: 'Standard',
    price: 400,
    currency: 'AZN',
    description: 'A complete business website with admin tools and professional standard design.',
    features: [
      '5–7 pages',
      'Responsive design for all devices',
      'Admin panel',
      'Standard design',
      'Contact form',
    ],
    highlighted: true,
  },
  {
    id: 'premium',
    name: 'Premium',
    price: 600,
    currency: 'AZN',
    description: 'A full-scale web platform with premium design, integrations, and ongoing support.',
    features: [
      '10+ pages',
      'Responsive design for all devices',
      'Admin panel',
      'Premium design',
      'Contact form',
      'Technical support',
      'API integration',
    ],
    highlighted: false,
  },
] as const

export const servicesIntro =
  'From websites and software to robotics and AI, AFIAP delivers end-to-end technology solutions for businesses and institutions across Azerbaijan and beyond.'

export const homeStats = [
  { value: '25+', label: 'Team Members' },
  { value: '12+', label: 'Awards Won' },
  { value: '150+', label: 'Successful Projects' },
] as const

export const aboutIntro =
  'AFIAP is a technology company that helps businesses grow through professional web development, robotics, AI solutions, and custom software. We combine technical excellence with a clear, trustworthy brand to deliver results that matter.'

export const aboutStory = [
  'Founded with a mission to make advanced technology accessible, AFIAP combines web development, robotics, AI, and programming expertise under one roof. Our team delivers polished, trustworthy solutions that help businesses grow with confidence.',
  'From startups to established enterprises, we partner with clients across industries to design, build, and maintain systems that perform at scale. Every project is guided by clear communication, reliable delivery, and a focus on long-term value.',
  'Based in Baku, Azerbaijan, AFIAP serves as the country\'s first IT assistance platform — connecting businesses and institutions with the technology expertise they need to compete and innovate.',
] as const

export const aboutValues = [
  {
    title: 'Professional excellence',
    description: 'We deliver polished, reliable solutions built to professional standards across every engagement.',
  },
  {
    title: 'Client-focused partnership',
    description: 'We work closely with clients to understand their goals and deliver results that last.',
  },
  {
    title: 'Innovation with purpose',
    description: 'We apply web, robotics, and AI where they create real, measurable business value.',
  },
  {
    title: 'Transparency & trust',
    description: 'Clear communication, honest timelines, and dependable support are at the core of how we work.',
  },
] as const

export const mission = {
  title: 'Our Mission',
  description:
    'To empower businesses worldwide with innovative technology — making advanced digital tools accessible, reliable, and built for long-term success.',
  points: [
    'Deliver solutions that are scalable and future-ready',
    'Build lasting partnerships based on trust and transparency',
    'Push the boundaries of web, robotics, and AI for our clients',
  ],
} as const

export const partnerLogos = [
  {
    name: 'ASAN Service',
    logo: ASANService,
    website: 'https://asan.gov.az',
  },
  {
    name: 'ADNSU — Azerbaijan State Oil and Industry University',
    logo: adnsuLogo,
    website: 'https://asoiu.edu.az',
  },
  {
    name: 'AIM — Azerbaijan Innovation Center',
    logo: aimLogo,
    website: 'https://idda.az',
  },
  {
    name: 'YVA — Your Visa Assistance',
    logo: yvaLogo,
    website: 'https://yourvisaassistance.com',
  },
  {
    name:'iWISE ',
    logo:'https://iwise.org/wp-content/uploads/2022/10/iwise-logo-200x125-1-1.png',
    website: 'https://iwise.org',
  },
  {
    name:'RS-Media Team',
    logo:'data:image/png;base64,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',
    website:'https://rsmediateam.com'
  }
] as const

export const contactInfo = {
  email: 'firstitassistance@gmail.com',
  phone: '+994 77 626 68 58',
  location: 'Baku, Azerbaijan',
  hours: 'Monday – Friday, 9:00 – 18:00 (GMT+4)',
  responseTime: 'We typically respond within one business day.',
} as const

export const stats = [
  { value: '150+', label: 'Projects delivered' },
  { value: '40+', label: 'Global partners' },
  { value: '98%', label: 'Client satisfaction' },
  { value: '24/7', label: 'Support coverage' },
] as const

export const testimonials = [
  {
    quote: 'AFIAP transformed our online presence. Professional, responsive, and delivered on time.',
    author: 'Sarah Mitchell',
    role: 'CEO, TechFlow Inc.',
  },
  {
    quote: 'Their robotics team helped us automate key processes and cut operational costs by 30%.',
    author: 'James Chen',
    role: 'Operations Director, AutoCore',
  },
  {
    quote: 'The AI assistance platform they built has become essential to our daily workflow.',
    author: 'Elena Rodriguez',
    role: 'Product Lead, DataSync',
  },
] as const

export const teamGroups = [
  {
    id: 'head-team',
    title: 'Head Team',
    description: 'Leadership guiding AFIAP’s vision, strategy, and long-term growth.',
    members: [
      {
        name: 'Ilham Shabanov',
        role: 'Founder & CEO of AFIAP',
        bio: 'Leads AFIAP’s mission to deliver professional IT assistance across Azerbaijan and beyond.',
      },
      {
        name: 'Leyla Hasanova',
        role: 'Chief Technology Officer',
        bio: 'Sets technical direction across web, robotics, and AI platforms for clients and products.',
      },
      {
        name: 'Orkhan Aliyev',
        role: 'Chief Operations Officer',
        bio: 'Oversees operations, partnerships, and delivery excellence across all service lines.',
      },
    ],
  },
  {
    id: 'robotics-team',
    title: 'Robotics Team',
    description: 'Engineers designing, building, and preparing robots for projects and competitions.',
    members: [
      {
        name: 'Kamran Valiyev',
        role: 'Robotics Team Lead',
        bio: 'Leads robot design, prototyping, and preparation for national and international events.',
      },
      {
        name: 'Gunel Abbasova',
        role: 'Electronics Engineer',
        bio: 'Works with sensors, motor control, and embedded systems for autonomous robots.',
      },
      {
        name: 'Rustam Jafarov',
        role: 'Mechanical Engineer',
        bio: 'Designs chassis, mechanisms, and durable structures for competition robots.',
      },
      {
        name: 'Aysel Karimova',
        role: 'Robotics Programmer',
        bio: 'Writes control software and logic for autonomous and semi-autonomous robot systems.',
      },
    ],
  },
  {
    id: 'pr-team',
    title: 'PR Team',
    description: 'Building AFIAP’s reputation through partnerships, communications, and public presence.',
    members: [
      {
        name: 'Samira Rahimli',
        role: 'PR Team Lead',
        bio: 'Leads public relations strategy, brand messaging, and external communications.',
      },
      {
        name: 'Farid Nasirov',
        role: 'Communications Specialist',
        bio: 'Crafts press materials, announcements, and messaging for events and partnerships.',
      },
      {
        name: 'Dilara Mammadova',
        role: 'Partnerships Coordinator',
        bio: 'Manages institutional partnerships and collaborative outreach initiatives.',
      },
    ],
  },
  {
    id: 'hr-team',
    title: 'HR Team',
    description: 'Supporting people operations, recruitment, and team development across AFIAP.',
    members: [
      {
        name: 'Sevinj Quliyeva',
        role: 'HR Manager',
        bio: 'Manages hiring, onboarding, and employee experience across all departments.',
      },
      {
        name: 'Anar Suleymanov',
        role: 'Talent Acquisition Specialist',
        bio: 'Sources and recruits skilled professionals for technical and operational roles.',
      },
      {
        name: 'Nigar Huseynova',
        role: 'People Operations Specialist',
        bio: 'Supports internal processes, team engagement, and organizational culture.',
      },
    ],
  },
  {
    id: 'it-team',
    title: 'IT Team',
    description: 'Building and maintaining websites, software systems, and digital infrastructure.',
    members: [
      {
        name: 'Tural Ismayilov',
        role: 'IT Team Lead',
        bio: 'Leads software architecture, delivery quality, and technical project execution.',
      },
      {
        name: 'Emil Guliyev',
        role: 'Full-Stack Developer',
        bio: 'Develops frontend and backend systems for client platforms and internal tools.',
      },
      {
        name: 'Nargiz Hasanova',
        role: 'Frontend Developer',
        bio: 'Creates responsive, accessible interfaces with modern web technologies.',
      },
      {
        name: 'Elvin Mammadli',
        role: 'Systems & Support Engineer',
        bio: 'Maintains infrastructure, deployments, and technical support for AFIAP systems.',
      },
    ],
  },
  {
    id: 'media-team',
    title: 'Media Team',
    description: 'Creating visual content, social media, and storytelling that represent AFIAP online.',
    members: [
      {
        name: 'Laman Isgandarova',
        role: 'Media Team Lead',
        bio: 'Leads content strategy, brand visuals, and multi-channel media campaigns.',
      },
      {
        name: 'Gunay Aliyeva',
        role: 'Content Creator',
        bio: 'Produces engaging written and visual content for AFIAP services and events.',
      },
      {
        name: 'Rashad Mammadov',
        role: 'Video & Design Specialist',
        bio: 'Creates video, graphics, and design assets that strengthen AFIAP’s brand presence.',
      },
    ],
  },
] as const

export const teamStats = {
  teams: teamGroups.length,
  members: teamGroups.reduce((total, group) => total + group.members.length, 0),
} as const

export const team = teamGroups.flatMap((group) =>
  group.members.map((member) => ({ ...member })),
)

export const faqs = [
  {
    question: 'What is AFIAP?',
    answer: 'AFIAP is Azerbaijan\'s first IT assistance platform. We help businesses and institutions with web development, robotics, AI solutions, programming, and custom software.',
  },
  {
    question: 'What services does AFIAP offer?',
    answer: 'We provide web development, robotics, AI assistance, programming, and custom robot solutions for businesses of all sizes.',
  },
  {
    question: 'How long does a typical project take?',
    answer: 'Timelines vary by scope. A standard website takes 4–8 weeks; larger robotics or AI projects are scoped individually during consultation.',
  },
  {
    question: 'Do you work with international clients?',
    answer: 'Yes. AFIAP serves clients worldwide with remote collaboration, multilingual support, and flexible time-zone coverage.',
  },
  {
    question: 'Do you provide support after project delivery?',
    answer: 'Yes. We offer ongoing maintenance and support options so your systems stay secure, up to date, and running smoothly.',
  },
  {
    question: 'How do I get started?',
    answer: 'Create an account, reach out via our contact page, or schedule a free consultation. We respond within one business day.',
  },
] as const

export const partners = [
  'Microsoft', 'AWS', 'Google Cloud', 'NVIDIA', 'Unity', 'Arduino',
] as const

export const reviews = [
  { rating: 5, text: 'Outstanding quality and communication throughout the project.', author: 'Michael T.' },
  { rating: 5, text: 'Best development partner we have worked with. Highly recommend.', author: 'Lisa K.' },
  { rating: 5, text: 'Professional team that truly understands modern technology.', author: 'Robert H.' },
  { rating: 4, text: 'Great results on our automation project. Will hire again.', author: 'Anna P.' },
] as const
