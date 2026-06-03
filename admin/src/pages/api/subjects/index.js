import dbConnect from '../../../utils/db';
import { Subject } from '../../../models/Schemas';

export default async function handler(req, res) {
  await dbConnect();

  if (req.method === 'GET') {
    try {
      const subjects = await Subject.find({}).sort({ class: 1, name: 1 });
      return res.status(200).json({ success: true, data: subjects });
    } catch (error) {
      return res.status(400).json({ success: false, message: error.message });
    }
  } else if (req.method === 'POST') {
    try {
      const { subjectCode, name, class: className, teacherName, description } = req.body;

      if (!subjectCode || !name || !className || !teacherName) {
        return res.status(400).json({ success: false, message: 'Please fill in all required fields' });
      }

      // Check duplicate
      const existing = await Subject.findOne({ subjectCode });
      if (existing) {
        return res.status(400).json({ success: false, message: 'Subject Code already exists' });
      }

      const subject = new Subject({
        subjectCode,
        name,
        class: className,
        teacherName,
        description
      });

      await subject.save();
      return res.status(201).json({ success: true, data: subject });
    } catch (error) {
      return res.status(400).json({ success: false, message: error.message });
    }
  } else {
    res.setHeader('Allow', ['GET', 'POST']);
    return res.status(405).json({ success: false, message: `Method ${req.method} Not Allowed` });
  }
}
