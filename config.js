/**
 * PORTFOLIO CONFIGURATION
 * 
 * Edit this file to customize your portfolio details, social links,
 * coding profiles, experience, education, projects, and certificates.
 * All changes here will immediately reflect across the entire website.
 */

window.PORTFOLIO_CONFIG = {
  // General Info
  profile: {
    name: "Balaji Tellamekala",
    title: "Software Developer",
    location: "Hyderabad",
    email: "balajit7660@gmail.com",
    phone: "7660849386",
    avatar: "assets/images/profile.jpg", // Path to profile image
    resumeUrl: "assets/resume.pdf", // Path to resume PDF
    bio: "Aspiring software developer with a strong foundation in Java, Python, and web development (HTML, CSS), along with hands-on experience in MySQL and Git. Skilled in problem solving and building efficient, reliable applications. A quick learner with strong adaptability, teamwork, and time management abilities, seeking opportunities to apply technical skills and contribute to real-world software development projects."
  },

  // Social & Professional Links
  socials: {
    github: "https://github.com/balaji7660",
    linkedin: "https://www.linkedin.com/in/balaji-tellamekala",
    instagram: "https://instagram.com/Balaji", // Replace with your actual Instagram link
    email: "mailto:balajit7660@gmail.com"
  },

  // Career Statistics Counters (About Section)
  stats: {
    projectsCompleted: 6,
    certifications: 16,
    codingProblemsSolved: 450,
    technologiesLearned: 12
  },

  // Education Timeline
  education: [
    {
      degree: "B.Tech in Computer Science Engineering",
      institution: "Narsimha Reddy Engineering College",
      location: "Hyderabad",
      duration: "2023 - Present",
      gradeType: "CGPA",
      gradeValue: "8.7"
    },
    {
      degree: "Intermediate Education",
      institution: "Sri Chaitanya Junior College",
      location: "Vijayawada",
      duration: "2021 - 2023",
      gradeType: "CGPA",
      gradeValue: "9.2"
    }
  ],

  // Work Experience Timeline
  experience: [
    {
      role: "Java Full Stack Intern",
      company: "Infosys Springboard | Java, Spring Boot, MySql",
      duration: "10/2025 - 01/2026",
      location: "Hyderabad",
      responsibilities: [
        "Developed and maintained backend logic using Core Java and SQL, improving data processing efficiency by 30% and reducing query response time.",
        "Collaborated on frontend and backend components, participated in code reviews, and followed Agile practices, contributing to 15% improvement in overall team productivity."
      ]
    }
  ],

  // Skills Catalog
  skills: {
    programming: [
      { name: "Java", rating: 5 }, // rating out of 5 stars
      { name: "Python", rating: 4 },
      { name: "C", rating: 4 },
      { name: "HTML", rating: 4 },
      { name: "CSS", rating: 4 }
    ],
    database: [
      { name: "MySQL" }
    ],
    concepts: [
      { name: "Object Oriented Programming" },
      { name: "Data Structures & Algorithms" },
      { name: "SQL Database Design" },
      { name: "Agile Development" },
      { name: "Software Design Patterns" }
    ],
    tools: [
      { name: "Git & GitHub" },
      { name: "Visual Studio Code" },
      { name: "MySQL Workbench" }
    ]
  },

  // Coding Profiles Stats and Usernames (Dynamic fetch config)
  codingProfiles: {
    github: {
      username: "balaji7660",
      profileUrl: "https://github.com/balaji7660",
      stats: {
        repositories: 15,
        contributions: "320+",
        stars: 12
      }
    },
    leetcode: {
      username: "tellamekalabalaji",
      profileUrl: "https://leetcode.com/u/tellamekalabalaji/",
      stats: {
        solved: "250+",
        ranking: "Top 15%",
        badge: "50 Days Badge 2026"
      }
    },
    codechef: {
      username: "balaji05z0",
      profileUrl: "https://www.codechef.com/users/balaji05z0",
      stats: {
        rating: "1550",
        stars: "2 ★",
        division: "Div 3"
      }
    },
    hackerrank: {
      username: "23x01a05z01",
      profileUrl: "https://www.hackerrank.com/profile/23x01a05z01",
      stats: {
        badges: "5 Gold Badges",
        stars: "5 ★ in Java",
        points: "840 points"
      }
    },
    geeksforgeeks: {
      username: "balaji7660",
      profileUrl: "https://www.geeksforgeeks.org/profile/balaji7660",
      stats: {
        solved: "120+",
        score: "420",
        rank: "College Rank 8"
      }
    }
  },

  // Projects Grid (Featured Project gets a larger highlight card)
  projects: [
    {
      title: "Localised Service Booking App",
      description: "A comprehensive web application to book services like plumbers and electricians. Designed and deployed a user-friendly service booking website, enabling real-time requests and increasing user engagement.",
      technologies: ["Java", "Visual Studio", "MySQL Workbench"],
      image: "assets/project-images/service_booking.jpg",
      role: "Java Full Stack Developer",
      duration: "10/2025 - 01/2026",
      keyMetrics: [
        "Created a web application to book services like plumbers and electricians, improving booking efficiency by 35% and reducing manual effort significantly.",
        "Designed and deployed a user-friendly service booking website, enabling real-time requests and increasing user engagement by 40% with streamlined service selection."
      ],
      githubUrl: "https://github.com/balaji7660",
      liveUrl: "#",
      icon: "fa-house-chimney-crack",
      gradient: "linear-gradient(135deg, #1E3A8A, #1e3a8a)",
      portalLabel: "Service Connect Portal",
      tag: "Featured Java Full Stack App"
    },
    {
      title: "Movie Recommendation System",
      description: "An interactive web-based movie recommendation system that suggests movies based on user preferences and genre selection, powered by a live movies API with a clean modern responsive UI.",
      technologies: ["HTML", "CSS", "JavaScript", "REST API"],
      image: "assets/project-images/service_booking.jpg",
      role: "Frontend Developer",
      duration: "2026",
      keyMetrics: [
        "Built a responsive movie discovery interface with smart genre-based filtering.",
        "Integrated live movie data using an external API to provide real-time recommendations."
      ],
      githubUrl: "https://github.com/balaji7660/movie-recommendation",
      liveUrl: "https://balaji7660.github.io/movie-recommendation/",
      icon: "fa-film",
      gradient: "linear-gradient(135deg, #1E1B4B, #312e81)",
      portalLabel: "Movie Discovery Portal",
      tag: "Live Web App · JavaScript"
    },
    {
      title: "Spam Email Detection System",
      description: "A machine learning model that accurately classifies emails as spam or ham using Natural Language Processing (NLP) techniques and classification algorithms.",
      technologies: ["Python", "Scikit-learn", "Pandas", "NLP"],
      image: "assets/project-images/spam_detection.jpg",
      role: "Machine Learning Developer",
      duration: "2024",
      keyMetrics: [
        "Built and trained a Naive Bayes classifier achieving high accuracy on the test dataset.",
        "Implemented text preprocessing pipelines including tokenization, stop-word removal, and TF-IDF vectorization."
      ],
      githubUrl: "https://github.com/balaji7660",
      liveUrl: "#",
      icon: "fa-envelope-circle-check",
      gradient: "linear-gradient(135deg, #0f172a, #334155)",
      portalLabel: "Spam Filter AI",
      tag: "Machine Learning · Python"
    },
    {
      title: "Student Performance Analysis",
      description: "An interactive machine learning and web-based application designed to analyze and predict student academic performance based on historical data and study habits.",
      technologies: ["Python", "Jupyter Notebook", "Scikit-learn", "Pandas", "HTML", "CSS", "MySQL"],
      image: "assets/project-images/spam_detection.jpg",
      role: "Data Analyst & Developer",
      duration: "2026",
      keyMetrics: [
        "Built predictive models using Scikit-learn (Jupyter Notebook) to forecast student success and identify key risk factors.",
        "Designed an interactive web dashboard using HTML, CSS, and backend connectivity to display grade trends.",
        "Integrated MySQL database storage for student profiles, session logs, and test score histories."
      ],
      githubUrl: "https://github.com/balaji7660/Student-Performance-Analysis",
      liveUrl: "#",
      icon: "fa-graduation-cap",
      gradient: "linear-gradient(135deg, #064e3b, #065f46)",
      portalLabel: "Academic Predictor AI",
      tag: "Data Science · Jupyter & Python"
    }
  ],

  // Professional Certifications
  certifications: [
    {
      title: "Java Full Stack Certification",
      organization: "EduSkills Academy",
      issueDate: "Aug 2025",
      credentialUrl: "assets/certificates/edu_skills.pdf"
    },
    {
      title: "Global Rank 3176 - TCS CodeVita Season 13",
      organization: "Tata Consultancy Services (TCS)",
      issueDate: "2026",
      credentialUrl: "assets/certificates/tcs_codevita.pdf" 
    },
    {
      title: "Java Foundation Certification",
      organization: "Infosys Springboard",
      issueDate: "Jun 2025",
      credentialUrl: "assets/certificates/infosys.pdf"
    },
    {
      title: "Data Structures and Algorithms using Java",
      organization: "Infosys Springboard",
      issueDate: "Jun 2025",
      credentialUrl: "assets/certificates/infosys.pdf"
    },
    {
      title: "Programming using Java",
      organization: "Infosys Springboard",
      issueDate: "Jun 2025",
      credentialUrl: "assets/certificates/infosys.pdf"
    },
    {
      title: "Software Engineering & Agile Software Development",
      organization: "Infosys Springboard",
      issueDate: "Jun 2025",
      credentialUrl: "assets/certificates/infosys.pdf"
    },
    {
      title: "Database Management System (Parts 1 & 2)",
      organization: "Infosys Springboard",
      issueDate: "Jun 2025",
      credentialUrl: "assets/certificates/infosys.pdf"
    },
    {
      title: "Agile Scrum in Practice",
      organization: "Infosys Springboard",
      issueDate: "Jun 2025",
      credentialUrl: "assets/certificates/infosys.pdf"
    },
    {
      title: "Introduction to NoSQL Databases",
      organization: "Infosys Springboard",
      issueDate: "Jun 2025",
      credentialUrl: "assets/certificates/infosys.pdf"
    }
  ]
};
