export const profile = {
  name: 'Shruti Patil',
  role: 'Java Full Stack Developer',
  qualification: 'Computer Science and Engineering Graduate',
  location: 'Bengaluru, Karnataka, India',
  email: 'shrutipatil6599@gmail.com',
  linkedin: 'https://www.linkedin.com/in/shruti-patil1204/',
  github: 'https://github.com/Shruti-Patil04',
  repositories: 'https://github.com/Shruti-Patil04?tab=repositories',
  portfolioRepository: 'https://github.com/Shruti-Patil04/Shruti-3D-Portfolio',
  resume: '/resume.pdf',
  resumeName: 'Shruti_Patil_Resume.pdf',
  tagline:
    'Building reliable, responsive, and user-friendly software solutions using modern web technologies.',
  about: [
    'I am a Computer Science and Engineering graduate with hands-on experience in Java Full Stack Development, backend development, RESTful APIs, database integration, and responsive web application development.',
    'During my internship at Palle Technologies, I worked on an Employee Management System using React.js, Spring Boot, and MySQL, gaining practical experience in authentication, business logic, API development, and database management.',
    'My projects also include Wanderlust, a full-stack rental property listing platform, and Multi-Disease Detection, a collaborative academic project integrating machine learning and web development.',
    'I am interested in building reliable software solutions, improving my technical skills, and contributing to meaningful software development projects.',
  ],
}

export const navItems = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'contact', label: 'Contact' },
]

export const typingTitles = [
  'Java Full Stack Developer',
  'Software Developer',
  'Backend Developer',
  'Computer Science Graduate',
]

export const highlights = [
  { value: '9.29/10', label: 'CGPA' },
  { value: '3', label: 'Projects' },
  { value: '5 Months', label: 'of Internship' },
  { value: '4', label: 'Certifications' },
]

export const skillGroups = [
  { title: 'Programming Languages', items: ['Java', 'JavaScript', 'SQL'] },
  {
    title: 'Backend Technologies',
    items: ['Spring Boot', 'Hibernate', 'JDBC', 'JPA', 'Java EE', 'Servlets', 'JSP', 'RESTful APIs'],
  },
  { title: 'Frontend Technologies', items: ['HTML', 'CSS', 'React.js'] },
  { title: 'Databases', items: ['MySQL', 'MongoDB'] },
  {
    title: 'Tools and Technologies',
    items: ['Git', 'GitHub', 'Postman', 'Maven', 'Apache Tomcat', 'AWS (Basic)'],
  },
  {
    title: 'IDEs',
    items: ['Eclipse', 'IntelliJ IDEA', 'Spring Tool Suite', 'Visual Studio Code'],
  },
  {
    title: 'Soft Skills',
    items: ['Problem-solving', 'Teamwork', 'Communication', 'Time Management', 'Adaptability', 'Quick Learning'],
  },
]

export const experience = [
  {
    role: 'Java Full Stack Intern',
    company: 'Palle Technologies',
    period: 'January 2026 – May 2026',
    location: 'Bengaluru, Karnataka',
    points: [
      'Developed web application modules using Java, Spring Boot, and MySQL.',
      'Designed and tested RESTful APIs for backend functionality and application integration.',
      'Applied object-oriented programming concepts and database connectivity to implement application features.',
      'Used Git for version control, debugging, and collaborative development.',
    ],
  },
]

