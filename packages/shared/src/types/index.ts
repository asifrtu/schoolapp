export type UserRole = "ADMIN" | "TEACHER" | "STUDENT" | "PARENT";

export type AttendanceStatus = "PRESENT" | "ABSENT" | "LATE" | "LEAVE";

export type ExamStatus = "SCHEDULED" | "IN_PROGRESS" | "COMPLETED" | "CANCELLED";

export type FeeStatus = "PENDING" | "PARTIALLY_PAID" | "PAID" | "OVERDUE";

export type EnrollmentStatus = "ENROLLED" | "COMPLETED" | "ABSENT" | "WITHDRAWN";

// User Types
export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  phone?: string;
  role: UserRole;
  isActive: boolean;
  avatar?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface AuthState {
  user: User | null
  token: string | null
  isAuthenticated: boolean
  isLoading: boolean
  error: string | null
}

export interface AuthResponse {
  token: string;
  user: User;
}

// Student Types
export interface Student {
  id: string;
  userId: string;
  rollNumber: string;
  classId: string;
  parentId?: string;
  dateOfBirth?: Date;
  phone?: string;
  address?: string;
  bloodType?: string;
  fatherName?: string;
  motherName?: string;
  createdAt: Date;
  updatedAt: Date;
}

// Teacher Types
export interface Teacher {
  id: string;
  userId: string;
  employeeId: string;
  department: string;
  specialization?: string;
  phone?: string;
  address?: string;
  dateOfJoining?: Date;
  createdAt: Date;
  updatedAt: Date;
}

// Exam Types
export interface Exam {
  id: string;
  title: string;
  description?: string;
  classId: string;
  subjectId: string;
  teacherId: string;
  totalMarks: number;
  passingMarks: number;
  scheduledDate: Date;
  duration: number;
  status: ExamStatus;
  createdAt: Date;
  updatedAt: Date;
}

export interface Grade {
  id: string;
  examId: string;
  subjectId: string;
  studentId: string;
  teacherId: string;
  marksObtained: number;
  totalMarks: number;
  percentage?: number;
  grade: string;
  feedback?: string;
  markedAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}

// Fee Types
export interface Fee {
  id: string;
  studentId: string;
  amount: number;
  dueDate: Date;
  status: FeeStatus;
  description?: string;
  createdAt: Date;
  updatedAt: Date;
}

// Attendance Types
export interface AttendanceRecord {
  id: string;
  studentId: string;
  teacherId: string;
  date: Date;
  status: AttendanceStatus;
  remarks?: string;
  createdAt: Date;
  updatedAt: Date;
}

// API Response Types
export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data?: T;
  error?: string;
}

export interface PaginationResponse<T> {
  data: T[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}