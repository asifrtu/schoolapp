import { z } from "zod";
export type InferBody<T extends z.ZodTypeAny> = z.infer<T>["body"];

// ========== AUTH VALIDATORS ==========
export const loginSchema = z.object({
  email: z.string().email("Invalid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

export const registerSchema = z.object({
  email: z.string().email("Invalid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
  firstName: z.string().min(2, "First name is required"),
  lastName: z.string().optional(),
  phone: z.string().optional(),
  role: z.enum(["ADMIN", "TEACHER", "STUDENT", "PARENT"]),
  confirmPassword: z.string(),
})
.refine((data) => data.password === data.confirmPassword, {
  message: 'Passwords do not match',
  path: ['confirmPassword'],
})

// ========== STUDENT VALIDATORS ==========
export enum Status {
  ACTIVE = "ACTIVE",
  INACTIVE = "INACTIVE",
}
// Define student schema with date conversion
export const studentSchema = z.object({
  firstName: z.string().min(1, { message: "First name is required" }),
  lastName: z.string().min(1, { message: "Last name is required" }),
  email: z.string().email(),
  phoneNumber: z.string(),
  password: z.string().min(6, "Password must be at least 6 characters"),
  confirmPassword: z.string(),
  roleId: z.number(),
  status: z.nativeEnum(Status).optional().default(Status.ACTIVE),
  // firstFatherName: z.string().min(1, { message: "First father name is required" }),
  // lastFatherName: z.string().min(1, { message: "Last father name is required" }),
  // fatherOccupation: z.string(),
  // motherOccupation: z.string(),
  session: z.string().min(1, { message: "Session is required" }),
  classSt: z.string().min(1, { message: "Class is required" }),
  rollNumber: z.string().min(1, { message: "Class is required" }),
  admissionDate: z.preprocess((arg) => {
    if (typeof arg === "string" || typeof arg === "number") {
      return new Date(arg);
    }
    return arg;
  }, z.date()),
  dateOfBirth: z.preprocess((arg) => {
    if (typeof arg === "string" || typeof arg === "number") {
      return new Date(arg);
    }
    return arg;
  }, z.date()),
  gender: z.string(),
  religion: z.string(),
  caste: z.string(),
  bloodGroup: z.string(),
  disability: z.string(),
  disease: z.string(),
  fatherName: z.string(),
  motherName: z.string(),
  guardianName: z.string(),
  emergencyContact: z.string(),
  address1: z.string(),
  address2: z.string(),
  notes: z.string(),
  studentImage: z.string().optional(),
  deletedAt: z.date().optional(),
  createdAt: z.date().optional(),
  updatedAt: z.date().optional(),
// });
}).refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"], // error will appear under confirmPassword
  })

.refine(data => data.dateOfBirth < data.admissionDate, {
  message: "Date of birth must be before admission date",
  path: ["dateOfBirth"]
});


// export const createStudentSchema = z.object({
//   userId: z.string(),
//   rollNumber: z.string().min(1, "Roll number is required"),
//   classId: z.string(),
//   parentId: z.string().optional(),
//   dateOfBirth: z.date().optional(),
//   phone: z.string().optional(),
//   address: z.string().optional(),
//   bloodType: z.string().optional(),
//   fatherName: z.string().optional(),
//   motherName: z.string().optional(),
// });

// export const updateStudentSchema = createStudentSchema.partial();

// ========== TEACHER VALIDATORS ==========
export const createTeacherSchema = z.object({
  userId: z.string(),
  employeeId: z.string().min(1, "Employee ID is required"),
  department: z.string().min(1, "Department is required"),
  specialization: z.string().optional(),
  phone: z.string().optional(),
  address: z.string().optional(),
  dateOfJoining: z.date().optional(),
});

export const updateTeacherSchema = createTeacherSchema.partial();

// ========== EXAM VALIDATORS ==========
export const createExamSchema = z.object({
  title: z.string().min(1, "Title is required"),
  description: z.string().optional(),
  classId: z.string(),
  subjectId: z.string(),
  teacherId: z.string(),
  totalMarks: z.number().min(0, "Total marks must be positive").default(100),
  passingMarks: z.number().min(0, "Passing marks must be positive").default(40),
  scheduledDate: z.date(),
  duration: z.number().min(1, "Duration must be at least 1 minute"),
  status: z.enum(["SCHEDULED", "IN_PROGRESS", "COMPLETED", "CANCELLED"]).default("SCHEDULED"),
});

export const updateExamSchema = createExamSchema.partial();

// ========== GRADE VALIDATORS ==========
export const createGradeSchema = z.object({
  examId: z.string(),
  subjectId: z.string(),
  studentId: z.string(),
  teacherId: z.string(),
  marksObtained: z.number().min(0, "Marks cannot be negative"),
  totalMarks: z.number().min(0, "Total marks must be positive").default(100),
  percentage: z.number().optional(),
  grade: z.string().min(1, "Grade is required"),
  feedback: z.string().optional(),
  markedAt: z.date().optional(),
});

export const updateGradeSchema = createGradeSchema.partial();

// ========== ATTENDANCE VALIDATORS ==========
export const createAttendanceSchema = z.object({
  studentId: z.string(),
  teacherId: z.string(),
  date: z.date(),
  status: z.enum(["PRESENT", "ABSENT", "LATE", "LEAVE"]),
  remarks: z.string().optional(),
});

export const updateAttendanceSchema = createAttendanceSchema.partial();

// ========== CLASS VALIDATORS ==========
export const createClassSchema = z.object({
  name: z.string().min(1, "Class name is required"),
  level: z.number().min(1, "Level must be positive"),
  section: z.string().min(1, "Section is required"),
  capacity: z.number().min(1, "Capacity must be positive").default(50),
});

export const updateClassSchema = createClassSchema.partial();

// ========== SUBJECT VALIDATORS ==========
export const createSubjectSchema = z.object({
  name: z.string().min(1, "Subject name is required"),
  code: z.string().min(1, "Subject code is required"),
  description: z.string().optional(),
  classId: z.string(),
  teacherId: z.string(),
});

export const updateSubjectSchema = createSubjectSchema.partial();

// ========== FEE VALIDATORS ==========
export const createFeeSchema = z.object({
  studentId: z.string(),
  amount: z.number().min(0, "Amount must be positive"),
  dueDate: z.date(),
  status: z.enum(["PENDING", "PARTIALLY_PAID", "PAID", "OVERDUE"]).default("PENDING"),
  description: z.string().optional(),
});

export const updateFeeSchema = createFeeSchema.partial();

export const createFeePaymentSchema = z.object({
  feeId: z.string(),
  amountPaid: z.number().min(0, "Amount must be positive"),
  paymentDate: z.date().default(() => new Date()),
  transactionId: z.string().optional(),
  remarks: z.string().optional(),
});

// ========== PAGINATION VALIDATORS ==========
export const paginationSchema = z.object({
  page: z.number().int().min(1).default(1),
  pageSize: z.number().int().min(1).max(100).default(10),
});

export const searchSchema = z.object({
  query: z.string().min(1, "Search query is required"),
  page: z.number().int().min(1).default(1),
  pageSize: z.number().int().min(1).max(100).default(10),
});

// export * from "./student.schema";
// Export inferred types
export type LoginInput =            InferBody<typeof loginSchema>;
export type RegisterInput =         InferBody<typeof registerSchema>;
export type CreateTeacherInput =    InferBody<typeof createTeacherSchema>;
export type CreateExamInput =       InferBody<typeof createExamSchema>;
export type CreateGradeInput =      InferBody<typeof createGradeSchema>;
export type CreateAttendanceInput = InferBody<typeof createAttendanceSchema>;
export type PaginationInput =       InferBody<typeof paginationSchema>;
export type SearchInput =           InferBody<typeof searchSchema>;
export type StudentInput =          InferBody<typeof studentSchema>;