// Skills Section Logo's
import htmlLogo from './assets/tech_logo/html.png';
import cssLogo from './assets/tech_logo/css.png';
import javascriptLogo from './assets/tech_logo/javascript.png';
import reactjsLogo from './assets/tech_logo/reactjs.png';
import nextjsLogo from './assets/tech_logo/nextjs.png';
import tailwindcssLogo from './assets/tech_logo/tailwindcss.png';
import materialuiLogo from './assets/tech_logo/materialui.png';
import bootstrapLogo from './assets/tech_logo/bootstrap.png';
import reduxLogo from './assets/tech_logo/redux.png';
import nodejsLogo from './assets/tech_logo/nodejs.png';
import expressjsLogo from './assets/tech_logo/express.png';
import mysqlLogo from './assets/tech_logo/mysql.png';
import mongodbLogo from './assets/tech_logo/mongodb.png';
import postgreLogo from './assets/tech_logo/postgre.png';
import springbootLogo from './assets/tech_logo/springboot.png';
import cLogo from './assets/tech_logo/c.png';
import cppLogo from './assets/tech_logo/cpp.png';
import javaLogo from './assets/tech_logo/java.png';
import pythonLogo from './assets/tech_logo/python.png';
import gitLogo from './assets/tech_logo/git.png';
import githubLogo from './assets/tech_logo/github.png';
import vscodeLogo from './assets/tech_logo/vscode.png';
import postmanLogo from './assets/tech_logo/postman.png';
import mcLogo from './assets/tech_logo/mc.png';
import figmaLogo from './assets/tech_logo/figma.png';
import netlifyLogo from './assets/tech_logo/netlify.png';
import vercelLogo from './assets/tech_logo/vercel.png';


// Education Section Logo's
import iitbhuLogo from './assets/education_logo/iitbhuLogo.png';
import jnvLogo from './assets/education_logo/jnvLogo.png';

// Project Section Logo's
import smartRouteLogo from './assets/work_logo/Smart-route.png';
import easeAttendanceLogo from './assets/work_logo/EaseAttendance.png';
import spotifyCloneLogo from './assets/work_logo/Spotify-clone.png';
import quickshowLogo from './assets/work_logo/MovieBooking.png';


export const SkillsInfo = [
  {
    title: 'Languages',
    skills: [
      { name: 'JavaScript', logo: javascriptLogo },
      { name: 'C++', logo: cppLogo },
      { name: 'Python', logo: pythonLogo },
      { name: 'Java', logo: javaLogo },
      { name: 'HTML', logo: htmlLogo },
      { name: 'CSS', logo: cssLogo },
    ],
  },
  {
    title: 'Frontend',
    skills: [
      { name: 'React JS', logo: reactjsLogo },
      { name: 'Tailwind CSS', logo: tailwindcssLogo },
      { name: 'Redux', logo: reduxLogo },
    ],
  },
  {
    title: 'Backend',
    skills: [
      { name: 'Node JS', logo: nodejsLogo },
      { name: 'Express JS', logo: expressjsLogo },
      { name: 'Spring Boot', logo: springbootLogo },
    ],
  },
  {
    title: 'Databases',
    skills: [
      { name: 'MongoDB', logo: mongodbLogo },
      { name: 'PostgreSQL', logo: postgreLogo },
      { name: 'MySQL', logo: mysqlLogo },
    ],
  },
  {
    title: 'DevOps & Tools',
    skills: [
      { name: 'Git', logo: gitLogo },
      { name: 'GitHub', logo: githubLogo },
      { name: 'VS Code', logo: vscodeLogo },
      { name: 'Postman', logo: postmanLogo },
      { name: 'Vercel', logo: vercelLogo },
    ],
  },
];

  
  export const education = [
    {
      id: 0,
      img: iitbhuLogo, // replace with IIT BHU logo
      school: "Indian Institute of Technology (BHU), Varanasi",
      date: "Aug 2023 – May 2027",
      grade: "7.35 CGPA",
      desc: "Pursuing B.Tech in Electrical Engineering. Developed expertise in full-stack web development (React, Node.js, FastAPI) and competitive programming. Built scalable microservices and interactive web applications. Active participant in coding contests with LeetCode Peak Rating 1829 (Top 6.6%). Served as Creative Executive for Spardha (IIT BHU Sports Fest), managing logistics for a 20+ member team.",
      degree: "B.Tech (Electrical Engineering)",
    },
    {
      id: 1,
      img: jnvLogo, // replace with JNV logo
      school: "Jawahar Navodaya Vidyalaya, Lakhimpur Kheri",
      date: "Apr 2021 – Mar 2022",
      grade: "85.8 %",
      desc: "Completed Class XII (PCM with Computer Science). Served as School Captain, managing discipline and leading student initiatives. Learned Python and MySQL, and built beginner-level projects like a library management system. Organized and led academic and cultural activities, supporting both staff and students throughout the year.",
      degree: "CBSE (XII) – PCM with CS",
    },
    {
      id: 2,
      img: jnvLogo,
      school: "Jawahar Navodaya Vidyalaya, Lakhimpur Kheri",
      date: "Apr 2019 – Mar 2020",
      grade: "94 %",
      desc: "Completed Class X with distinction. Held the role of Class Captain and maintained classroom discipline. Achieved 3rd place in the state-level Cryptic Crossword Puzzle among 5,000+ participants, and represented the school at the Regional Science Congress where the project won the 'Best Project' award.",
      degree: "CBSE (X)",
    }
  ];
  
  
  export const projects = [
    {
      id: 0,
      title: "Distributed Ticket Booking System",
      description:
        "Engineered a high-concurrency backend supporting 1,000+ simultaneous requests with 99.9% uptime during stress testing. Implemented Redis Caching to cache frequently accessed seat data, reducing database read latency by 40%. Utilized Optimistic Locking in MongoDB to handle race conditions in seat booking, ensuring data integrity.",
      image: quickshowLogo,
      tags: ["Node.js", "Express", "MongoDB", "Redis"],
      github: "https://github.com/nem-web/MovieBooking",
      webapp: "https://quickshow-pi.vercel.app/",
    },
    {
      id: 1,
      title: "SmartRoute: Graph Algorithm Visualizer",
      description:
        "Developed an interactive tool for visualizing Dijkstra, BFS, and A* algorithms, aiding 30+ students in understanding complex data structures. Optimized React rendering performance using virtualization techniques to maintain 60 FPS on low-end hardware. Implemented custom step-through execution controls to improve debugging and user experience.",
      image: smartRouteLogo,
      tags: ["React.js", "Tailwind CSS", "Algorithms"],
      github: "https://github.com/nem-web/SmartRoute",
      webapp: "https://smartroute-nem.vercel.app/",
    },
    {
      id: 2,
      title: "Resume Analyser",
      description:
        "Developed a Resume Parsing engine that matches candidate profiles against Job Descriptions (JDs) using keyword-density scoring. Designed a normalized MySQL schema to efficiently store candidate metadata and parsing history.",
      image: easeAttendanceLogo,
      tags: ["Java", "Spring Boot", "MySQL", "Hibernate"],
      github: "https://github.com/nem-web",
      webapp: "#",
    }
  ];


export const experience = [
  {
    id: 0,
    role: "Lead Full-Stack Developer",
    company: "Apertre 3.0 (Smart Attendance Platform)",
    date: "Feb 2026 – Present",
    location: "Remote",
    desc: "Leading the development of a smart attendance platform using facial recognition technology.",
    skills: ["React.js", "FastAPI", "OAuth 2.0", "JWT", "GitHub Actions", "OpenCV", "MediaPipe"],
    responsibilities: [
      "Architected a full-stack React.js and FastAPI web application to automate classroom attendance using facial recognition (MediaPipe/OpenCV).",
      "Designed an interactive \"Attendance Forecast\" simulation tool using React state management, allowing students to calculate eligibility for finals.",
      "Built and integrated RESTful APIs for real-time dashboard analytics, displaying \"At-Risk\" alerts and subject-wise performance graphs.",
      "Implemented secure authentication using OAuth 2.0 (Google) and JWT, ensuring Role-Based Access Control (RBAC) for Teachers and Students.",
      "Established a CI/CD pipeline using GitHub Actions to automate testing and deployment, reducing manual merge conflicts by 40%."
    ]
  },
  {
    id: 1,
    role: "Open Source Contributor",
    company: "GirlScript Summer of Code (GSSOC)",
    date: "Aug 2025 – Oct 2025",
    location: "Remote",
    desc: "Contributed to open-source projects focused on backend optimization and UI improvements.",
    skills: ["React.js", "Backend APIs", "Documentation"],
    responsibilities: [
      "Collaborated with a distributed team to optimize backend API endpoints, successfully reducing response latency by 25%.",
      "Debugged and fixed critical UI issues in the chat module using React.js, improving the user experience for 100+ active users.",
      "Authored comprehensive API documentation and setup guides to streamline the onboarding process for new developers."
    ]
  }
];


export const achievements = [
  {
    id: 0,
    title: "LeetCode Achievement",
    description: "Peak Rating 1829 (Top 6.6%); Solved 500+ Data Structures & Algorithms problems.",
    icon: "🏆"
  },
  {
    id: 1,
    title: "ICPC 2025 Online Winter Challenge",
    description: "Ranked 345 globally in ICPC 2025 Online Winter Challenge (Codeforces).",
    icon: "🌍"
  },
  {
    id: 2,
    title: "LeetCode Weekly Contest 479",
    description: "Ranked 453 globally in LeetCode Weekly Contest 479.",
    icon: "⚡"
  },
  {
    id: 3,
    title: "CodeChef Rating",
    description: "2-Star Coder on CodeChef platform.",
    icon: "⭐"
  },
  {
    id: 4,
    title: "Leadership",
    description: "Creative Executive for Spardha (IIT BHU Sports Fest); managed logistics for a 20+ member team.",
    icon: "👥"
  }
];

  
