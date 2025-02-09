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