export const profile = {
  name: 'Priyanshu Raj',
  tagline: 'Building intelligent solutions through code, research, and innovation.',
  title: 'Full Stack Developer & IEEE Researcher',
  subtitle: 'B.Tech ECE · KIIT Bhubaneswar · CGPA 8.76',
  bio: "I'm a B.Tech Electronics and Computer Science student at KIIT with hands-on experience in full-stack web development, machine learning, and enterprise application development. IEEE-published researcher and SAP Certified Backend Developer — I love transforming ideas into impactful, production-ready solutions.",
  email: 'priyanshuyadav5508@gmail.com',
  phone: '+91 7856923246',
  location: 'Jharkhand, India',
  domain: 'rajpriyanshu.in',
  resume: '/Resume_Priyanshu_Raj.pdf',
  links: {
    github: 'https://github.com/PriyanshuRaj5508',
    linkedin: 'https://www.linkedin.com/in/priyanshu-raj-4522022b0/',
    leetcode: 'https://leetcode.com/u/PriyanshuRaj0326/',      // Update with actual URL
    gfg: 'https://www.geeksforgeeks.org/profile/priyanshuyuunh', // Update with actual URL
  },
}

export const stats = [
  { value: '8.76', label: 'CGPA at KIIT', icon: '🎓', color: 'cyan' },
  { value: 'IEEE', label: 'Published Researcher', icon: '📄', color: 'pink' },
  { value: 'SAP', label: 'Certified Developer', icon: '☁️', color: 'purple' },
  { value: 'MERN', label: 'Full Stack Intern', icon: '💼', color: 'green' },
]

export const skills = [
  {
    category: 'Frontend',
    icon: '🖥️',
    color: 'purple',
    items: ['React.js', 'HTML5', 'CSS3', 'JavaScript', 'Tailwind CSS'],
  },
  {
    category: 'Backend',
    icon: '⚙️',
    color: 'cyan',
    items: ['Node.js', 'Express.js', 'REST APIs', 'Mongoose', 'Nodemailer', 'Socket.IO'],
  },
  {
    category: 'AI / ML',
    icon: '🤖',
    color: 'pink',
    items: ['Python', 'WEKA', 'SHAP', 'PSO', 'CFS', 'Feature Selection'],
  },
  {
    category: 'Enterprise & Cloud',
    icon: '☁️',
    color: 'cyan',
    items: ['SAP CAP', 'SAP BTP', 'AWS', 'Docker'],
  },
  {
    category: 'Databases',
    icon: '💾',
    color: 'green',
    items: ['MongoDB', 'MySQL', 'Postman', 'Git', 'VS Code'],
  },
  {
    category: 'Languages',
    icon: '🧩',
    color: 'amber',
    items: ['JavaScript', 'Java', 'Python', 'C++', 'C'],
  },
]

export const experience = [
  {
    role: 'Full Stack Development Intern',
    org: 'ASD',
    period: 'May 2025 – July 2025',
    type: 'Internship',
    typeColor: 'green',
    dotColor: '#10b981',
    bullets: [
      'Developed BookMania — a MERN-based library management system with QR-based book tracking and automated email notifications.',
      'Implemented search filters and an analytics dashboard using MongoDB, Express.js, React.js, and Node.js.',
      'Strengthened full-stack development and REST API integration skills over an 8-week intensive internship.',
    ],
  },
  {
    role: 'ML Researcher — Healthcare AI',
    org: 'KIIT University · IEEE OITS Conference 2025',
    period: '2024 – 2025',
    type: 'Research',
    typeColor: 'pink',
    dotColor: '#ec4899',
    bullets: [
      'Developed a breast cancer clinical decision support system using PSO and CFS feature selection.',
      'Compared multiple ML classification algorithms for optimal diagnostic accuracy.',
      'Applied SHAP explainability framework for transparent model interpretation.',
      'Paper accepted and published at IEEE OITS International Conference, 2025.',
    ],
  },
  {
    role: 'B.Tech – Electronics & Computer Science Engineering',
    org: 'Kalinga Institute of Industrial Technology (KIIT), Bhubaneswar · CGPA: 8.76',
    period: '2023 – 2027',
    type: 'Education',
    typeColor: 'cyan',
    dotColor: '#06b6d4',
    bullets: [
      'Pursuing a rigorous ECE + CSE dual curriculum covering algorithms, OS, DBMS, and networks.',
      'Active in hackathons, coding contests, and interdisciplinary tech communities.',
      'Relevant coursework: DSA, DBMS, OS, Computer Networks, Software Engineering.',
    ],
  },
]

