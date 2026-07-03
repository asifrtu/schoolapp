export const ERROR_CODES = {

  // ======================================================
  // COMMON
  // ======================================================

  INTERNAL_SERVER_ERROR:
    "INTERNAL_SERVER_ERROR",

  BAD_REQUEST:
    "BAD_REQUEST",

  VALIDATION_ERROR:
    "VALIDATION_ERROR",

  NOT_FOUND:
    "NOT_FOUND",

  FORBIDDEN:
    "FORBIDDEN",

  UNAUTHORIZED:
    "UNAUTHORIZED",

  TOO_MANY_REQUESTS:
    "TOO_MANY_REQUESTS",

  SERVICE_UNAVAILABLE:
    "SERVICE_UNAVAILABLE",

  INVALID_ID:
    "INVALID_ID",

  DUPLICATE_ENTRY:
    "DUPLICATE_ENTRY",

  DATA_NOT_FOUND:
    "DATA_NOT_FOUND",

  FILE_UPLOAD_FAILED:
    "FILE_UPLOAD_FAILED",

  FILE_TOO_LARGE:
    "FILE_TOO_LARGE",

  INVALID_FILE_TYPE:
    "INVALID_FILE_TYPE",

  // ======================================================
  // AUTH
  // ======================================================

  INVALID_CREDENTIALS:
    "INVALID_CREDENTIALS",

  LOGIN_REQUIRED:
    "LOGIN_REQUIRED",

  TOKEN_EXPIRED:
    "TOKEN_EXPIRED",

  INVALID_TOKEN:
    "INVALID_TOKEN",

  ACCESS_DENIED:
    "ACCESS_DENIED",

  ACCOUNT_DISABLED:
    "ACCOUNT_DISABLED",

  ACCOUNT_LOCKED:
    "ACCOUNT_LOCKED",

  PASSWORD_INCORRECT:
    "PASSWORD_INCORRECT",

  PASSWORD_REQUIRED:
    "PASSWORD_REQUIRED",

  PASSWORD_MISMATCH:
    "PASSWORD_MISMATCH",

  OLD_PASSWORD_INCORRECT:
    "OLD_PASSWORD_INCORRECT",

  PASSWORD_RESET_FAILED:
    "PASSWORD_RESET_FAILED",

  PASSWORD_RESET_TOKEN_INVALID:
    "PASSWORD_RESET_TOKEN_INVALID",

  PASSWORD_RESET_TOKEN_EXPIRED:
    "PASSWORD_RESET_TOKEN_EXPIRED",

  EMAIL_ALREADY_VERIFIED:
    "EMAIL_ALREADY_VERIFIED",

  EMAIL_NOT_VERIFIED:
    "EMAIL_NOT_VERIFIED",

  OTP_INVALID:
    "OTP_INVALID",

  OTP_EXPIRED:
    "OTP_EXPIRED",

  OTP_VERIFICATION_FAILED:
    "OTP_VERIFICATION_FAILED",

  // ======================================================
  // USER
  // ======================================================

  USER_NOT_FOUND:
    "USER_NOT_FOUND",

  USER_ALREADY_EXISTS:
    "USER_ALREADY_EXISTS",

  USER_CREATION_FAILED:
    "USER_CREATION_FAILED",

  USER_UPDATE_FAILED:
    "USER_UPDATE_FAILED",

  USER_DELETE_FAILED:
    "USER_DELETE_FAILED",

  USERNAME_ALREADY_EXISTS:
    "USERNAME_ALREADY_EXISTS",

  EMAIL_ALREADY_EXISTS:
    "EMAIL_ALREADY_EXISTS",

  PHONE_ALREADY_EXISTS:
    "PHONE_ALREADY_EXISTS",

  PROFILE_NOT_FOUND:
    "PROFILE_NOT_FOUND",

  // ======================================================
  // STUDENT
  // ======================================================

  STUDENT_NOT_FOUND:
    "STUDENT_NOT_FOUND",

  STUDENT_ALREADY_EXISTS:
    "STUDENT_ALREADY_EXISTS",

  STUDENT_CREATION_FAILED:
    "STUDENT_CREATION_FAILED",

  STUDENT_UPDATE_FAILED:
    "STUDENT_UPDATE_FAILED",

  STUDENT_DELETE_FAILED:
    "STUDENT_DELETE_FAILED",

  STUDENT_ALREADY_ASSIGNED:
    "STUDENT_ALREADY_ASSIGNED",

  STUDENT_NOT_ASSIGNED:
    "STUDENT_NOT_ASSIGNED",

  INVALID_STUDENT_DATA:
    "INVALID_STUDENT_DATA",

  // ======================================================
  // TEACHER
  // ======================================================

  TEACHER_NOT_FOUND:
    "TEACHER_NOT_FOUND",

  TEACHER_ALREADY_EXISTS:
    "TEACHER_ALREADY_EXISTS",

  TEACHER_CREATION_FAILED:
    "TEACHER_CREATION_FAILED",

  TEACHER_UPDATE_FAILED:
    "TEACHER_UPDATE_FAILED",

  TEACHER_DELETE_FAILED:
    "TEACHER_DELETE_FAILED",

  // ======================================================
  // PARENT
  // ======================================================

  PARENT_NOT_FOUND:
    "PARENT_NOT_FOUND",

  PARENT_ALREADY_EXISTS:
    "PARENT_ALREADY_EXISTS",

  // ======================================================
  // CLASS
  // ======================================================

  CLASS_NOT_FOUND:
    "CLASS_NOT_FOUND",

  CLASS_ALREADY_EXISTS:
    "CLASS_ALREADY_EXISTS",

  CLASS_CREATION_FAILED:
    "CLASS_CREATION_FAILED",

  CLASS_UPDATE_FAILED:
    "CLASS_UPDATE_FAILED",

  CLASS_DELETE_FAILED:
    "CLASS_DELETE_FAILED",

  CLASS_CAPACITY_FULL:
    "CLASS_CAPACITY_FULL",

  // ======================================================
  // SUBJECT
  // ======================================================

  SUBJECT_NOT_FOUND:
    "SUBJECT_NOT_FOUND",

  SUBJECT_ALREADY_EXISTS:
    "SUBJECT_ALREADY_EXISTS",

  // ======================================================
  // ATTENDANCE
  // ======================================================

  ATTENDANCE_NOT_FOUND:
    "ATTENDANCE_NOT_FOUND",

  ATTENDANCE_ALREADY_MARKED:
    "ATTENDANCE_ALREADY_MARKED",

  ATTENDANCE_MARK_FAILED:
    "ATTENDANCE_MARK_FAILED",

  // ======================================================
  // EXAM
  // ======================================================

  EXAM_NOT_FOUND:
    "EXAM_NOT_FOUND",

  EXAM_ALREADY_EXISTS:
    "EXAM_ALREADY_EXISTS",

  EXAM_RESULT_NOT_FOUND:
    "EXAM_RESULT_NOT_FOUND",

  RESULT_ALREADY_PUBLISHED:
    "RESULT_ALREADY_PUBLISHED",

  // ======================================================
  // FEES
  // ======================================================

  FEE_NOT_FOUND:
    "FEE_NOT_FOUND",

  FEE_ALREADY_PAID:
    "FEE_ALREADY_PAID",

  PAYMENT_FAILED:
    "PAYMENT_FAILED",

  PAYMENT_NOT_FOUND:
    "PAYMENT_NOT_FOUND",

  INVALID_PAYMENT_AMOUNT:
    "INVALID_PAYMENT_AMOUNT",

  // ======================================================
  // TIMETABLE
  // ======================================================

  TIMETABLE_NOT_FOUND:
    "TIMETABLE_NOT_FOUND",

  TIMETABLE_CONFLICT:
    "TIMETABLE_CONFLICT",

  // ======================================================
  // ASSIGNMENT
  // ======================================================

  ASSIGNMENT_NOT_FOUND:
    "ASSIGNMENT_NOT_FOUND",

  ASSIGNMENT_ALREADY_SUBMITTED:
    "ASSIGNMENT_ALREADY_SUBMITTED",

  ASSIGNMENT_SUBMISSION_FAILED:
    "ASSIGNMENT_SUBMISSION_FAILED",

  // ======================================================
  // LIBRARY
  // ======================================================

  BOOK_NOT_FOUND:
    "BOOK_NOT_FOUND",

  BOOK_ALREADY_ISSUED:
    "BOOK_ALREADY_ISSUED",

  BOOK_OUT_OF_STOCK:
    "BOOK_OUT_OF_STOCK",

  BOOK_RETURN_FAILED:
    "BOOK_RETURN_FAILED",

  // ======================================================
  // TRANSPORT
  // ======================================================

  ROUTE_NOT_FOUND:
    "ROUTE_NOT_FOUND",

  VEHICLE_NOT_FOUND:
    "VEHICLE_NOT_FOUND",

  DRIVER_NOT_FOUND:
    "DRIVER_NOT_FOUND",

  // ======================================================
  // NOTIFICATION
  // ======================================================

  NOTIFICATION_SEND_FAILED:
    "NOTIFICATION_SEND_FAILED",

  EMAIL_SEND_FAILED:
    "EMAIL_SEND_FAILED",

  SMS_SEND_FAILED:
    "SMS_SEND_FAILED",

  // ======================================================
  // DATABASE
  // ======================================================

  DATABASE_CONNECTION_FAILED:
    "DATABASE_CONNECTION_FAILED",

  DATABASE_QUERY_FAILED:
    "DATABASE_QUERY_FAILED",

  TRANSACTION_FAILED:
    "TRANSACTION_FAILED",

} as const;