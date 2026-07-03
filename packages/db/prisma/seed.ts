import bcrypt from "bcryptjs";
import prisma from "../index"

async function main() {
  console.log("🌱 Starting database seed...");

  // Clear existing data
  await prisma.feePayment.deleteMany();
  await prisma.fee.deleteMany();
  await prisma.grade.deleteMany();
  await prisma.examEnrollment.deleteMany();
  await prisma.exam.deleteMany();
  await prisma.attendanceRecord.deleteMany();
  await prisma.subject.deleteMany();
  await prisma.classTeacher.deleteMany();
  await prisma.student.deleteMany();
  await prisma.parent.deleteMany();
  await prisma.teacher.deleteMany();
  await prisma.admin.deleteMany();
  await prisma.class.deleteMany();
  await prisma.user.deleteMany();

  console.log("✅ Cleared existing data");

  // Hash passwords
  const hashedPassword = await bcrypt.hash("password123", 10);

  // ========== CREATE USERS & ROLES ==========

  // Create Admin
  const adminUser = await prisma.user.create({
    data: {
      email: "admin@school.com",
      password: hashedPassword,
      firstName: "John",
      lastName: "Administrator",
      phone: "9999999999",
      role: "ADMIN",
    },
  });

  await prisma.admin.create({
    data: {
      userId: adminUser.id,
    },
  });

  console.log("✅ Created admin user");

  // Create Teachers
  const teacher1User = await prisma.user.create({
    data: {
      email: "sarah.smith@school.com",
      password: hashedPassword,
      firstName: "Sarah",
      lastName: "Smith",
      phone: "9876543210",
      role: "TEACHER",
    },
  });

  const teacher1 = await prisma.teacher.create({
    data: {
      userId: teacher1User.id,
      employeeId: "T001",
      department: "Mathematics",
      specialization: "Calculus & Algebra",
      phone: "9876543210",
      address: "123 Teacher Street",
      dateOfJoining: new Date("2020-01-15"),
    },
  });

  const teacher2User = await prisma.user.create({
    data: {
      email: "michael.johnson@school.com",
      password: hashedPassword,
      firstName: "Michael",
      lastName: "Johnson",
      phone: "9876543211",
      role: "TEACHER",
    },
  });

  const teacher2 = await prisma.teacher.create({
    data: {
      userId: teacher2User.id,
      employeeId: "T002",
      department: "English",
      specialization: "Literature & Grammar",
      phone: "9876543211",
      address: "456 Teacher Avenue",
      dateOfJoining: new Date("2019-06-10"),
    },
  });

  const teacher3User = await prisma.user.create({
    data: {
      email: "emma.davis@school.com",
      password: hashedPassword,
      firstName: "Emma",
      lastName: "Davis",
      phone: "9876543212",
      role: "TEACHER",
    },
  });

  const teacher3 = await prisma.teacher.create({
    data: {
      userId: teacher3User.id,
      employeeId: "T003",
      department: "Science",
      specialization: "Physics & Chemistry",
      phone: "9876543212",
      address: "789 Teacher Lane",
      dateOfJoining: new Date("2021-03-20"),
    },
  });

  console.log("✅ Created 3 teacher users");

  // ========== CREATE CLASSES ==========

  const class10A = await prisma.class.create({
    data: {
      name: "Class 10-A",
      level: 10,
      section: "A",
      capacity: 50,
    },
  });

  const class10B = await prisma.class.create({
    data: {
      name: "Class 10-B",
      level: 10,
      section: "B",
      capacity: 45,
    },
  });

  const class9A = await prisma.class.create({
    data: {
      name: "Class 9-A",
      level: 9,
      section: "A",
      capacity: 48,
    },
  });

  console.log("✅ Created 3 classes");

  // ========== ASSIGN TEACHERS TO CLASSES ==========

  await prisma.classTeacher.create({
    data: {
      classId: class10A.id,
      teacherId: teacher1.id,
      role: "Class Teacher",
    },
  });

  await prisma.classTeacher.create({
    data: {
      classId: class10B.id,
      teacherId: teacher2.id,
      role: "Class Teacher",
    },
  });

  await prisma.classTeacher.create({
    data: {
      classId: class9A.id,
      teacherId: teacher3.id,
      role: "Class Teacher",
    },
  });

  console.log("✅ Assigned teachers to classes");

  // ========== CREATE SUBJECTS ==========

  const math = await prisma.subject.create({
    data: {
      name: "Mathematics",
      code: "MATH101",
      description: "Advanced Mathematics including Algebra and Geometry",
      classId: class10A.id,
      teacherId: teacher1.id,
    },
  });

  const english = await prisma.subject.create({
    data: {
      name: "English",
      code: "ENG101",
      description: "English Language and Literature",
      classId: class10B.id,
      teacherId: teacher2.id,
    },
  });

  const science = await prisma.subject.create({
    data: {
      name: "Science",
      code: "SCI101",
      description: "Physics, Chemistry and Biology",
      classId: class9A.id,
      teacherId: teacher3.id,
    },
  });

  console.log("✅ Created 3 subjects");

  // ========== CREATE PARENTS ==========

  const parentUser1 = await prisma.user.create({
    data: {
      email: "parent1@example.com",
      password: hashedPassword,
      firstName: "David",
      lastName: "Parent",
      phone: "9999999001",
      role: "PARENT",
    },
  });

  const parent1 = await prisma.parent.create({
    data: {
      userId: parentUser1.id,
      phone: "9999999001",
      address: "789 Parent Street",
      occupation: "Software Engineer",
    },
  });

  const parentUser2 = await prisma.user.create({
    data: {
      email: "parent2@example.com",
      password: hashedPassword,
      firstName: "Lisa",
      lastName: "Parents",
      phone: "9999999002",
      role: "PARENT",
    },
  });

  const parent2 = await prisma.parent.create({
    data: {
      userId: parentUser2.id,
      phone: "9999999002",
      address: "321 Parent Avenue",
      occupation: "Doctor",
    },
  });

  console.log("✅ Created 2 parents");

  // ========== CREATE STUDENTS ==========

  const students = [];

  for (let i = 1; i <= 5; i++) {
    const studentUser = await prisma.user.create({
      data: {
        email: `student${i}@school.com`,
        password: hashedPassword,
        firstName: `Student${i}`,
        lastName: `Class10A`,
        phone: `999000${i}`,
        role: "STUDENT",
      },
    });

    const student = await prisma.student.create({
      data: {
        userId: studentUser.id,
        rollNumber: `S10A${String(i).padStart(3, "0")}`,
        classId: class10A.id,
        parentId: i <= 2 ? parent1.id : parent2.id,
        dateOfBirth: new Date(`2006-${String(i).padStart(2, "0")}-15`),
        phone: `999000${i}`,
        address: `${i} Student Street`,
        bloodType: ["O+", "A+", "B+", "AB+", "O-"][i % 5],
        fatherName: `Father${i}`,
        motherName: `Mother${i}`,
      },
    });

    students.push(student);
  }

  console.log("✅ Created 5 students");

  // ========== CREATE EXAMS ==========

  const exam1 = await prisma.exam.create({
    data: {
      title: "Mid Term Exam - Mathematics",
      description: "First half-yearly examination for class 10-A",
      classId: class10A.id,
      subjectId: math.id,
      teacherId: teacher1.id,
      totalMarks: 100,
      passingMarks: 40,
      scheduledDate: new Date("2024-02-15T10:00:00"),
      duration: 120,
      status: "SCHEDULED",
    },
  });

  const exam2 = await prisma.exam.create({
    data: {
      title: "Mid Term Exam - English",
      description: "First half-yearly examination for class 10-B",
      classId: class10B.id,
      subjectId: english.id,
      teacherId: teacher2.id,
      totalMarks: 100,
      passingMarks: 40,
      scheduledDate: new Date("2024-02-16T10:00:00"),
      duration: 120,
      status: "SCHEDULED",
    },
  });

  console.log("✅ Created 2 exams");

  // ========== ENROLL STUDENTS IN EXAMS ==========

  for (const student of students) {
    await prisma.examEnrollment.create({
      data: {
        examId: exam1.id,
        studentId: student.id,
        status: "ENROLLED",
      },
    });
  }

  console.log("✅ Enrolled students in exams");

  // ========== ADD GRADES ==========

  const marks = [95, 85, 75, 65, 55];

  for (let i = 0; i < students.length; i++) {
    const marksObtained = marks[i];
    const percentage = (marksObtained / 100) * 100;
    let grade = "A";
    if (percentage >= 90) grade = "A+";
    else if (percentage >= 80) grade = "A";
    else if (percentage >= 70) grade = "B";
    else if (percentage >= 60) grade = "C";
    else grade = "D";

    await prisma.grade.create({
      data: {
        examId: exam1.id,
        subjectId: math.id,
        studentId: students[i].id,
        teacherId: teacher1.id,
        marksObtained,
        totalMarks: 100,
        percentage,
        grade,
        feedback: "Good performance",
        markedAt: new Date(),
      },
    });
  }

  console.log("✅ Added grades for students");

  // ========== ADD ATTENDANCE ==========

  const today = new Date();

  for (const student of students) {
    for (let i = 0; i < 5; i++) {
      const date = new Date(today);
      date.setDate(date.getDate() - i);

      const statuses = ["PRESENT", "PRESENT", "PRESENT", "ABSENT", "LATE"];

      await prisma.attendanceRecord.create({
        data: {
          studentId: student.id,
          teacherId: teacher1.id,
          date,
          status: statuses[i] as any,
          remarks: i === 3 ? "Was absent due to illness" : undefined,
        },
      });
    }
  }

  console.log("✅ Added attendance records");

  // ========== CREATE FEES ==========

  for (const student of students) {
    await prisma.fee.create({
      data: {
        studentId: student.id,
        amount: 5000,
        dueDate: new Date("2024-03-31"),
        status: "PENDING",
        description: "Monthly fees for January 2024",
      },
    });

    // Add a paid fee
    const paidFee = await prisma.fee.create({
      data: {
        studentId: student.id,
        amount: 5000,
        dueDate: new Date("2024-02-28"),
        status: "PAID",
        description: "Monthly fees for December 2023",
      },
    });

    await prisma.feePayment.create({
      data: {
        feeId: paidFee.id,
        amountPaid: 5000,
        paymentDate: new Date("2024-01-15"),
        transactionId: `TXN${String(student.id).substring(0, 10)}`,
        remarks: "Payment received via bank transfer",
      },
    });
  }

  console.log("✅ Created fees and payments");

  console.log("\n✨ Database seed completed successfully!");
  console.log("\n📋 Default Login Credentials:");
  console.log("   Admin: admin@school.com / password123");
  console.log("   Teacher: sarah.smith@school.com / password123");
  console.log("   Student: student1@school.com / password123");
  console.log("   Parent: parent1@example.com / password123");
}

main()
  .catch((e) => {
    console.error("❌ Seed failed:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });