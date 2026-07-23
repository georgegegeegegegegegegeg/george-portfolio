import dating from "../assets/projects/dating-app.png";
import school from "../assets/projects/school-system.png";
import unity from "../assets/projects/unity-game.png";

export const projects = [
 {
  id: 1,
  title: "Dating App",
  image: dating,

  description:
    "A modern dating application built with Flutter and Firebase featuring real-time messaging, swipe matching, premium subscriptions, and secure authentication.",

  technologies: [
    "Flutter",
    "Firebase",
    "Cloud Firestore",
    "PHP",
    "M-Pesa",
  ],

  features: [
    "Swipe Matching",
    "Real-time Chat",
    "Premium Membership",
    "Profile Management",
    "M-Pesa Payments",
  ],

  challenges: [
    "Building real-time chat with Firestore",
    "Creating a swipe matching algorithm",
    "Integrating M-Pesa payments",
    "Managing authentication securely",
  ],

  lessons: [
    "Firebase Authentication",
    "Cloud Firestore",
    "State Management",
    "Payment Integration",
  ],

  github: "",
  demo: "",

  status: "Private Project",
},{
  id: 2,
  title: "School Management System",
  image: school,

  description:
    "A web application for managing students, teachers, classes, examinations, and school records.",

  technologies: [
    "PHP",
    "MySQL",
    "HTML",
    "CSS",
    "JavaScript",
  ],

  features: [
    "Student Management",
    "Teacher Portal",
    "Authentication",
    "Exam Records",
    "Report Generation",
  ],

  challenges: [
    "Database design",
    "Authentication system",
    "CRUD operations",
    "Session management",
  ],

  lessons: [
    "Backend Development",
    "Database Relationships",
    "Form Validation",
    "PHP Sessions",
  ],

  github: "",
  demo: "",

  status: "Private Project",
},

 {
  id: 3,
  title: "Unity Plane Game",
  image: unity,

  description:
    "An endless flying game developed with Unity featuring smooth controls, obstacle avoidance, and score tracking.",

  technologies: [
    "Unity",
    "C#",
    "Physics",
  ],

  features: [
    "Infinite Gameplay",
    "Obstacle Avoidance",
    "Score System",
    "Mobile Controls",
  ],

  challenges: [
    "Plane movement mechanics",
    "Collision detection",
    "Obstacle spawning",
    "Game balancing",
  ],

  lessons: [
    "Unity Physics",
    "C# Programming",
    "Game Optimization",
    "Player Experience",
  ],

  github: "",
  demo: "",

  status: "In Development",
},
];