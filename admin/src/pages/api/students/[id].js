import dbConnect from '../../../utils/db';
import { Student } from '../../../models/Schemas';

export default async function handler(req, res) {
  await dbConnect();
  const { id } = req.query;

  if (req.method === 'PUT') {
    try {
      const { firstName, lastName, email, class: className, grade, parentName, parentContact, status } = req.body;

      const student = await Student.findByIdAndUpdate(
        id,
        { firstName, lastName, email, class: className, grade, parentName, parentContact, status },
        { new: true, runValidators: true }
      );

      if (!student) {
        return res.status(404).json({ success: false, message: 'Student not found' });
      }

      return res.status(200).json({ success: true, data: student });
    } catch (error) {
      return res.status(400).json({ success: false, message: error.message });
    }
  } else if (req.method === 'DELETE') {
    try {
      const student = await Student.findByIdAndDelete(id);
      if (!student) {
        return res.status(404).json({ success: false, message: 'Student not found' });
      }
      return res.status(200).json({ success: true, message: 'Student record deleted successfully' });
    } catch (error) {
      return res.status(400).json({ success: false, message: error.message });
    }
  } else {
    res.setHeader('Allow', ['PUT', 'DELETE']);
    return res.status(405).json({ success: false, message: `Method ${req.method} Not Allowed` });
  }
}
