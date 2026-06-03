import dbConnect from '../../utils/db';
import { Exam } from '../../models/Schemas';

export default async function handler(req, res) {
  await dbConnect();

  if (req.method === 'GET') {
    try {
      const exams = await Exam.find({}).populate('subject').sort({ date: 1 });
      return res.status(200).json({ success: true, data: exams });
    } catch (error) {
      return res.status(400).json({ success: false, message: error.message });
    }
  } else {
    res.setHeader('Allow', ['GET']);
    return res.status(405).json({ success: false, message: `Method ${req.method} Not Allowed` });
  }
}