export const projects = [
  {
    name: 'BookMania — Library Management System',
    label: 'Internship Project',
    accent: 'cyan',
    description: 'Full-stack MERN application with QR-based book tracking, automated email notifications (Nodemailer), search filters, and an analytics dashboard. Built during an 8-week internship at ASD.',
    stack: ['MongoDB', 'Express.js', 'React.js', 'Node.js', 'Mongoose', 'Nodemailer', 'QR Code'],
    github: 'https://github.com/PriyanshuRaj5508/BookMania', // Update if different
    live: null,
    emoji: '📚',
    highlights: ['QR Book Tracking', 'Email Automation', 'Analytics Dashboard'],
  },
  {
    name: 'Breast Cancer Clinical Decision Support',
    label: 'IEEE Published · Research',
    accent: 'pink',
    description: 'ML-based clinical decision support system for breast cancer prediction. Used PSO and CFS feature selection, benchmarked multiple classification algorithms, and applied SHAP for explainability.',
    stack: ['Python', 'WEKA', 'SHAP', 'PSO', 'CFS', 'Pandas', 'NumPy'],
    github: 'https://github.com/PriyanshuRaj5508/breast-cancer-ml', // Update if different
    live: 'https://ieeexplore.ieee.org/document/11399867', // Replace with actual IEEE link
    emoji: '🧬',
    highlights: ['PSO Feature Selection', 'SHAP Explainability', 'IEEE Published'],
  },
  {
    name: 'Smart Shuttle Service',
    label: 'Minor Project',
    accent: 'purple',
    description: 'Campus shuttle management system with real-time GPS tracking and seat booking. Uses Socket.IO for live updates and MapLibre GL for interactive map rendering.',
    stack: ['React', 'Node.js', 'Socket.IO', 'MapLibre GL', 'Tailwind CSS'],
    github: 'https://github.com/PriyanshuRaj5508/smart-shuttle', // Update if different
    live: null,
    emoji: '🚌',
    highlights: ['Real-time GPS', 'Seat Booking', 'Live Map'],
  },
]

export const publication = {
  title: 'A Performance Evaluation of Machine Learning Algorithms for Breast Cancer Detection Using PSO and CFS Feature Selection',
  authors: 'Priyanshu Raj, et al.',
  venue: 'IEEE OITS International Conference',
  year: '2025',
  abstract: 'This paper presents a comparative performance evaluation of multiple machine learning classification algorithms applied to breast cancer detection. We employ Particle Swarm Optimization (PSO) and Correlation-based Feature Selection (CFS) to reduce dimensionality and improve model accuracy. SHAP (SHapley Additive exPlanations) values are further used to provide model interpretability, enabling clinicians to understand prediction rationale.',
  ieeeUrl: 'https://ieeexplore.ieee.org/document/11399867', // Replace with actual IEEE DOI/link
  citation: 'P. Raj et al., "A Performance Evaluation of Machine Learning Algorithms for Breast Cancer Detection Using PSO and CFS Feature Selection," IEEE OITS International Conference, 2025.',
  keywords: ['Machine Learning', 'Breast Cancer Detection', 'PSO', 'CFS', 'SHAP', 'Feature Selection'],
}

