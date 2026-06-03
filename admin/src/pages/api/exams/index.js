import dbConnect from '../../../utils/db';
import { Exam } from '../../../models/Schemas';

export default async function handler(req, res) {
  await dbConnect();

  if (req.method === 'GET') {
    try {
      const exams = await Exam.find({}).populate('subject').sort({ date: 1 });
      return res.status(200).json({ success: true, data: exams });
    } catch (error) {
      return res.status(400).json({ success: false, message: error.message });
    }
  } else if (req.method === 'POST') {
    try {
      const { examId, title, class: className, subject, date, time, totalMarks, passingMarks } = req.body;

      if (!examId || !title || !className || !subject || !date || !time || !totalMarks || !passingMarks) {
        return res.status(400).json({ success: false, message: 'Please fill in all required fields' });
      }

      // Check duplicates
      const existing = await Exam.findOne({ examId });
      if (existing) {
        return res.status(400).json({ success: false, message: 'Exam ID already scheduled' });
      }

      const exam = new Exam({
        examId,
        title,
        class: className,
        subject,
        date,
        time,
        totalMarks: Number(totalMarks),
        passingMarks: Number(passingMarks)
      });

      await exam.save();
      const populated = await exam.populate('subject');
      return res.status(201).json({ success: true, data: populated });
    } catch (error) {
      return res.status(400).json({ success: false, message: error.message });
    }
  } else {
    res.setHeader('Allow', ['GET', 'POST']);
    return res.status(405).json({ success: false, message: `Method ${req.method} Not Allowed` });
  }
}
