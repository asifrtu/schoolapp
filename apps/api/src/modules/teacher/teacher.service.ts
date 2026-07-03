import prisma from "@school/db";
import { ApiError } from "../../middlewares/error.middleware";

export class TeacherService {
  static async getAllTeachers(page = 1, pageSize = 10) {
    const skip = (page - 1) * pageSize;

    const [teachers, total] = await Promise.all([
      prisma.teacher.findMany({
        skip,
        take: pageSize,
        include: {
          user: {
            select: {
              id: true,
              email: true,
              firstName: true,
              lastName: true,
              phone: true,
              avatar: true,
            },
          },
          classes: {
            include: {
              class: true,
            },
          },
          subjects: true,
        },
      }),
      prisma.teacher.count(),
    ]);

    return {
      data: teachers,
      total,
      page,
      pageSize,
      totalPages: Math.ceil(total / pageSize),
    };
  }

  static async getTeacherById(id: string) {
    const teacher = await prisma.teacher.findUnique({
      where: { id },
      include: {
        user: true,
        classes: {
          include: {
            class: true,
          },
        },
        subjects: true,
        exams: true,
      },
    });

    if (!teacher) {
      throw new ApiError(404, "Teacher not found");
    }

    return teacher;
  }

  static async createTeacher(data: any) {
    // Check if employee ID exists
    const existingTeacher = await prisma.teacher.findUnique({
      where: { employeeId: data.employeeId },
    });

    if (existingTeacher) {
      throw new ApiError(409, "Employee ID already exists");
    }

    const teacher = await prisma.teacher.create({
      data,
      include: {
        user: true,
      },
    });

    return teacher;
  }

  static async updateTeacher(id: string, data: any) {
    const teacher = await prisma.teacher.update({
      where: { id },
      data,
      include: {
        user: true,
      },
    });

    return teacher;
  }

  static async deleteTeacher(id: string) {
    await prisma.teacher.delete({
      where: { id },
    });
  }

  static async searchTeachers(query: string, page = 1, pageSize = 10) {
    const skip = (page - 1) * pageSize;

    const [teachers, total] = await Promise.all([
      prisma.teacher.findMany({
        where: {
          OR: [
            {
              employeeId: {
                contains: query,
                mode: "insensitive",
              },
            },
            {
              department: {
                contains: query,
                mode: "insensitive",
              },
            },
            {
              user: {
                OR: [
                  {
                    firstName: {
                      contains: query,
                      mode: "insensitive",
                    },
                  },
                  {
                    lastName: {
                      contains: query,
                      mode: "insensitive",
                    },
                  },
                  {
                    email: {
                      contains: query,
                      mode: "insensitive",
                    },
                  },
                ],
              },
            },
          ],
        },
        skip,
        take: pageSize,
        include: {
          user: true,
        },
      }),
      prisma.teacher.count({
        where: {
          OR: [
            {
              employeeId: {
                contains: query,
                mode: "insensitive",
              },
            },
            {
              user: {
                OR: [
                  {
                    firstName: {
                      contains: query,
                      mode: "insensitive",
                    },
                  },
                  {
                    lastName: {
                      contains: query,
                      mode: "insensitive",
                    },
                  },
                  {
                    email: {
                      contains: query,
                      mode: "insensitive",
                    },
                  },
                ],
              },
            },
          ],
        },
      }),
    ]);

    return {
      data: teachers,
      total,
      page,
      pageSize,
      totalPages: Math.ceil(total / pageSize),
    };
  }
}