import { NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import Progress from '@/lib/models/Progress';

export async function PUT(request, { params }) {
  try {
    await connectDB();
    const { userId, skillName } = await params;
    const { topicName, subtopicName, completed } = await request.json();

    let progress = await Progress.findOne({ userId, skillName: { $regex: new RegExp(skillName, 'i') } });
    if (!progress) return NextResponse.json({ success: false, error: 'Progress not found.' }, { status: 404 });

    const topic = progress.topics.find(t => t.name === topicName);
    if (!topic) return NextResponse.json({ success: false, error: 'Topic not found' }, { status: 404 });

    const subtopic = topic.subtopics.find(s => s.name === subtopicName);
    if (!subtopic) return NextResponse.json({ success: false, error: 'Subtopic not found' }, { status: 404 });

    subtopic.completed = completed;
    subtopic.completedAt = completed ? new Date() : null;
    topic.completed = topic.subtopics.every(s => s.completed);
    topic.completedAt = topic.completed ? new Date() : null;

    await progress.save();

    return NextResponse.json({
      success: true,
      data: { percentComplete: progress.percentComplete, completedTopics: progress.completedTopics, totalTopics: progress.totalTopics, progress }
    });
  } catch (err) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}
