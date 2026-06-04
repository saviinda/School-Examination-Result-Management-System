import dbConnect from '../../utils/db';
import { Student, Marks, Result, Subject, Exam } from '../../models/Schemas';

export default async function handler(req, res) {
  await dbConnect();

  if (req.method === 'GET') {
    const { studentId } = req.query;

    try {
      // 1. Fetch target student
      const queryId = studentId ? studentId.trim() : 'STD101';
      const student = await Student.findOne({ studentId: queryId });
      if (!student) {
        return res.status(404).json({ success: false, message: 'Student ID not found' });
      }

      // 2. Fetch all student marks
      const studentMarks = await Marks.find({ student: student._id })
        .populate('subject')
        .populate('exam');

      // 3. Fetch Class Averages & Top Scores dynamically
      // Aggregates average score and highest score grouped by subject ID
      const aggregateScores = await Marks.aggregate([
        {
          $group: {
            _id: '$subject',
            classAvg: { $avg: '$marksObtained' },
            topScore: { $max: '$marksObtained' }
          }
        }
      ]);

      // Map subject details to aggregate statistics
      const subjects = await Subject.find({});
      const classAverages = subjects.map(subj => {
        const stats = aggregateScores.find(a => String(a._id) === String(subj._id)) || { classAvg: 70, topScore: 80 };
        const studentMarkObj = studentMarks.find(m => String(m.subject?._id) === String(subj._id));
        return {
          subject: subj.name,
          subjectCode: subj.subjectCode,
          classAvg: Math.round(stats.classAvg * 10) / 10,
          topScore: stats.topScore,
          studentAvg: studentMarkObj ? studentMarkObj.marksObtained : 0
        };
      }).filter(item => item.studentAvg > 0 || item.classAvg > 70); // only show subjects with active data

      // 4. Fetch Historical GPA trends for the student
      const studentResults = await Result.find({ student: student._id })
        .populate('exam')
        .sort({ createdAt: 1 });

      const historicalTrends = studentResults.map(res => ({
        term: res.exam?.title || 'Exam Session',
        gpa: res.gpa,
        percentage: Math.round(res.percentage * 10) / 10
      }));

      return res.status(200).json({
        success: true,
        student: {
          studentId: student.studentId,
          firstName: student.firstName,
          lastName: student.lastName,
          class: student.class
        },
        classAverages,
        historicalTrends
      });

    } catch (error) {
      return res.status(500).json({ success: false, message: error.message });
    }
  } else {
    res.setHeader('Allow', ['GET']);
    return res.status(405).json({ success: false, message: `Method ${req.method} Not Allowed` });
  }
}
