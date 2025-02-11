import { NextResponse } from 'next/server';
import { writeFile, unlink } from 'fs/promises';
import { join } from 'path';
import connectDB from '@/lib/mongodb';
import Skill from '@/lib/models/Skill';
import Course from '@/lib/models/Course';
import { SKILL_KEYWORDS, SKILL_CATEGORIES } from '@/lib/constants';

function extractSkillsFromText(text) {
  const lower = text.toLowerCase();
  const found = [];
  SKILL_KEYWORDS.forEach(skill => {
    if (lower.includes(skill.toLowerCase())) {
      found.push(skill.charAt(0).toUpperCase() + skill.slice(1));
    }
  });
  return [...new Set(found)];
}

function categorizeSkills(skills) {
  const result = {};
  skills.forEach(skill => {
    for (const [cat, catSkills] of Object.entries(SKILL_CATEGORIES)) {
      if (catSkills.some(s => s.toLowerCase() === skill.toLowerCase())) {
        if (!result[cat]) result[cat] = [];
        result[cat].push(skill);
        break;
      }
    }
  });
  return result;
}

export async function POST(request) {
  try {
    const formData = await request.formData();
    const file = formData.get('resume');
    if (!file) return NextResponse.json({ success: false, error: 'No file uploaded' }, { status: 400 });

    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    let text = '';
    const fileName = file.name.toLowerCase();

    if (fileName.endsWith('.pdf')) {
      const pdfParse = (await import('pdf-parse')).default;
      const data = await pdfParse(buffer);
      text = data.text;
    } else if (fileName.endsWith('.docx')) {
      const mammoth = await import('mammoth');
      const result = await mammoth.extractRawText({ buffer });
      text = result.value;
    } else if (fileName.endsWith('.txt')) {
      text = buffer.toString('utf8');
    } else {
      return NextResponse.json({ success: false, error: 'Only PDF, DOCX, TXT files allowed' }, { status: 400 });
    }

    if (!text || text.length < 50) {
      return NextResponse.json({ success: false, error: 'Could not extract text from file.' }, { status: 400 });
    }

    await connectDB();

    const foundSkills = extractSkillsFromText(text);
    const categorized = categorizeSkills(foundSkills);

    let topSector = 'AI/ML';
    let maxCount = 0;
    for (const [sector, skills] of Object.entries(categorized)) {
      if (skills.length > maxCount) { maxCount = skills.length; topSector = sector; }
    }

    const trendingSkills = await Skill.find({ category: topSector }).sort('-demandScore').limit(15);
    const industrySkillNames = trendingSkills.map(s => s.name);

    const foundLower = foundSkills.map(s => s.toLowerCase());
    const missingSkills = industrySkillNames.filter(s => !foundLower.includes(s.toLowerCase()));
    const strongSkills = industrySkillNames.filter(s => foundLower.includes(s.toLowerCase()));

    const readinessScore = industrySkillNames.length > 0 ? Math.round((strongSkills.length / industrySkillNames.length) * 100) : 0;

    const recommendedCourses = await Course.find({
      $or: [{ skills: { $in: missingSkills } }, { sector: topSector }]
    }).sort('-relevanceScore').limit(6);

    const lines = text.split('\n').filter(l => l.trim().length > 0);
    const possibleName = lines[0]?.trim()?.split(' ').slice(0, 3).join(' ') || 'Candidate';

    return NextResponse.json({
      success: true,
      data: {
        extractedName: possibleName,
        totalWordsScanned: text.split(' ').length,
        foundSkills, categorizedSkills: categorized, topSector,
        gapAnalysis: { strongSkills, missingSkills, readinessScore, verdict: readinessScore >= 70 ? 'Job Ready' : readinessScore >= 40 ? 'Partially Ready' : 'Significant Gap', totalRequired: industrySkillNames.length },
        recommendedCourses
      }
    });
  } catch (err) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}
