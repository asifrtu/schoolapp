import prisma from "@school/db";
import { ApiError } from "../../middlewares/error.middleware.js";

export class GradeService {
  static async getGradesByStudent(studentId: string) {
    const grades = await prisma.grade.findMany({
      where: { studentId },
      include: {
        exam: true,
        subject: true,
        teacher: {
          include: {
            user: true,
          },
        },
      },
      orderBy: { createdAt: "desc" },
    });

    return grades;
  }

  static async getGradesByExam(examId: string) {
    const grades = await prisma.grade.findMany({
      where: { examId },
      include: {
        student: {
          include: {
            user: true,
          },
        },
        subject: true,
        teacher: {
          include: {
            user: true,
          },
        },
      },
      orderBy: { createdAt: "desc" },
    });

    return grades;
  }

  static async createGrade(data: any) {
    // Check if grade already exists
    const existingGrade = await prisma.grade.findUnique({
      where: {
        examId_studentId: {
          examId: data.examId,
          studentId: data.studentId,
        },
      },
    });

    if (existingGrade) {
      throw new ApiError(409, "Grade already exists for this student");
    }

    // Calculate percentage if not provided
    const percentage = (data.marksObtained / data.totalMarks) * 100;

    // Calculate grade based on percentage
    let grade = "F";
    if (percentage >= 90) grade = "A+";
    else if (percentage >= 80) grade = "A";
    else if (percentage >= 70) grade = "B";
    else if (percentage >= 60) grade = "C";
    else if (percentage >= 50) grade = "D";

    const gradeRecord = await prisma.grade.create({
      data: {
        ...data,
        percentage,
        grade: data.grade || grade,
        markedAt: new Date(),
      },
      include: {
        student: {
          include: {
            user: true,
          },
        },
        exam: true,
        subject: true,
      },
    });

    return gradeRecord;
  }

  static async updateGrade(id: string, data: any) {
    const grade = await prisma.grade.update({
      where: { id },
      data: {
        ...data,
        markedAt: new Date(),
      },
      include: {
        student: {
          include: {
            user: true,
          },
        },
        exam: true,
        subject: true,
      },
    });

    return grade;
  }

  static async deleteGrade(id: string) {
    await prisma.grade.delete({
      where: { id },
    });
  }

  static async getStudentReportCard(studentId: string) {
    const student = await prisma.student.findUnique({
      where: { id: studentId },
      include: {
        user: true,
        class: true,
        grades: {
          include: {
            exam: true,
            subject: true,
          },
        },
      },
    });

    if (!student) {
      throw new ApiError(404, "Student not found");
    }

    // Group grades by subject and exam
    const gradesBySubject = student.grades.reduce((acc: any, grade: any) => {
      if (!acc[grade.subject.id]) {
        acc[grade.subject.id] = {
          subject: grade.subject,
          grades: [],
        };
      }
      acc[grade.subject.id].grades.push(grade);
      return acc;
    }, {});

    return {
      student,
      gradesBySubject: Object.values(gradesBySubject),
    };
  }
}