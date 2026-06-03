import dbConnect from '../../../utils/db';
import { ContactMessage } from '../../../models/Schemas';

export default async function handler(req, res) {
  await dbConnect();
  const { id } = req.query;

  if (req.method === 'DELETE') {
    try {
      const message = await ContactMessage.findByIdAndDelete(id);
      if (!message) {
        return res.status(404).json({ success: false, message: 'Message not found' });
      }
      return res.status(200).json({ success: true, message: 'Message deleted successfully' });
    } catch (error) {
      return res.status(400).json({ success: false, message: error.message });
    }
  } else if (req.method === 'PUT') {
    try {
      const { status } = req.body;
      const message = await ContactMessage.findByIdAndUpdate(id, { status }, { new: true });
      if (!message) {
        return res.status(404).json({ success: false, message: 'Message not found' });
      }
      return res.status(200).json({ success: true, data: message });
    } catch (error) {
      return res.status(400).json({ success: false, message: error.message });
    }
  } else {
    res.setHeader('Allow', ['DELETE', 'PUT']);
    return res.status(405).json({ success: false, message: `Method ${req.method} Not Allowed` });
  }
}
