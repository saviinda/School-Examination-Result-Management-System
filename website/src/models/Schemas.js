import mongoose from 'mongoose';

// ==========================================
// 1. Admin Users Schema
// ==========================================
const AdminUserSchema = new mongoose.Schema({
  username: { type: String, required: true, unique: true },
  email: { type: String, required: true, unique: true },
  passwordHash: { type: String, required: true },
  role: { type: String, default: 'admin' },
  createdAt: { type: Date, default: Date.now }
});

// ==========================================
// 2. Students Schema
// ==========================================
const StudentSchema = new mongoose.Schema({
  studentId: { type: String, required: true, unique: true },
  firstName: { type: String, required: true },
  lastName: { type: String, required: true },
  email: { type: String, required: true },
  class: { type: String, required: true }, // e.g., "Class 10-A"
  grade: { type: String, required: true }, // e.g., "Grade 10"
  parentName: { type: String },
  parentContact: { type: String },
  status: { type: String, enum: ['active', 'inactive'], default: 'active' },
  createdAt: { type: Date, default: Date.now }
});

// ==========================================
// 3. Subjects Schema
// ==========================================
const SubjectSchema = new mongoose.Schema({
  subjectCode: { type: String, required: true, unique: true }, // e.g., "MATH101"
  name: { type: String, required: true },
  class: { type: String, required: true },
  teacherName: { type: String, required: true },
  description: { type: String },
  createdAt: { type: Date, default: Date.now }
});

// ==========================================
// 4. Exams Schema
// ==========================================
const ExamSchema = new mongoose.Schema({
  examId: { type: String, required: true, unique: true },
  title: { type: String, required: true },
  class: { type: String, required: true },
  subject: { type: mongoose.Schema.Types.ObjectId, ref: 'Subject', required: true },
  date: { type: Date, required: true },
  time: { type: String, required: true },
  totalMarks: { type: Number, required: true },
  passingMarks: { type: Number, required: true },
  isPublished: { type: Boolean, default: false },
  createdAt: { type: Date, default: Date.now }
});

// ==========================================
// 5. Marks Schema
// ==========================================
const MarksSchema = new mongoose.Schema({
  student: { type: mongoose.Schema.Types.ObjectId, ref: 'Student', required: true },
  exam: { type: mongoose.Schema.Types.ObjectId, ref: 'Exam', required: true },
  subject: { type: mongoose.Schema.Types.ObjectId, ref: 'Subject', required: true },
  marksObtained: { type: Number, required: true },
  submittedBy: { type: String, default: 'System Admin' },
  submittedAt: { type: Date, default: Date.now }
});

// ==========================================
// 6. Results Schema
// ==========================================
const ResultSchema = new mongoose.Schema({
  student: { type: mongoose.Schema.Types.ObjectId, ref: 'Student', required: true },
  exam: { type: mongoose.Schema.Types.ObjectId, ref: 'Exam', required: true },
  gpa: { type: Number, required: true },
  percentage: { type: Number, required: true },
  grade: { type: String, required: true }, // A+, A, B, etc.
  remarks: { type: String },
  isPublished: { type: Boolean, default: false },
  createdAt: { type: Date, default: Date.now }
});

// ==========================================
// 7. Contact Messages Schema
// ==========================================
const ContactMessageSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true },
  subject: { type: String, required: true },
  message: { type: String, required: true },
  status: { type: String, enum: ['unread', 'read'], default: 'unread' },
  submittedAt: { type: Date, default: Date.now }
});

export const AdminUser = mongoose.models.AdminUser || mongoose.model('AdminUser', AdminUserSchema);
export const Student = mongoose.models.Student || mongoose.model('Student', StudentSchema);
export const Subject = mongoose.models.Subject || mongoose.model('Subject', SubjectSchema);
export const Exam = mongoose.models.Exam || mongoose.model('Exam', ExamSchema);
export const Marks = mongoose.models.Marks || mongoose.model('Marks', MarksSchema);
export const Result = mongoose.models.Result || mongoose.model('Result', ResultSchema);
export const ContactMessage = mongoose.models.ContactMessage || mongoose.model('ContactMessage', ContactMessageSchema);
