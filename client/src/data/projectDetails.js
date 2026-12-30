
const projectDetails = {
  "career-guide-ai": {
    role: "Full Stack Developer",
    type: "Personal Project",

    overview:
      "Career Guide AI is an intelligent career preparation platform designed to help students improve their technical skills, prepare for interviews and identify career opportunities.",

    problem:
      "Students often rely on multiple disconnected platforms for DSA practice, resume analysis, interview preparation and career guidance.",

    solution:
      "A centralized platform combining placement preparation tools with AI-powered personalized feedback and recommendations.",

    features: [
      "DSA Tracker",
      "AI Resume Analyzer",
      "AI Career Mentor",
      "Job Matching",
      "AI Mock Interviews",
      "Interview Analytics",
      "Placement Readiness",
      "User Authentication",
      "Email OTP Verification",
    ],

    architecture: [
      "React Frontend",
      "Express REST API",
      "MongoDB Atlas",
      "Gemini AI API",
    ],

    challenges: [
      {
        title: "AI API Rate Limiting",
        description:
          "Implemented request limiting and daily usage tracking to manage AI API consumption.",
      },
      {
        title: "AI Service Reliability",
        description:
          "Implemented retry logic, exponential backoff and fallback models to handle temporary AI service failures.",
      },
      {
        title: "Authentication",
        description:
          "Implemented JWT-based authentication, password hashing and email OTP verification.",
      },
      {
        title: "Deployment",
        description:
          "Configured frontend and backend deployment and resolved cross-origin communication issues.",
      },
    ],
  },

  vingo: {
    role: "Full Stack Developer",
    type: "Personal Project",

    overview:
      "Vingo is a full-stack food delivery application connecting customers, restaurant owners and delivery partners.",

    problem:
      "Food delivery requires coordination between customers, restaurants and delivery partners.",

    solution:
      "A multi-role platform that manages food ordering, restaurant operations, delivery assignments and order tracking.",

    features: [
      "Multi-role Authentication",
      "Restaurant Management",
      "Food Item Management",
      "Order Management",
      "Delivery Assignments",
      "Live Order Tracking",
      "Interactive Maps",
    ],

    architecture: [
      "React Frontend",
      "Express REST API",
      "MongoDB Atlas",
      "Leaflet Maps",
    ],

    challenges: [
      {
        title: "Role-Based Access",
        description:
          "Implemented separate functionality for customers, restaurant owners and delivery partners.",
      },
      {
        title: "Delivery Assignment",
        description:
          "Developed delivery assignment and acceptance workflows.",
      },
      {
        title: "Order Tracking",
        description:
          "Integrated interactive maps for visualizing delivery locations.",
      },
    ],
  },

  smarthr: {
    role: "Developer",
    type: "Internship Project",

    overview:
      "SmartHR Lite is an employee management platform developed to simplify employee records and administrative workflows.",

    problem:
      "Manual employee record management can be time-consuming and difficult to maintain.",

    solution:
      "A centralized employee management system with cloud storage, authentication and reporting functionality.",

    features: [
      "Employee Management",
      "Role-Based Access",
      "Firebase Authentication",
      "Cloud Firestore",
      "PDF Reports",
      "Excel Reports",
    ],

    architecture: [
      "JavaScript Frontend",
      "Firebase Authentication",
      "Cloud Firestore",
      "Firebase Storage",
    ],

    challenges: [
      {
        title: "Employee Data Management",
        description:
          "Structured employee information for efficient retrieval and updates.",
      },
      {
        title: "Report Generation",
        description:
          "Implemented PDF and Excel export functionality.",
      },
    ],
  },
};

export default projectDetails;
