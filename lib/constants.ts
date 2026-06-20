export const SITE_CONFIG = {
  name: "Masoom Medicos",
  tagline: "Empowering Future Doctors of Pakistan",
  description:
    "Pakistan's premier medical education platform offering recorded lectures, practice tests, and performance analytics for medical students.",
  url: "https://masoommedicos.com",
  email: "info@masoommedicos.com",
  phone: "+92 300 1234567",
  whatsapp: "923447414119",
  address: "Lahore, Punjab, Pakistan",
};

export const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/lectures", label: "Lectures" },
  { href: "/tests", label: "Tests" },
  { href: "/testimonials", label: "Testimonials" },
  { href: "/contact", label: "Contact Us" },
  { href: "/student-portal", label: "Student Portal", authRequired: true },
] as const;

export const LECTURES_OVERVIEW = {
  title: "Recorded Lectures",
  subtitle: "Expert-led video library for every major medical subject",
  description:
    "Access high-definition recorded lectures from Pakistan's top medical faculty. Each session is structured for MBBS curriculum, exam-focused, and available on demand once you sign in.",
  features: [
    { title: "HD Video Quality", description: "Crystal-clear recordings with slides, diagrams, and clinical correlations." },
    { title: "Expert Faculty", description: "Learn from professors and specialists from leading Pakistani medical colleges." },
    { title: "Exam-Aligned Content", description: "Lectures mapped to MBBS, prof exams, and major medical entrance patterns." },
    { title: "Watch Anytime", description: "Pause, rewind, and revisit lectures 24/7 on mobile, tablet, or desktop." },
    { title: "Subject-Wise Organization", description: "Browse by Anatomy, Physiology, Pharmacology, and all core subjects." },
    { title: "Progress Tracking", description: "Track watched lectures and completion inside your student dashboard." },
  ],
  steps: [
    { step: "01", title: "Create Account", description: "Register free with your email and medical college details." },
    { step: "02", title: "Sign In", description: "Access your student portal from any device." },
    { step: "03", title: "Start Learning", description: "Browse lectures by subject and build your study plan." },
  ],
} as const;

export const TESTS_OVERVIEW = {
  title: "Practice Tests",
  subtitle: "MCQ assessments built for Pakistani medical exams",
  description:
    "Sharpen your knowledge with subject-wise practice tests, timed mock exams, and detailed score analytics. Full test access unlocks after you log in to your student account.",
  features: [
    { title: "Subject-Wise MCQs", description: "Thousands of questions across Anatomy, Medicine, Surgery, and more." },
    { title: "Timed Mock Exams", description: "Simulate real exam conditions with countdown timers and instant results." },
    { title: "Difficulty Levels", description: "Easy, medium, and hard tests to match your preparation stage." },
    { title: "Instant Feedback", description: "See correct answers and explanations right after each attempt." },
    { title: "Performance Analytics", description: "Charts and reports showing strengths and weak areas over time." },
    { title: "Exam Pattern Match", description: "Questions styled after Pakistani university and board exam formats." },
  ],
  steps: [
    { step: "01", title: "Register", description: "Join Masoom Medicos with your student credentials." },
    { step: "02", title: "Choose a Test", description: "Pick subject, difficulty, and question count." },
    { step: "03", title: "Track Progress", description: "Review scores and improve with analytics in your portal." },
  ],
} as const;

export const CATEGORIES = [
  "Anatomy",
  "Physiology",
  "Biochemistry",
  "Pharmacology",
  "Pathology",
  "Medicine",
  "Surgery",
  "Pediatrics",
  "Gynecology",
] as const;

export const HOME_STATS = [
  { label: "Students", value: 10000, suffix: "+" },
  { label: "Lectures", value: 500, suffix: "+" },
  { label: "Tests", value: 200, suffix: "+" },
  { label: "Satisfaction", value: 95, suffix: "%" },
] as const;

