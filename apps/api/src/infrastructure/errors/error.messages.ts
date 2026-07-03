export const ERROR_MESSAGES = {

  // ======================================================
  // COMMON
  // ======================================================

  INTERNAL_SERVER_ERROR:
    "Something went wrong. Please try again later.",

  BAD_REQUEST:
    "Invalid request.",

  VALIDATION_ERROR:
    "Validation failed.",

  NOT_FOUND:
    "Requested resource not found.",

  FORBIDDEN:
    "You do not have permission to perform this action.",

  UNAUTHORIZED:
    "You are not authorized.",

  TOO_MANY_REQUESTS:
    "Too many requests. Please try again later.",

  SERVICE_UNAVAILABLE:
    "Service temporarily unavailable.",

  INVALID_ID:
    "Invalid ID provided.",

  DUPLICATE_ENTRY:
    "Duplicate entry found.",

  DATA_NOT_FOUND:
    "Data not found.",

  FILE_UPLOAD_FAILED:
    "File upload failed.",

  FILE_TOO_LARGE:
    "Uploaded file is too large.",

  INVALID_FILE_TYPE:
    "Invalid file type uploaded.",

  // ======================================================
  // AUTH
  // ======================================================

  INVALID_CREDENTIALS:
    "Invalid email or password.",

  LOGIN_REQUIRED:
    "Please login to continue.",

  TOKEN_EXPIRED:
    "Session expired. Please login again.",

  INVALID_TOKEN:
    "Invalid authentication token.",

  ACCESS_DENIED:
    "Access denied.",

  ACCOUNT_DISABLED:
    "Your account has been disabled.",

  ACCOUNT_LOCKED:
    "Your account has been locked.",

  PASSWORD_INCORRECT:
    "Incorrect password.",

  PASSWORD_REQUIRED:
    "Password is required.",

  PASSWORD_MISMATCH:
    "Passwords do not match.",

  OLD_PASSWORD_INCORRECT:
    "Old password is incorrect.",

  PASSWORD_RESET_FAILED:
    "Failed to reset password.",

  PASSWORD_RESET_TOKEN_INVALID:
    "Invalid password reset token.",

  PASSWORD_RESET_TOKEN_EXPIRED:
    "Password reset token expired.",

  EMAIL_ALREADY_VERIFIED:
    "Email is already verified.",

  EMAIL_NOT_VERIFIED:
    "Please verify your email first.",

  OTP_INVALID:
    "Invalid OTP.",

  OTP_EXPIRED:
    "OTP expired.",

  OTP_VERIFICATION_FAILED:
    "OTP verification failed.",

  // ======================================================
  // USER
  // ======================================================

  USER_NOT_FOUND:
    "User not found.",

  USER_ALREADY_EXISTS:
    "User already exists.",

  USER_CREATION_FAILED:
    "Failed to create user.",

  USER_UPDATE_FAILED:
    "Failed to update user.",

  USER_DELETE_FAILED:
    "Failed to delete user.",

  USERNAME_ALREADY_EXISTS:
    "Username already exists.",

  EMAIL_ALREADY_EXISTS:
    "Email already exists.",

  PHONE_ALREADY_EXISTS:
    "Phone number already exists.",

  PROFILE_NOT_FOUND:
    "Profile not found.",

  // ======================================================
  // STUDENT
  // ======================================================

  STUDENT_NOT_FOUND:
    "Student not found.",

  STUDENT_ALREADY_EXISTS:
    "Student already exists.",

  STUDENT_CREATION_FAILED:
    "Failed to create student.",

  STUDENT_UPDATE_FAILED:
    "Failed to update student.",

  STUDENT_DELETE_FAILED:
    "Failed to delete student.",

  STUDENT_ALREADY_ASSIGNED:
    "Student already assigned.",

  STUDENT_NOT_ASSIGNED:
    "Student not assigned.",

  INVALID_STUDENT_DATA:
    "Invalid student data.",

  // ======================================================
  // TEACHER
  // ======================================================

  TEACHER_NOT_FOUND:
    "Teacher not found.",

  TEACHER_ALREADY_EXISTS:
    "Teacher already exists.",

  TEACHER_CREATION_FAILED:
    "Failed to create teacher.",

  TEACHER_UPDATE_FAILED:
    "Failed to update teacher.",

  TEACHER_DELETE_FAILED:
    "Failed to delete teacher.",

  // ======================================================
  // PARENT
  // ======================================================

  PARENT_NOT_FOUND:
    "Parent not found.",

  PARENT_ALREADY_EXISTS:
    "Parent already exists.",

  // ======================================================
  // CLASS
  // ======================================================

  CLASS_NOT_FOUND:
    "Class not found.",

  CLASS_ALREADY_EXISTS:
    "Class already exists.",

  CLASS_CREATION_FAILED:
    "Failed to create class.",

  CLASS_UPDATE_FAILED:
    "Failed to update class.",

  CLASS_DELETE_FAILED:
    "Failed to delete class.",

  CLASS_CAPACITY_FULL:
    "Class capacity is full.",

  // ======================================================
  // SUBJECT
  // ======================================================

  SUBJECT_NOT_FOUND:
    "Subject not found.",

  SUBJECT_ALREADY_EXISTS:
    "Subject already exists.",

  // ======================================================
  // ATTENDANCE
  // ======================================================

  ATTENDANCE_NOT_FOUND:
    "Attendance record not found.",

  ATTENDANCE_ALREADY_MARKED:
    "Attendance already marked.",

  ATTENDANCE_MARK_FAILED:
    "Failed to mark attendance.",

  // ======================================================
  // EXAM
  // ======================================================

  EXAM_NOT_FOUND:
    "Exam not found.",

  EXAM_ALREADY_EXISTS:
    "Exam already exists.",

  EXAM_RESULT_NOT_FOUND:
    "Exam result not found.",

  RESULT_ALREADY_PUBLISHED:
    "Result already published.",

  // ======================================================
  // FEES
  // ======================================================

  FEE_NOT_FOUND:
    "Fee record not found.",

  FEE_ALREADY_PAID:
    "Fee already paid.",

  PAYMENT_FAILED:
    "Payment failed.",

  PAYMENT_NOT_FOUND:
    "Payment not found.",

  INVALID_PAYMENT_AMOUNT:
    "Invalid payment amount.",

  // ======================================================
  // TIMETABLE
  // ======================================================

  TIMETABLE_NOT_FOUND:
    "Timetable not found.",

  TIMETABLE_CONFLICT:
    "Timetable conflict detected.",

  // ======================================================
  // ASSIGNMENT
  // ======================================================

  ASSIGNMENT_NOT_FOUND:
    "Assignment not found.",

  ASSIGNMENT_ALREADY_SUBMITTED:
    "Assignment already submitted.",

  ASSIGNMENT_SUBMISSION_FAILED:
    "Failed to submit assignment.",

  // ======================================================
  // LIBRARY
  // ======================================================

  BOOK_NOT_FOUND:
    "Book not found.",

  BOOK_ALREADY_ISSUED:
    "Book already issued.",

  BOOK_OUT_OF_STOCK:
    "Book out of stock.",

  BOOK_RETURN_FAILED:
    "Failed to return book.",

  // ======================================================
  // TRANSPORT
  // ======================================================

  ROUTE_NOT_FOUND:
    "Transport route not found.",

  VEHICLE_NOT_FOUND:
    "Vehicle not found.",

  DRIVER_NOT_FOUND:
    "Driver not found.",

  // ======================================================
  // NOTIFICATION
  // ======================================================

  NOTIFICATION_SEND_FAILED:
    "Failed to send notification.",

  EMAIL_SEND_FAILED:
    "Failed to send email.",

  SMS_SEND_FAILED:
    "Failed to send SMS.",

  // ======================================================
  // DATABASE
  // ======================================================

  DATABASE_CONNECTION_FAILED:
    "Database connection failed.",

  DATABASE_QUERY_FAILED:
    "Database query failed.",

  TRANSACTION_FAILED:
    "Database transaction failed.",

} as const;