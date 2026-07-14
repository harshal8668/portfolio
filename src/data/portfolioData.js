export const personalInfo = {
  name: "Harshal Borkar",
  fullName: "Harshal Ranjeet Borkar",
  title: "Software Developer",
  subtitle: "Computer Science Graduate",
  location: "Pune, India",
  email: "harshalborkar.cs@gmail.com",
  phone: "+91 8668371109",
  summary:
    "M.Tech CSIS student with strong fundamentals in Python, Java, and web development technologies, with hands-on project experience in Machine Learning and IoT-based applications. Passionate about building scalable, secure, and user-centric software systems.",
  objective:
    "Actively seeking an entry-level Software Development role to contribute to innovative products, grow as an engineer, and build impactful technology solutions.",
  strengths: [
    "Problem-solving with data structures & algorithms",
    "Full-stack web development",
    "Machine Learning integration",
    "IoT system design & deployment",
    "Team leadership & collaboration",
    "Clean, maintainable code practices",
  ],
  passions: [
    "Building intelligent web applications",
    "Integrating ML models into real-world products",
    "Designing responsive, accessible interfaces",
    "Exploring cloud-native architectures",
    "Contributing to open-source projects",
  ],
  social: {
    github: "https://github.com/harshal8668",
    linkedin: "https://linkedin.com/in/harshal-borkar",
    email: "mailto:harshalborkar.cs@gmail.com",
    phone: "tel:+918668371109",
  },
  typingStrings: [
    "Software Developer",
    "Computer Science Graduate",
    "ML & IoT Enthusiast",
    "Full-Stack Engineer",
    "Problem Solver",
  ],
  languages: ["English", "Hindi", "Marathi"],
  hobbies: ["Swimming", "Travelling", "Hiking", "Trekking"],
  resumePath: "/assets/resume/Harshal_Borkar_Resume.pdf",
  profilepic: "/public/assets/images/Photo.jpg",
  introVideo: "/assets/videos/intro.mp4",
};

export const navLinks = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "education", label: "Education" },
  { id: "experience", label: "Experience" },
  { id: "resume", label: "Resume" },
  { id: "achievements", label: "Achievements" },
  { id: "contact", label: "Contact" },
];

export const skills = {
  "Programming Languages": [
    { name: "Python", level: 70, icon: "python" },
    { name: "Java", level: 60, icon: "java" },
    { name: "JavaScript", level: 60, icon: "javascript" },
    { name: "C / C++", level: 65, icon: "cplusplus" },
    { name: "SQL", level: 70, icon: "database" },
  ],
  Frontend: [
    { name: "HTML5", level: 80, icon: "html5" },
    { name: "CSS3", level: 75, icon: "css3" },
    { name: "React.js", level: 70, icon: "react" },
    { name: "Responsive Design", level: 65, icon: "layout" },
  ],
  Backend: [
    { name: "Flask", level: 30, icon: "flask" },
    { name: "PHP", level: 30, icon: "php" },
    { name: "REST APIs", level: 70, icon: "api" },
    { name: "Embedded C", level: 60, icon: "chip" },
  ],
  Databases: [
    { name: "MySQL", level: 70, icon: "mysql" },
    { name: "Postgres SQL", level: 70, icon: "postgres" },
    { name: "MongoDB", level: 60, icon: "mongodb" },
  ],
  // 'AI/ML': [
  //   { name: 'scikit-learn', level: 85, icon: 'brain' },
  //   { name: 'Data Preprocessing', level: 82, icon: 'data' },
  //   { name: 'Predictive Analytics', level: 80, icon: 'chart' },
  //   { name: 'Model Training', level: 83, icon: 'model' },
  // ],
  Cloud: [{ name: "Linux", level: 65, icon: "linux" }],
  DevOps: [
    { name: "Version Control", level: 80, icon: "branch" },
    { name: "Git", level: 80, icon: "git" },
    { name: "Debugging", level: 65, icon: "debug" },
  ],
  Tools: [
    { name: "VS Code", level: 80, icon: "vscode" },
    { name: "Cursor IDE", level: 75, icon: "cursor" },
    { name: "Visual Studio", level: 70, icon: "visualstudio" },
    { name: "Netbeans", level: 65, icon: "netbeans" },
    { name: "pgAdmin", level: 75, icon: "database" },
    { name: "GitHub", level: 80, icon: "github" },
    { name: "GitLab", level: 75, icon: "gitlab" },
    { name: "Postman", level: 70, icon: "postman" },
    { name: "Swagger", level: 60, icon: "swagger" },
    { name: "Vercel", level: 60, icon: "vercel" },
  ],
};

export const projects = [
  {
    id: "growmate",
    title: "Growmate – Crop Recommendation & Disease Detection",
    description:
      "ML-powered web application for intelligent crop recommendation and plant disease detection using supervised learning techniques.",
    image: "/assets/images/project-growmate.svg",
    techStack: ["Python", "Flask", "scikit-learn", "HTML", "CSS", "JavaScript"],
    features: [
      "Crop prediction using supervised ML models",
      "Plant disease detection from input data",
      "REST-based Flask backend integration",
      "Responsive frontend for real-time predictions",
      "Data preprocessing & model training pipeline",
    ],
    period: "Dec 2023 – Mar 2024",
    github: "https://github.com/harshalborkar/growmate",
    demo: "#",
    category: "Data Analytics & Machine Learning",
  },
  {
    id: "cold-storage",
    title: "IoT-Based Food Cold Storage Monitoring System",
    description:
      "IoT-enabled system for real-time monitoring and automated control of temperature and humidity in cold storage environments. Patent-pending system for comprehensive food cold storage monitoring, analysis, and environmental control automation.",
    image: "/assets/images/project-iot.svg",
    techStack: [
      "IoT",
      "Embedded Systems",
      "Web Dashboard",
      "Data Analytics",
      "Embedded C",
      "PHP",
      "MySQL",
      "HTML",
      "CSS",
      "JavaScript",
    ],
    features: [
      "Real-time sensor data monitoring",
      "Threshold-based automation logic",
      "Web dashboard for visualization",
      "Backend data storage with MySQL",
      "IoT device communication integration",
      "Patent filed with Indian Patent Office",
    ],
    period: "Sep 2023 – Jan 2024",
    github: "https://github.com/harshalborkar/cold-storage-iot",
    demo: "#",
    category: "Research, Innovation, IoT & Web Development",
  },
];

export const education = [
  {
    degree: "M.Tech in Computer Science & Information Security",
    college: "COEP Technological University",
    university: "COEP Technological University Pune",
    year: "Aug 2025 – Present",
    score: "CGPA: 9.35",
    honors: "GATE Score: 350/1000",
    achievements: ["Pursuing advanced CS & security specialization"],
  },
  {
    degree: "B.Tech in Computer Science & Engineering",
    college: "Yeshwantrao Chavan College of Engineering",
    university: "COEP Technological University, Pune",
    year: "July 2020 – May 2024",
    score: "CGPA: 7.97",
    honors: "Honors in Data Science (CGPA: 7.5)",
    achievements: ["Core subjects: DBMS, DSA, Computer Networks"],
  },
  {
    degree: "Class XII (HSC)",
    college: "Shivaji Science College",
    university: "Rashtrasant Tukdoji Maharaj Nagpur University",
    year: "2020",
    score: "80.62%",
    achievements: ["Science stream"],
  },
  {
    degree: "Class X (SSC)",
    college: "Shri Umiyashankar Narayanji High School",
    university: "Rashtrasant Tukdoji Maharaj Nagpur University",
    year: "2018",
    score: "91%",
    achievements: ["Academic excellence"],
  },
];

export const experience = [
  {
    company: "Edunet Foundation (TechSaksham)",
    role: "Data Science & ML Intern",
    period: "Jan 2024 – May 2024",
    location: "Remote",
    responsibilities: [
      "Developed and evaluated ML models in Python for predictive analytics",
      "Led a 5-member team to design and implement a data-driven project",
      "Integrated ML backend with web interface using Flask and JavaScript",
      "Performed data preprocessing, model building, and result interpretation",
      "Collaborated on requirement analysis and milestone delivery",
    ],
    technologies: [
      "Python",
      "Flask",
      "scikit-learn",
      "HTML",
      "CSS",
      "JavaScript",
    ],
  },
  {
    company: "V. S. Informatics Pvt. Ltd.",
    role: "Industrial IoT Trainee",
    period: "Oct 2023 – Feb 2024",
    location: "Nagpur, India",
    responsibilities: [
      "Developed IoT-based web system for real-time monitoring using Embedded C",
      "Integrated sensor data with SQL database and dashboard interface",
      "Implemented threshold-based automation for environmental control",
      "Assisted in backend development using PHP and SQL",
      "Participated in system testing, debugging, and deployment",
    ],
    technologies: [
      "Embedded C",
      "PHP",
      "MySQL",
      "HTML",
      "CSS",
      "JavaScript",
      "IoT",
    ],
  },
];

export const achievements = [
  {
    type: "Extra-curricular Activity",
    title: "Ramanujan Maths & Science Club",
    description: "Member-Volunteer promoting science and technology",
    date: "Feb 2026 – Present",
    icon: "volunteer",
  },
  {
    type: "Patent",
    title: "Food Cold Storage Monitoring & Analysis System",
    description:
      "Patent application filed with Indian Patent Office (Application No: 202421076292)",
    date: "Nov 2025",
    icon: "patent",
  },
  {
    type: "Exam",
    title: "GATE 2025",
    description: "Qualified with score of 350/1000",
    date: "Feb 2025",
    icon: "certificate",
  },
  {
    type: "Competition",
    title: "Microsoft Regional Showcase",
    description: "Presented project at Microsoft Regional Showcase event",
    date: "2024",
    icon: "trophy",
  },
  {
    type: "Hackathon",
    title: "Smackathon",
    description: "Participated in Smackathon hackathon event",
    date: "2024",
    icon: "hackathon",
  },
  {
    type: "Initiative",
    title: "Team Shiksham",
    description: "Collaborative educational initiative member",
    date: "2024",
    icon: "team",
  },
];

export const certifications = [
  { name: "Python Basics", authority: "Coursera" },
  { name: "Programming in C and C++", authority: "Disha Computer Institute" },
  { name: "Java Concepts", authority: "Infosys Springboard" },
];

export const floatingTechIcons = [
  "react",
  "python",
  "javascript",
  "java",
  "git",
  "html5",
  "css3",
  "flask",
  "mysql",
  "linux",
];
