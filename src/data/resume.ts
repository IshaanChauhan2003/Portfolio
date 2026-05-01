export const profile = {
  name: 'Ishaan Chauhan',
  title: 'Frontend Developer + Basic Backend',
  role: 'React.js and React Native Developer',
  location: 'Punjab, India',
  email: 'chauhanishaan597@gmail.com',
  phone: '8837557519',
  github: 'https://github.com/IshaanChauhan2003',
  linkedin: 'https://www.linkedin.com/in/ishaan-chauhan-1949332b3/',
  availability: 'Open to opportunities'
} as const;

export const education = [
  {
    degree: 'Master of Computer Applications (MCA)',
    institution: 'Lovely Professional University',
    location: 'Phagwara, Punjab',
    duration: '2025 - Present'
  },
  {
    degree: 'Bachelor of Computer Applications (BCA)',
    institution: 'Lyallpur Khalsa College',
    location: 'Jalandhar, Punjab',
    duration: '2022 - 2025'
  }
] as const;

export const skills = {
  programmingLanguages: ['HTML', 'CSS', 'JavaScript', 'Python'],
  frontendDevelopment: ['React.js', 'React Native', 'Expo'],
  backendDevelopment: ['Node.js', 'Express.js', 'MongoDB', 'Django', 'Flask'],
  toolsAndTechnologies: [
    'GitHub',
    'Firebase Notifications',
    'Expo Notifications',
    'Razorpay',
    'RazorpayX',
    'AWS',
    'Postman',
    'Agora',
    'Socket.io'
  ]
} as const;

export const experience = [
  {
    role: 'Frontend Developer + Basic Backend',
    company: 'Single Mind InfoTech',
    duration: 'June 2024 - Present',
    highlights: [
      'Developed responsive web applications and admin panels using React.js.',
      'Built mobile applications using React Native and Expo.',
      'Worked on loan application, travel and tourism, and social media apps.',
      'Developed a KYC verification module with live audio/video and real-time socket integration.',
      'Integrated Razorpay payment gateway across multiple applications.',
      'Worked with backend APIs using Node.js, Express.js, and MongoDB.',
      'Improved UI/UX and optimized application performance.'
    ]
  }
] as const;

export const projects = [
  {
    name: 'Loan Application Mobile App',
    variableName: 'LoanApplicationMobileApp',
    description: 'Worked on loan flow, KYC verification, document upload, and payment integration.',
    technologies: ['React Native', 'Expo', 'Node.js', 'MongoDB', 'Razorpay'],
    category: 'Mobile App'
  },
  {
    name: 'Travel & Tourism App',
    variableName: 'TravelTourismApp',
    description: 'Developed mobile UI and travel features using React Native and Expo.',
    technologies: ['React Native', 'Expo', 'JavaScript'],
    category: 'Mobile App'
  },
  {
    name: 'Social Media App (Frontend)',
    variableName: 'SocialMediaFrontend',
    description: 'Built responsive UI components and screens for a social media product.',
    technologies: ['React.js', 'React Native', 'CSS'],
    category: 'Frontend'
  },
  {
    name: 'KYC Live Verification Module',
    variableName: 'KYCLiveVerificationModule',
    description: 'Implemented real-time video/audio verification with live socket integration.',
    technologies: ['Agora', 'Socket.io', 'React Native', 'Node.js'],
    category: 'Feature Module'
  },
  {
    name: 'Razorpay Payment Integration',
    variableName: 'RazorpayPaymentIntegration',
    description: 'Integrated secure Razorpay payment flows for application transactions.',
    technologies: ['Razorpay', 'RazorpayX', 'Node.js', 'Express.js'],
    category: 'Payments'
  },
  {
    name: 'Internal Admin Panels',
    variableName: 'InternalAdminPanels',
    description: 'Developed dashboards and management systems for internal operations.',
    technologies: ['React.js', 'Node.js', 'Express.js', 'MongoDB'],
    category: 'Dashboard'
  },
  {
    name: 'Company Websites (React.js)',
    variableName: 'CompanyWebsitesReact',
    description: 'Built responsive business websites with React.js.',
    technologies: ['React.js', 'HTML', 'CSS', 'JavaScript'],
    category: 'Website'
  },
  {
    name: 'Web Scraping Tool',
    variableName: 'WebScrapingTool',
    description: 'Automated data extraction from websites using Python and Selenium.',
    technologies: ['Python', 'Selenium'],
    category: 'Automation'
  }
] as const;

export const resumeText = [
  profile.name,
  '',
  `Email: ${profile.email}`,
  `Phone: ${profile.phone}`,
  `GitHub: ${profile.github}`,
  `LinkedIn: ${profile.linkedin}`,
  '',
  'Education',
  ...education.map((item) => `${item.degree} - ${item.institution}, ${item.location} (${item.duration})`),
  '',
  'Technical Skills',
  `Programming Languages: ${skills.programmingLanguages.join(', ')}`,
  `Frontend Development: ${skills.frontendDevelopment.join(', ')}`,
  `Backend Development: ${skills.backendDevelopment.join(', ')}`,
  `Tools & Technologies: ${skills.toolsAndTechnologies.join(', ')}`,
  '',
  'Work Experience',
  ...experience.flatMap((item) => [
    `${item.role} - ${item.company}`,
    item.duration,
    ...item.highlights.map((highlight) => `- ${highlight}`)
  ]),
  '',
  'Projects',
  ...projects.flatMap((project) => [
    project.name,
    `- ${project.description}`,
    `- Technologies: ${project.technologies.join(', ')}`
  ])
].join('\n');
