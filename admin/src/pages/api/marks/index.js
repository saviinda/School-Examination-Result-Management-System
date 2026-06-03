import dbConnect from '../../../utils/db';
import { Marks, Result, Student, Exam } from '../../../models/Schemas';

// Helper function to calculate letter grade and GPA
function calculateGradeAndGpa(score, total) {
  const percentage = (score / total) * 100;
  let grade = 'F';
  let gpa = 0.0;
  let remarks = 'Needs significant improvement.';

  if (percentage >= 90) {
    grade = 'A+';
    gpa = 4.0;
    remarks = 'Excellent. Outstanding command of the subject matter.';
  } else if (percentage >= 80) {
    grade = 'A';
    gpa = 3.7;
    remarks = 'Great performance. Very strong capabilities demonstrated.';
  } else if (percentage >= 75) {
    grade = 'B+';
    gpa = 3.3;
    remarks = 'Above average. Consistent understanding shown.';
  } else if (percentage >= 70) {
    grade = 'B';
    gpa = 3.0;
    remarks = 'Good performance. Meets curriculum expectations.';
  } else if (percentage >= 60) {
    grade = 'C';
    gpa = 2.0;
    remarks = 'Satisfactory. Basic concepts understood.';
  } else if (percentage >= 50) {
    grade = 'D';
    gpa = 1.0;
    remarks = 'Passing. Requires additional focus and revision.';
  }

  return { percentage, grade, gpa, remarks };
}

export default async function handler(req, res) {
  await dbConnect();

  if (req.method === 'POST') {
    try {
      const { studentId, examId, subjectId, marksObtained } = req.body;

      if (!studentId || !examId || !subjectId || marksObtained === undefined) {
        return res.status(400).json({ success: false, message: 'Please provide all marks entry attributes' });
      }

      // Fetch Exam for total marks
      const exam = await Exam.findById(examId);
      if (!exam) {
        return res.status(404).json({ success: false, message: 'Exam schedule not found' });
      }

      const score = Number(marksObtained);
      if (score < 0 || score > exam.totalMarks) {
        return res.status(400).json({ success: false, message: `Marks obtained must be between 0 and ${exam.totalMarks}` });
      }

      // Find Student
      const studentObj = await Student.findOne({ studentId });
      if (!studentObj) {
        return res.status(404).json({ success: false, message: 'Student ID not found' });
      }

      // Save or Update individual marks
      const marks = await Marks.findOneAndUpdate(
        { student: studentObj._id, exam: examId, subject: subjectId },
        { marksObtained: score },
        { upsert: true, new: true }
      );

      // Perform grading evaluation
      const { percentage, grade, gpa, remarks } = calculateGradeAndGpa(score, exam.totalMarks);

      // Generate/Update compiled Result sheet
      const resultObj = await Result.findOneAndUpdate(
        { student: studentObj._id, exam: examId },
        {
          gpa,
          percentage,
          grade,
          remarks,
          isPublished: true
        },
        { upsert: true, new: true }
      );

      return res.status(200).json({
        success: true,
        message: 'Marks recorded and grading card generated!',
        marks,
        result: resultObj
      });

    } catch (error) {
      return res.status(400).json({ success: false, message: error.message });
    }
  } else {
    res.setHeader('Allow', ['POST']);
    return res.status(405).json({ success: false, message: `Method ${req.method} Not Allowed` });
  }
}