export const certifications = [
  {
    name: 'SAP Certified Backend Developer — SAP Cloud Application Programming Model (CAP)',
    issuer: 'SAP',
    icon: '☁️',
    tag: 'SAP',
    tagColor: 'cyan',
  },
  {
    name: 'AWS Academy — Data Engineering',
    issuer: 'Eduskills · AWS Academy',
    icon: '🗄️',
    tag: 'AWS',
    tagColor: 'amber',
  },
  {
    name: 'AI-ML Virtual Internship',
    issuer: 'Eduskills',
    icon: '🤖',
    tag: 'AI/ML',
    tagColor: 'purple',
  },
  {
    name: 'DevOps and Cloud Automation Virtual Internship',
    issuer: 'AICTE EduSkills',
    icon: '⚙️',
    tag: 'DevOps',
    tagColor: 'green',
  },
]

export const achievements = [
  { icon: '📄', title: 'IEEE Published Researcher', desc: 'Accepted at IEEE OITS International Conference 2025 for ML-based healthcare research.', color: 'pink' },
  { icon: '🏆', title: 'SAP Certified Developer', desc: 'Earned SAP Backend Developer certification in SAP Cloud Application Programming Model (CAP).', color: 'cyan' },
  { icon: '🎓', title: 'CGPA 8.76 at KIIT', desc: 'Maintaining a strong academic record in Electronics & Computer Science at KIIT Bhubaneswar.', color: 'purple' },
  { icon: '💼', title: 'Full Stack Internship', desc: 'Completed an 8-week full-stack development internship at ASD, delivering BookMania end-to-end.', color: 'green' },
  { icon: '☁️', title: 'AWS Data Engineering', desc: 'AWS Academy certified in Data Engineering through Eduskills professional development program.', color: 'amber' },
]

export const exploring = [
  { icon: '🧠', title: 'Artificial Intelligence', desc: 'Diving deeper into LLMs, transformer architectures, and applied AI for real-world decision systems.', color: 'pink' },
  { icon: '☁️', title: 'Cloud Computing', desc: 'Expanding AWS skills — serverless functions, cloud-native design, and multi-cloud architectures.', color: 'cyan' },
  { icon: '🏗️', title: 'System Design', desc: 'Studying distributed systems, scalability patterns, load balancing, and database sharding.', color: 'purple' },
  { icon: '⚙️', title: 'DevOps & CI/CD', desc: 'Automating deployments with GitHub Actions, Docker, Kubernetes, and infrastructure-as-code.', color: 'green' },
]

export const leadership = [
  {
    role: 'NSS Assistant Coordinator',
    org: 'KIIT University',
    period: '2024 – Present',
    icon: '🤝',
    color: 'purple',
    desc: 'Leading community service drives and social awareness programs. Coordinating NSS volunteers across campus initiatives and outreach events.',
  },
  {
    role: 'Volunteer',
    org: 'Rigel Foundation',
    period: '2023 – 2024',
    icon: '❤️',
    color: 'pink',
    desc: 'Worked on grassroots initiatives supporting underprivileged communities — education drives, resource distribution, and community outreach.',
  },
]

export const codingProfiles = [
  { name: 'GitHub', icon: '🐙', color: 'purple', url: 'https://github.com/PriyanshuRaj5508', handle: 'PriyanshuRaj5508', desc: 'Open source & projects' },
  { name: 'LeetCode', icon: '⚡', color: 'amber', url: 'https://leetcode.com/u/PriyanshuRaj0326/', handle: 'PriyanshuRaj5508', desc: 'DSA & problem solving' },
  { name: 'GeeksforGeeks', icon: '🟢', color: 'green', url: 'https://www.geeksforgeeks.org/profile/priyanshuyuunh', handle: 'PriyanshuRaj', desc: 'Algorithms & practice' },
  { name: 'LinkedIn', icon: '💼', color: 'cyan', url: 'https://www.linkedin.com/in/priyanshu-raj-4522022b0/', handle: 'priyanshu-raj', desc: 'Professional network' },
]

export const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Research', href: '#research' },
  { label: 'Contact', href: '#contact' },
]
