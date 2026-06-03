import dbConnect from '../../utils/db';
import { ContactMessage } from '../../models/Schemas';
import { z } from 'zod';

const contactSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Please enter a valid email address'),
  subject: z.string().min(3, 'Subject must be at least 3 characters'),
  message: z.string().min(10, 'Message must be at least 10 characters')
});

export default async function handler(req, res) {
  await dbConnect();

  if (req.method === 'POST') {
    try {
      const parsedBody = contactSchema.parse(req.body);

      // Save to database
      const newMessage = new ContactMessage({
        name: parsedBody.name,
        email: parsedBody.email,
        subject: parsedBody.subject,
        message: parsedBody.message
      });

      await newMessage.save();

      return res.status(200).json({ success: true, message: 'Message submitted successfully!' });
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ success: false, message: error.errors[0].message });
      }
      return res.status(500).json({ success: false, message: 'Server error, please try again later.' });
    }
  } else {
    res.setHeader('Allow', ['POST']);
    return res.status(405).json({ success: false, message: `Method ${req.method} Not Allowed` });
  }
}
