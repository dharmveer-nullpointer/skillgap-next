import { NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import Skill from '@/lib/models/Skill';
import Course from '@/lib/models/Course';
import User from '@/lib/models/User';
import { verifyToken } from '@/lib/auth';

export async function POST(request) {
  try {
    await connectDB();
    const { currentSkills = [], targetSector, targetRole } = await request.json();

    if (!targetSector)
      return NextResponse.json({ success: false, error: 'targetSector is required.' }, { status: 400 });

    // ── Fetch all skills for this sector ──
    const sectorSkills = await Skill.find({ category: targetSector });
    const requiredSkillNames = sectorSkills.map(s => s.name);
    const normalizedUserSkills = currentSkills.map(s => s.toLowerCase().trim());

    const strongSkills = requiredSkillNames.filter(s => normalizedUserSkills.includes(s.toLowerCase()));
    const missingSkills = requiredSkillNames.filter(s => !normalizedUserSkills.includes(s.toLowerCase()));

    const totalRequired = requiredSkillNames.length;
    const readinessScore = totalRequired > 0 ? Math.round((strongSkills.length / totalRequired) * 100) : 0;

    let verdict;
    if (readinessScore >= 75) verdict = '🏆 Highly Prepared';
    else if (readinessScore >= 50) verdict = '✅ On Track';
    else if (readinessScore >= 25) verdict = '📚 Needs Work';
    else verdict = '🚀 Just Starting';

    // ── Recommended courses for missing skills ──
    const recommendedCourses = await Course.find({
      $or: [
        { sector: targetSector },
        { skills: { $in: missingSkills.slice(0, 5) } },
      ],
    }).limit(6);

    // ── Save to user profile if authenticated ──
    const authHeader = request.headers.get('authorization');
    if (authHeader?.startsWith('Bearer ')) {
      const token = authHeader.slice(7);
      try {
        const decoded = verifyToken(token);
        if (decoded?.id) {
          await User.findByIdAndUpdate(decoded.id, {
            $set: {
              targetSector,
              targetRole: targetRole || '',
              currentSkills: [...new Set([...currentSkills])],
              lastAnalysis: {
                sector: targetSector,
                readinessScore,
                strongSkills,
                missingSkills,
                analyzedAt: new Date(),
              },
            },
          });
        }
      } catch { /* token invalid — ignore, still return results */ }
    }

    return NextResponse.json({
      success: true,
      data: {
        analysis: {
          readinessScore,
          verdict,
          strongSkills,
          missingSkills,
          totalRequiredSkills: totalRequired,
          userSkillsCount: currentSkills.length,
        },
        recommendedCourses,
      },
    });
  } catch (err) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}
