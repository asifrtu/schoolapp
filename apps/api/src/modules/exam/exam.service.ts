import prisma from "@school/db";
import { ApiError } from "@/utils/ApiError";

export class ExamService {
  static async getAllExams(page = 1, pageSize = 10, filters?: any) {
    const skip = (page - 1) * pageSize;

    const whereClause: any = {};
    if (filters?.classId) whereClause.classId = filters.classId;
    if (filters?.status) whereClause.status = filters.status;

    const [exams, total] = await Promise.all([
      prisma.exam.findMany({
        where: whereClause,
        skip,
        take: pageSize,
        include: {
          class: true,
          subject: true,
          teacher: {
            include: {
              user: true,
            },
          },
          enrollments: true,
        },
        orderBy: { scheduledDate: "desc" },
      }),
      prisma.exam.count({ where: whereClause }),
    ]);

    return {
      data: exams,
      total,
      page,
      pageSize,
      totalPages: Math.ceil(total / pageSize),
    };
  }

  static async getExamById(id: string) {
    const exam = await prisma.exam.findUnique({
      where: { id },
      include: {
        class: true,
        subject: true,
        teacher: {
          include: {
            user: true,
          },
        },
        enrollments: {
          include: {
            student: {
              include: {
                user: true,
              },
            },
          },
        },
        grades: {
          include: {
            student: {
              include: {
                user: true,
              },
            },
          },
        },
      },
    });

    if (!exam) {
      throw new ApiError(404, "Exam not found");
    }

    return exam;
  }

  static async createExam(data: any) {
    const exam = await prisma.exam.create({
      data,
      include: {
        class: true,
        subject: true,
        teacher: {
          include: {
            user: true,
          },
        },
      },
    });

    return exam;
  }

  static async updateExam(id: string, data: any) {
    const exam = await prisma.exam.update({
      where: { id },
      data,
      include: {
        class: true,
        subject: true,
        teacher: {
          include: {
            user: true,
          },
        },
      },
    });

    return exam;
  }

  static async deleteExam(id: string) {
    await prisma.exam.delete({
      where: { id },
    });
  }

  static async enrollStudentsInExam(examId: string, studentIds: string[]) {
    const existingEnrollments = await prisma.examEnrollment.findMany({
      where: {
        examId,
        studentId: { in: studentIds },
      },
    });

    const existingIds = existingEnrollments.map((e) => e.studentId);
    const newStudentIds = studentIds.filter((id) => !existingIds.includes(id));

    const enrollments = await prisma.examEnrollment.createMany({
      data: newStudentIds.map((studentId) => ({
        examId,
        studentId,
      })),
    });

    return enrollments;
  }
}