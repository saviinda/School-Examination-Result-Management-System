const dns = require('dns');
dns.setServers(['8.8.8.8', '8.8.4.4']);

const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const MONGODB_URI = 'mongodb+srv://savinda:sdlove01@cluster0.9ucw66b.mongodb.net/school_management?appName=Cluster0';

// ==========================================
// 1. Define Standalone Schemas in Seeder
// ==========================================
const AdminUserSchema = new mongoose.Schema({
  username: String,
  email: String,
  passwordHash: String,
  role: String,
  createdAt: { type: Date, default: Date.now }
});

const StudentSchema = new mongoose.Schema({
  studentId: { type: String, unique: true },
  firstName: String,
  lastName: String,
  email: String,
  class: String,
  grade: String,
  parentName: String,
  parentContact: String,
  status: { type: String, default: 'active' },
  createdAt: { type: Date, default: Date.now }
});

const SubjectSchema = new mongoose.Schema({
  subjectCode: { type: String, unique: true },
  name: String,
  class: String,
  teacherName: String,
  description: String,
  createdAt: { type: Date, default: Date.now }
});

const ExamSchema = new mongoose.Schema({
  examId: { type: String, unique: true },
  title: String,
  class: String,
  subject: { type: mongoose.Schema.Types.ObjectId, ref: 'Subject' },
  date: Date,
  time: String,
  totalMarks: Number,
  passingMarks: Number,
  isPublished: { type: Boolean, default: false },
  createdAt: { type: Date, default: Date.now }
});

const MarksSchema = new mongoose.Schema({
  student: { type: mongoose.Schema.Types.ObjectId, ref: 'Student' },
  exam: { type: mongoose.Schema.Types.ObjectId, ref: 'Exam' },
  subject: { type: mongoose.Schema.Types.ObjectId, ref: 'Subject' },
  marksObtained: Number,
  submittedBy: { type: String, default: 'System Admin' },
  submittedAt: { type: Date, default: Date.now }
});

const ResultSchema = new mongoose.Schema({
  student: { type: mongoose.Schema.Types.ObjectId, ref: 'Student' },
  exam: { type: mongoose.Schema.Types.ObjectId, ref: 'Exam' },
  gpa: Number,
  percentage: Number,
  grade: String,
  remarks: String,
  isPublished: { type: Boolean, default: false },
  createdAt: { type: Date, default: Date.now }
});

const ContactMessageSchema = new mongoose.Schema({
  name: String,
  email: String,
  subject: String,
  message: String,
  status: { type: String, default: 'unread' },
  submittedAt: { type: Date, default: Date.now }
});

// Compile Models
const AdminUser = mongoose.models.AdminUser || mongoose.model('AdminUser', AdminUserSchema);
const Student = mongoose.models.Student || mongoose.model('Student', StudentSchema);
const Subject = mongoose.models.Subject || mongoose.model('Subject', SubjectSchema);
const Exam = mongoose.models.Exam || mongoose.model('Exam', ExamSchema);
const Marks = mongoose.models.Marks || mongoose.model('Marks', MarksSchema);
const Result = mongoose.models.Result || mongoose.model('Result', ResultSchema);
const ContactMessage = mongoose.models.ContactMessage || mongoose.model('ContactMessage', ContactMessageSchema);

// Helper for Grade/GPA calculations
function calculateGradeAndGpa(score, total) {
  const percentage = (score / total) * 100;
  let grade = 'F';
  let gpa = 0.0;
  let remarks = 'Needs significant focus and additional tutoring.';

  if (percentage >= 90) {
    grade = 'A+';
    gpa = 4.0;
    remarks = 'Excellent score. Exceptional comprehension demonstrated.';
  } else if (percentage >= 80) {
    grade = 'A';
    gpa = 3.7;
    remarks = 'Great progress. Displays consistent capability in the course.';
  } else if (percentage >= 75) {
    grade = 'B+';
    gpa = 3.3;
    remarks = 'Good work. Consistently active and analytical.';
  } else if (percentage >= 70) {
    grade = 'B';
    gpa = 3.0;
    remarks = 'Satisfactory performance. Meets overall curriculum parameters.';
  } else if (percentage >= 60) {
    grade = 'C';
    gpa = 2.0;
    remarks = 'Passed. Understanding of basic concepts is solid.';
  } else if (percentage >= 50) {
    grade = 'D';
    gpa = 1.0;
    remarks = 'Needs improvement. Recommend regular revision exercises.';
  }

  return { percentage, grade, gpa, remarks };
}

