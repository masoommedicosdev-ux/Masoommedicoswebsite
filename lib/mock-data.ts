import type { ProgressData } from "@/types";

export const MOCK_PROGRESS_DATA: ProgressData = {
  testScores: [
    { month: "Jan", score: 62 },
    { month: "Feb", score: 68 },
    { month: "Mar", score: 71 },
    { month: "Apr", score: 75 },
    { month: "May", score: 78 },
    { month: "Jun", score: 82 },
    { month: "Jul", score: 85 },
    { month: "Aug", score: 88 },
  ],
  subjectPerformance: [
    { subject: "Anatomy", score: 85 },
    { subject: "Physiology", score: 78 },
    { subject: "Biochemistry", score: 72 },
    { subject: "Pharmacology", score: 80 },
    { subject: "Pathology", score: 88 },
    { subject: "Medicine", score: 75 },
  ],
  completionData: [
    { name: "Completed", value: 68, color: "#10B981" },
    { name: "In Progress", value: 22, color: "#2563EB" },
    { name: "Not Started", value: 10, color: "#E2E8F0" },
  ],
  learningGrowth: [
    { week: "W1", hours: 12 },
    { week: "W2", hours: 15 },
    { week: "W3", hours: 18 },
    { week: "W4", hours: 14 },
    { week: "W5", hours: 20 },
    { week: "W6", hours: 22 },
    { week: "W7", hours: 19 },
    { week: "W8", hours: 25 },
  ],
};

export const MOCK_DASHBOARD_STATS = {
  totalTests: 48,
  completedTests: 32,
  lecturesWatched: 156,
  completionRate: 68,
  lectureCompletion: 72,
  testCompletion: 67,
  weeklyStudyHours: 22,
  rankEstimate: 145,
};

export const MOCK_RECENT_ACTIVITY = [
  { id: "1", action: "Completed", item: "Anatomy MCQ Test #5", time: "2 hours ago" },
  { id: "2", action: "Watched", item: "Cardiovascular Physiology Lecture", time: "5 hours ago" },
  { id: "3", action: "Started", item: "Pharmacology Practice Test", time: "1 day ago" },
  { id: "4", action: "Completed", item: "Pathology Lecture Series", time: "2 days ago" },
  { id: "5", action: "Scored 88%", item: "Biochemistry Quiz", time: "3 days ago" },
];

export const MOCK_ANNOUNCEMENTS = [
  {
    id: "1",
    title: "New Pharmacology Lectures Available",
    date: "Jun 15, 2025",
    description: "10 new lectures on cardiovascular pharmacology have been added.",
  },
  {
    id: "2",
    title: "Monthly Mock Test — June 2025",
    date: "Jun 20, 2025",
    description: "Register now for the comprehensive monthly assessment test.",
  },
];
