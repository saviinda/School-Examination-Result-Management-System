import dbConnect from '../../../utils/db';
import { AdminUser } from '../../../models/Schemas';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET || 'SUPER_SECRET_ACADEMY_KEY_2026';

export default async function handler(req, res) {
  await dbConnect();

  if (req.method === 'POST') {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ success: false, message: 'Please provide email and password' });
    }

    try {
      // 1. Seed admin user on first run if database empty
      const adminCount = await AdminUser.countDocuments();
      if (adminCount === 0) {
        const hashedPassword = await bcrypt.hash('admin123', 10);
        const seedAdmin = new AdminUser({
          username: 'administrator',
          email: 'admin@apexacademy.com',
          passwordHash: hashedPassword,
          role: 'admin'
        });
        await seedAdmin.save();
      }

      // 2. Query admin user
      const admin = await AdminUser.findOne({ email: email.toLowerCase().trim() });
      if (!admin) {
        return res.status(401).json({ success: false, message: 'Unauthorized. Invalid credential records.' });
      }

      // 3. Match hash
      const isMatch = await bcrypt.compare(password, admin.passwordHash);
      if (!isMatch) {
        return res.status(401).json({ success: false, message: 'Unauthorized. Invalid credential records.' });
      }

      // 4. Generate JWT
      const token = jwt.sign(
        { id: admin._id, username: admin.username, role: admin.role },
        JWT_SECRET,
        { expiresIn: '7d' }
      );

      return res.status(200).json({
        success: true,
        token,
        email: admin.email,
        username: admin.username
      });

    } catch (error) {
      return res.status(500).json({ success: false, message: 'Server authentication failure. Please try again.' });
    }
  } else {
    res.setHeader('Allow', ['POST']);
    return res.status(405).json({ success: false, message: `Method ${req.method} Not Allowed` });
  }
}