// ==========================================
// 2. Seeding Core Logic
// ==========================================
async function seedDatabase() {
  console.log('Connecting to database...');
  await mongoose.connect(MONGODB_URI);
  console.log('Connected to MongoDB. Purging existing database tables...');

  // Reset Collections
  await AdminUser.deleteMany({});
  await Student.deleteMany({});
  await Subject.deleteMany({});
  await Exam.deleteMany({});
  await Marks.deleteMany({});
  await Result.deleteMany({});
  await ContactMessage.deleteMany({});

  console.log('Database tables cleared successfully.');

  // 1. Seed Admin Users
  console.log('Seeding administrative users...');
  const passwordHash = await bcrypt.hash('admin123', 10);
  const admin = new AdminUser({
    username: 'administrator',
    email: 'admin@apexacademy.com',
    passwordHash: passwordHash,
    role: 'admin'
  });
  await admin.save();
  console.log('Admin user registered: admin@apexacademy.com / admin123');

  // 2. Seed Subjects
  console.log('Seeding course subjects...');
  const subjectsData = [
    { subjectCode: 'MATH101', name: 'Advanced Mathematics', class: 'Class 10-A', teacherName: 'Dr. John Miller', description: 'Calculus, advanced algebraic theorems, and functions.' },
    { subjectCode: 'PHYS101', name: 'Quantum Physics Intro', class: 'Class 10-A', teacherName: 'Prof. Alan Turing', description: 'Wave mechanics, mechanics, and particle behavior.' },
    { subjectCode: 'CHEM102', name: 'Organic Chemistry', class: 'Class 10-B', teacherName: 'Mrs. Marie Curie', description: 'Chemical interactions and laboratory practice standards.' },
    { subjectCode: 'ENG201', name: 'English Literature & Composition', class: 'Class 10-B', teacherName: 'Mr. William Shakespeare', description: 'Critical text analyses and prose structures.' },
    { subjectCode: 'COMP401', name: 'Computer Science & Algorithms', class: 'Class 10-A', teacherName: 'Ms. Grace Hopper', description: 'Intro to binary logs, data formats, and logic structures.' }
  ];

  const createdSubjects = await Subject.insertMany(subjectsData);
  console.log(`Successfully seeded ${createdSubjects.length} academic subjects.`);

  // Mapping subjects by code for easy references
  const subMap = {};
  createdSubjects.forEach(s => { subMap[s.subjectCode] = s; });

  // 3. Seed Students
  console.log('Seeding student registry...');
  const studentsData = [
    { studentId: 'STD101', firstName: 'Julian', lastName: 'Alexander', email: 'julian@apexacademy.com', class: 'Class 10-A', grade: 'Grade 10', parentName: 'Robert Alexander', parentContact: '+94 77 123 4567' },
    { studentId: 'STD102', firstName: 'Emily', lastName: 'Watson', email: 'emily@apexacademy.com', class: 'Class 10-A', grade: 'Grade 10', parentName: 'Mark Watson', parentContact: '+94 77 987 6543' },
    { studentId: 'STD103', firstName: 'Marcus', lastName: 'Silva', email: 'marcus@apexacademy.com', class: 'Class 10-B', grade: 'Grade 10', parentName: 'Dilan Silva', parentContact: '+94 71 555 4321' },
    { studentId: 'STD104', firstName: 'Sophia', lastName: 'De Alwis', email: 'sophia@apexacademy.com', class: 'Class 10-B', grade: 'Grade 10', parentName: 'Kamal De Alwis', parentContact: '+94 72 232 4455' },
    { studentId: 'STD105', firstName: 'Lucas', lastName: 'Fernando', email: 'lucas@apexacademy.com', class: 'Class 10-A', grade: 'Grade 10', parentName: 'Nihal Fernando', parentContact: '+94 77 444 8888' }
  ];

  const createdStudents = await Student.insertMany(studentsData);
  console.log(`Successfully seeded ${createdStudents.length} student records.`);

  // 4. Seed Exams
  console.log('Scheduling examination timetables...');
  const examsData = [
    { examId: 'EX101', title: 'Midterm Theory Evaluation', class: 'Class 10-A', subject: subMap['MATH101']._id, date: new Date('2026-06-15T09:00:00.000Z'), time: '09:00 AM - 11:30 AM', totalMarks: 100, passingMarks: 40, isPublished: true },
    { examId: 'EX102', title: 'Quantum Foundations Paper', class: 'Class 10-A', subject: subMap['PHYS101']._id, date: new Date('2026-06-18T09:00:00.000Z'), time: '09:00 AM - 11:00 AM', totalMarks: 80, passingMarks: 32, isPublished: true },
    { examId: 'EX103', title: 'Practical Laboratory Test', class: 'Class 10-B', subject: subMap['CHEM102']._id, date: new Date('2026-06-20T13:00:00.000Z'), time: '01:00 PM - 03:00 PM', totalMarks: 50, passingMarks: 20, isPublished: true },
    { examId: 'EX104', title: 'Modern Prose & Composition', class: 'Class 10-B', subject: subMap['ENG201']._id, date: new Date('2026-06-25T10:00:00.000Z'), time: '10:00 AM - 12:00 PM', totalMarks: 100, passingMarks: 40, isPublished: true },
    { examId: 'EX105', title: 'Binary Logic Assessment', class: 'Class 10-A', subject: subMap['COMP401']._id, date: new Date('2026-06-28T09:00:00.000Z'), time: '09:00 AM - 11:00 AM', totalMarks: 100, passingMarks: 40, isPublished: true }
  ];

  const createdExams = await Exam.insertMany(examsData);
  console.log(`Successfully seeded ${createdExams.length} examinations.`);

  // 5. Seed Marks & Generate Results Cards
  console.log('Calculating grades and compiling student results...');

  // Helper arrays
  const classAStudents = createdStudents.filter(s => s.class === 'Class 10-A');
  const classBStudents = createdStudents.filter(s => s.class === 'Class 10-B');

  // Exam references
  const examMath = createdExams.find(e => e.examId === 'EX101');
  const examPhys = createdExams.find(e => e.examId === 'EX102');
  const examChem = createdExams.find(e => e.examId === 'EX103');
  const examEng = createdExams.find(e => e.examId === 'EX104');
  const examComp = createdExams.find(e => e.examId === 'EX105');

  // 5.1 Scores for Class 10-A (Julian, Emily, Lucas)
  // Julian: MATH=92, PHYS=72 (90% of 80), COMP=98
  const marksData = [
    // Julian
    { student: classAStudents[0]._id, exam: examMath._id, subject: subMap['MATH101']._id, marksObtained: 92 },
    { student: classAStudents[0]._id, exam: examPhys._id, subject: subMap['PHYS101']._id, marksObtained: 72 }, // 72/80 = 90%
    { student: classAStudents[0]._id, exam: examComp._id, subject: subMap['COMP401']._id, marksObtained: 98 },

    // Emily
    { student: classAStudents[1]._id, exam: examMath._id, subject: subMap['MATH101']._id, marksObtained: 85 },
    { student: classAStudents[1]._id, exam: examPhys._id, subject: subMap['PHYS101']._id, marksObtained: 64 }, // 64/80 = 80%
    { student: classAStudents[1]._id, exam: examComp._id, subject: subMap['COMP401']._id, marksObtained: 90 },

    // Lucas
    { student: classAStudents[2]._id, exam: examMath._id, subject: subMap['MATH101']._id, marksObtained: 74 },
    { student: classAStudents[2]._id, exam: examPhys._id, subject: subMap['PHYS101']._id, marksObtained: 52 }, // 52/80 = 65%
    { student: classAStudents[2]._id, exam: examComp._id, subject: subMap['COMP401']._id, marksObtained: 82 },

    // 5.2 Scores for Class 10-B (Marcus, Sophia)
    // Marcus
    { student: classBStudents[0]._id, exam: examChem._id, subject: subMap['CHEM102']._id, marksObtained: 42 }, // 42/50 = 84%
    { student: classBStudents[0]._id, exam: examEng._id, subject: subMap['ENG201']._id, marksObtained: 88 },

    // Sophia
    { student: classBStudents[1]._id, exam: examChem._id, subject: subMap['CHEM102']._id, marksObtained: 38 }, // 38/50 = 76%
    { student: classBStudents[1]._id, exam: examEng._id, subject: subMap['ENG201']._id, marksObtained: 92 }
  ];

  await Marks.insertMany(marksData);

  // 5.3 Generate Compiled Result summaries based on these scores
  const resultsData = [
    // Julian
    { student: classAStudents[0]._id, exam: examMath._id, ...calculateGradeAndGpa(92, 100), isPublished: true },
    { student: classAStudents[0]._id, exam: examPhys._id, ...calculateGradeAndGpa(72, 80), isPublished: true },
    { student: classAStudents[0]._id, exam: examComp._id, ...calculateGradeAndGpa(98, 100), isPublished: true },

    // Emily
    { student: classAStudents[1]._id, exam: examMath._id, ...calculateGradeAndGpa(85, 100), isPublished: true },
    { student: classAStudents[1]._id, exam: examPhys._id, ...calculateGradeAndGpa(64, 80), isPublished: true },
    { student: classAStudents[1]._id, exam: examComp._id, ...calculateGradeAndGpa(90, 100), isPublished: true },

    // Lucas
    { student: classAStudents[2]._id, exam: examMath._id, ...calculateGradeAndGpa(74, 100), isPublished: true },
    { student: classAStudents[2]._id, exam: examPhys._id, ...calculateGradeAndGpa(52, 80), isPublished: true },
    { student: classAStudents[2]._id, exam: examComp._id, ...calculateGradeAndGpa(82, 100), isPublished: true },

    // Marcus
    { student: classBStudents[0]._id, exam: examChem._id, ...calculateGradeAndGpa(42, 50), isPublished: true },
    { student: classBStudents[0]._id, exam: examEng._id, ...calculateGradeAndGpa(88, 100), isPublished: true },

    // Sophia
    { student: classBStudents[1]._id, exam: examChem._id, ...calculateGradeAndGpa(38, 50), isPublished: true },
    { student: classBStudents[1]._id, exam: examEng._id, ...calculateGradeAndGpa(92, 100), isPublished: true }
  ];

  await Result.insertMany(resultsData);
  console.log('Result aggregates generated and compiled successfully.');

  // 6. Seed Contact Inquiries
  console.log('Seeding message inquiries...');
  const messagesData = [
    { name: 'Robert Watson', email: 'robert@watsontech.com', subject: 'Math Grade Review', message: 'Hi Administration, my daughter Emily Watson received a B+ in Advanced Math. We would like to request an official evaluation review of her midterm theory answers.', status: 'unread' },
    { name: 'Maria Silva', email: 'maria.s@mymail.com', subject: 'Quantum Physics Syllabus', message: 'Hello! I would like to request details regarding the recommended textbook for Class 10-A Quantum Physics Intro.', status: 'unread' },
    { name: 'Kamal De Alwis', email: 'kamal.dealwis@gmail.com', subject: 'Class B Timetable Changes', message: 'Dear Registrar, I noticed the practical lab test time is scheduled for 1:00 PM. Does it clash with standard sports sessions?', status: 'unread' }
  ];

  await ContactMessage.insertMany(messagesData);
  console.log('Successfully seeded public inquiry messages.');

  console.log('==========================================');
  console.log('🎉 SEED COMPLETED SUCCESSFULLY!');
  console.log('MongoDB populated with full, realistic academic data.');
  console.log('==========================================');

  await mongoose.disconnect();
}

seedDatabase().catch(err => {
  console.error('Error during database seed:', err);
  process.exit(1);
});
