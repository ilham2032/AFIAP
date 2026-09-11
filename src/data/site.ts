import adnsuLogo from '../assets/partners/adnsu.png'
import aimLogo from '../assets/partners/aim.png'
import yvaLogo from '../assets/partners/yva.png'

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

export const learnIntro =
  'AFIAP Learn offers structured courses in web development, robotics, AI, and programming — designed for students, professionals, and institutions across Azerbaijan.'

export const learnCourses = [
  {
    title: 'Web Development Fundamentals',
    level: 'Beginner',
    duration: '6 weeks',
    description: 'Learn HTML, CSS, JavaScript, and modern web practices to build professional websites from scratch.',
  },
  {
    title: 'Introduction to Robotics',
    level: 'Intermediate',
    duration: '8 weeks',
    description: 'Explore robotics concepts, automation basics, and hands-on projects for real-world applications.',
  },
  {
    title: 'AI for Business',
    level: 'Beginner',
    duration: '4 weeks',
    description: 'Understand how AI tools can improve workflows, decision-making, and business efficiency.',
  },
  {
    title: 'Advanced Programming Patterns',
    level: 'Advanced',
    duration: '10 weeks',
    description: 'Master scalable code architecture, best practices, and advanced programming techniques.',
  },
] as const

export const learnBenefits = [
  {
    title: 'Expert-led content',
    description: 'Courses are built by AFIAP professionals with real industry experience.',
  },
  {
    title: 'Flexible learning',
    description: 'Study at your own pace with structured modules and practical exercises.',
  },
  {
    title: 'Career-focused skills',
    description: 'Gain knowledge aligned with modern technology jobs and business needs.',
  },
] as const

export const learnStats = [
  { value: '4+', label: 'Active courses' },
  { value: '500+', label: 'Students enrolled' },
  { value: '100%', label: 'Practical focus' },
] as const

export const learnSteps = [
  {
    title: 'Create account',
    description: 'Sign up for free and access your personal AFIAP Learn dashboard.',
  },
  {
    title: 'Choose a course',
    description: 'Pick from web development, robotics, AI, or programming tracks.',
  },
  {
    title: 'Learn & grow',
    description: 'Complete modules, practice projects, and build real-world skills.',
  },
] as const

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
    name: 'ADNSU — Azerbaijan State Oil and Industry University',
    logo: adnsuLogo,
  },
  {
    name: 'AIM — Azerbaijan Innovation Center',
    logo: aimLogo,
  },
  {
    name: 'YVA — Your Visa Assistance',
    logo: yvaLogo,
  },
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
        bio: 'Produces engaging written and visual content for AFIAP Learn, services, and events.',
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