export const projects = [
  {
    title: 'Employee Management System',
    category: 'Java Full Stack Development',
    projectType: 'Internship Project',
    period: 'January 2026 – April 2026',
    cardDescription: 'A centralized employee and payroll management application with role-based authentication, department management, salary processing, and leave approval workflows.',
    cardStack: ['Java', 'Spring Boot', 'React.js', 'MySQL'],
    summary:
      'Developed a full-stack employee management application using React.js, Spring Boot, and MySQL to manage employee information and organizational operations.',
    stack: ['Java', 'React.js', 'Spring Boot', 'MySQL', 'Hibernate', 'JPA', 'JWT', 'Postman'],
    features: [
      'Employee management',
      'Department management',
      'Payroll management',
      'Leave management',
      'RESTful API development',
      'JWT authentication',
      'Role-based access control',
      'Database integration using Hibernate and JPA',
    ],
    overview: 'A centralized full-stack platform for employee records, departments, job roles, payroll processing, leave requests, and employee profiles.',
    problem: 'Traditional employee management using spreadsheets and paperwork is time-consuming and prone to duplication and salary calculation errors.',
    solution: 'A centralized authenticated web platform that digitizes employee records, payroll processing, departmental operations, and leave management.',
    modules: ['Authentication', 'Admin Dashboard', 'Employee Management', 'Department Management', 'Job Roles', 'Payroll', 'Leave Management', 'Employee Dashboard'],
    architecture: 'React.js + Bootstrap → RESTful APIs → Spring Boot, Spring Security and JWT → Hibernate/JPA → MySQL',
    sourceLinks: [
      {
        label: 'Frontend',
        url: 'https://github.com/Shruti-Patil04/Employee-Payroll-Management-System-Frontend',
        icon: 'github',
      },
      {
        label: 'Backend',
        url: 'https://github.com/Shruti-Patil04/Employee-Payroll-Management-System-Backend',
        icon: 'github',
      },
    ],
    live: null,
    illustration: 'dashboard',
  },
  {
    title: 'Wanderlust',
    category: 'Full Stack Web Development',
    projectType: 'Full Stack Project',
    period: 'January 2025 – June 2025',
    cardDescription: 'A rental property listing platform with interactive maps, user authentication, property management, reviews, ratings, and cloud image storage.',
    cardStack: ['Node.js', 'Express.js', 'MongoDB', 'MapBox'],
    summary:
      'Developed a full-stack web application for rental property listing and browsing.',
    stack: ['Node.js', 'Express.js', 'MongoDB', 'MapBox API', 'HTML', 'CSS', 'JavaScript'],
    features: [
      'Rental property listing and browsing',
      'Interactive maps using MapBox API',
      'Property location visualization',
      'User authentication',
      'Reviews and ratings',
      'MVC architecture',
      'Deployment using Render and MongoDB Atlas',
    ],
    overview: 'A rental property listing platform where users can browse, list, review, and rate properties, with interactive maps and cloud image storage.',
    problem: 'Users need a centralized platform to discover rental properties, understand locations, and share reviews and ratings.',
    solution: 'A property discovery platform integrating listings, authentication, MapBox location services, reviews, and cloud-hosted data.',
    modules: ['Authentication', 'Property Listings', 'Image Uploads', 'Interactive Maps', 'Reviews and Ratings', 'Owner Authorization', 'Input Validation'],
    architecture: 'EJS/HTML/CSS/JavaScript → Express routes → Controllers/Middleware → Mongoose → MongoDB Atlas',
    sourceLinks: [
      {
        label: 'Source Code',
        url: 'https://github.com/Shruti-Patil04/wanderlust',
        icon: 'github',
      },
    ],
    live: null,
    illustration: 'travel',
  },
  {
    title: 'Multi-Disease Detection – HealthCure AI',
    category: 'AI and Machine Learning',
    projectType: 'Major Academic Team Project',
    period: 'August 2025 – January 2026',
    cardDescription: 'An academic team project integrating seven disease prediction modules using CNN and Random Forest models, with an AI chatbot, prediction history, and PDF reporting.',
    cardStack: ['Python', 'Flask', 'TensorFlow', 'Scikit-learn'],
    summary:
      'Developed a web-based disease detection application using Python, Flask, and machine learning.',
    stack: ['Python', 'Flask', 'TensorFlow', 'Scikit-learn', 'SQLite'],
    features: [
      'Disease prediction using machine learning',
      'Medical image upload functionality',
      'Prediction functionality',
      'Backend API integration',
      'SQLite database',
      'Responsive user interface',
    ],
    overview: 'An AI-powered web application integrating machine learning and deep learning models to predict seven diseases using medical images and structured clinical data.',
    problem: 'Many disease prediction applications focus on a single disease or one type of medical data.',
    solution: 'A centralized Flask application combining CNN image predictions and Random Forest clinical-data predictions.',
    modules: ['Authentication', 'Seven Prediction Modules', 'Image Processing', 'Clinical Data Processing', 'Prediction History', 'PDF Reports', 'AI Chatbot'],
    architecture: 'Flask dashboard → Image/CNN path or clinical-data/Random Forest path → prediction result → SQLite → history/PDF',
    sourceLinks: [
      {
        label: 'Source Code',
        url: 'https://github.com/Shruti-Patil04/Multi_Disease_Detection',
        icon: 'github',
      },
    ],
    live: null,
    illustration: 'healthcare',
  },
]

export const education = [
  {
    degree: 'Bachelor of Engineering',
    field: 'Computer Science and Engineering',
    school: 'KLE College of Engineering and Technology, Chikodi',
    period: 'December 2022 – July 2026',
    detail: 'CGPA: 9.29/10',
  },
  {
    degree: 'Pre-University Course (PCMB)',
    field: 'Science',
    school: 'KLE Independent PU College, Chikodi',
    period: 'June 2020 – April 2022',
    detail: 'Percentage: 92%',
  },
  {
    degree: 'Secondary School Leaving Certificate (SSLC)',
    field: '',
    school: 'Karnataka Public School, Kerur',
    period: 'June 2019 – March 2020',
    detail: 'Percentage: 93%',
  },
]

export const certifications = [
  {
    title: 'Java Full Stack Development',
    issuer: 'Palle Technologies',
  },
  {
    title: 'Alpha – Data Structures & Algorithms with Java',
    issuer: 'Apna College',
  },
  {
    title: 'Delta – Full Stack Web Development',
    issuer: 'Apna College',
  },
  {
    title: 'Git & GitHub Training Program',
    issuer: 'ExcelR Solutions',
  },
]
