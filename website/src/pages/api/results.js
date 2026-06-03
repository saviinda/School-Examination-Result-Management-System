import dbConnect from '../../utils/db';
import { Student, Result, Marks, Exam, Subject } from '../../models/Schemas';

export default async function handler(req, res) {
  await dbConnect();

  if (req.method === 'GET') {
    const { studentId } = req.query;

    if (!studentId) {
      return res.status(400).json({ success: false, message: 'Please provide a valid Student ID' });
    }

    try {
      // Find Student
      const student = await Student.findOne({ studentId: studentId.trim() });
      if (!student) {
        return res.status(404).json({ success: false, message: 'No student record found with this ID' });
      }

      // Find Results generated for this student
      const results = await Result.find({ student: student._id })
        .populate({
          path: 'exam',
          populate: { path: 'subject' }
        })
        .sort({ createdAt: -1 });

      // Find individual subject Marks for details
      const marks = await Marks.find({ student: student._id })
        .populate('exam')
        .populate('subject');

      return res.status(200).json({
        success: true,
        student,
        results,
        marks
      });
    } catch (error) {
      return res.status(500).json({ success: false, message: error.message });
    }
  } else {
    res.setHeader('Allow', ['GET']);
    return res.status(405).json({ success: false, message: `Method ${req.method} Not Allowed` });
  }
}
