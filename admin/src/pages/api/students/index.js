import dbConnect from '../../../utils/db';
import { Student } from '../../../models/Schemas';

export default async function handler(req, res) {
  await dbConnect();

  if (req.method === 'GET') {
    try {
      const students = await Student.find({}).sort({ studentId: 1 });
      return res.status(200).json({ success: true, data: students });
    } catch (error) {
      return res.status(400).json({ success: false, message: error.message });
    }
  } else if (req.method === 'POST') {
    try {
      const { studentId, firstName, lastName, email, class: className, grade, parentName, parentContact } = req.body;

      if (!studentId || !firstName || !lastName || !email || !className || !grade) {
        return res.status(400).json({ success: false, message: 'Please fill in all required fields' });
      }

      // Check if studentId already exists
      const existing = await Student.findOne({ studentId });
      if (existing) {
        return res.status(400).json({ success: false, message: 'Student ID already registered' });
      }

      const student = new Student({
        studentId,
        firstName,
        lastName,
        email,
        class: className,
        grade,
        parentName,
        parentContact
      });

      await student.save();
      return res.status(201).json({ success: true, data: student });
    } catch (error) {
      return res.status(400).json({ success: false, message: error.message });
    }
  } else {
    res.setHeader('Allow', ['GET', 'POST']);
    return res.status(405).json({ success: false, message: `Method ${req.method} Not Allowed` });
  }
}
