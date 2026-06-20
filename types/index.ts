export interface Profile {
  id: string;
  name: string | null;
  email: string | null;
  phone: string | null;
  medical_college: string | null;
  city: string | null;
  avatar_url: string | null;
  created_at: string;
  updated_at: string;
}

export interface Testimonial {
  id: string;
  name: string;
  city: string;
  medicalCollege: string;
  rating: number;
  message: string;
  createdAt: string;
}

export interface Lecture {
  id: string;
  title: string;
  description: string;
  duration: string;
  category: string;
  instructor: string;
  thumbnail: string;
  isPopular?: boolean;
}

export interface Test {
  id: string;
  title: string;
  subject: string;
  questionsCount: number;
  difficulty: "Easy" | "Medium" | "Hard";
  category: string;
}

export type TestimonialSort = "highest" | "newest" | "oldest";

export interface ProgressData {
  testScores: { month: string; score: number }[];
  subjectPerformance: { subject: string; score: number }[];
  completionData: { name: string; value: number; color: string }[];
  learningGrowth: { week: string; hours: number }[];
}

export interface AuthUser {
  id: string;
  email: string;
  name: string;
  phone: string;
  medicalCollege: string;
  city: string;
  avatarUrl: string;
}