export const FEATURES = [
  {
    title: "Recorded Lectures",
    description: "High-quality video lectures from expert faculty covering all major medical subjects.",
    icon: "Video",
  },
  {
    title: "Practice Tests",
    description: "Comprehensive MCQ tests designed to match Pakistani medical exam patterns.",
    icon: "ClipboardList",
  },
  {
    title: "Progress Tracking",
    description: "Monitor your learning journey with detailed progress analytics and insights.",
    icon: "TrendingUp",
  },
  {
    title: "Expert Faculty",
    description: "Learn from experienced doctors and professors from top Pakistani medical colleges.",
    icon: "GraduationCap",
  },
  {
    title: "Exam Preparation",
    description: "Structured preparation for MBBS, FCPS, and other medical entrance exams.",
    icon: "BookOpen",
  },
  {
    title: "Performance Analytics",
    description: "Visual dashboards showing your strengths and areas needing improvement.",
    icon: "BarChart3",
  },
] as const;

export const WHY_CHOOSE_US = [
  {
    title: "Pakistan-Focused Curriculum",
    description: "Content tailored specifically for Pakistani medical students and exam patterns.",
  },
  {
    title: "Affordable Education",
    description: "Quality medical education at prices accessible to students across Pakistan.",
  },
  {
    title: "24/7 Access",
    description: "Learn anytime, anywhere with our on-demand lecture library.",
  },
  {
    title: "Community Support",
    description: "Join thousands of medical students in our growing learning community.",
  },
  {
    title: "Regular Updates",
    description: "New lectures and tests added regularly to keep content current.",
  },
  {
    title: "Mobile Friendly",
    description: "Study on your phone, tablet, or laptop with our responsive platform.",
  },
] as const;

export const FAQ_ITEMS = [
  {
    question: "Who can join Masoom Medicos?",
    answer:
      "Any medical student in Pakistan preparing for MBBS exams, FCPS, or other medical qualifications can benefit from our platform.",
  },
  {
    question: "Are the lectures free?",
    answer:
      "We offer both free preview lectures and premium content. Check our lectures page for available content.",
  },
  {
    question: "How do I track my progress?",
    answer:
      "After logging in, visit your Student Portal dashboard to see detailed analytics, test scores, and lecture completion rates.",
  },
  {
    question: "Can I access content on mobile?",
    answer:
      "Yes! Our platform is fully responsive and works seamlessly on smartphones, tablets, and desktops.",
  },
  {
    question: "How do I contact support?",
    answer:
      "You can reach us via WhatsApp, email, or the contact form on our Contact Us page. We typically respond within 24 hours.",
  },
] as const;

export const TEAM_MEMBERS = [
  {
    name: "Dr. Masoom Haider",
    role: "Founder & CEO",
    bio: "MBBS, FCPS — Passionate about making quality medical education accessible to all Pakistani students.",
    image: "/images/ceo.png",
  },
] as const;

export const ACHIEVEMENTS = [
  { value: "10,000+", label: "Active Students" },
  { value: "500+", label: "Video Lectures" },
  { value: "50+", label: "Expert Faculty" },
  { value: "95%", label: "Pass Rate" },
] as const;

export const DEMO_LECTURE = {
  title: "Cardiovascular System Overview",
  category: "Physiology",
  duration: "45 min",
  description: "Sample recorded lecture — full library coming soon.",
  imageUrl:
    "https://images.unsplash.com/photo-1526256262350-7da7584cf5eb?auto=format&fit=crop&w=1200&q=70",
  videoUrl: "https://www.youtube.com/embed/ZwYy4scOJi8",
} as const;

export const DEMO_TEST = {
  title: "Medical Sciences Demo Test",
  subject: "General Medicine",
  questions: 15,
  duration: "15 min",
  href: "/tests/demo",
  description: "15 MCQs · 15 minutes · Next/Skip · Auto-submit when time ends.",
} as const;

export const FOOTER_CATEGORIES = CATEGORIES;

export const STUDENT_PORTAL_LINKS = [
  { href: "/student-portal", label: "Dashboard", icon: "LayoutDashboard" },
  { href: "/student-portal/tests", label: "Tests", icon: "ClipboardList" },
  { href: "/student-portal/lectures", label: "Recorded Lectures", icon: "Video" },
  { href: "/student-portal/progress", label: "Progress", icon: "TrendingUp" },
  { href: "/student-portal/profile", label: "Profile", icon: "User" },
  { href: "/student-portal/settings", label: "Settings", icon: "Settings" },
] as const;
