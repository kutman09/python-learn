import React from 'react';
import { getLessonBySlug } from '@/data/lessons';
import { LessonViewer } from '@/components/lesson/LessonViewer';

export default function Lesson10Page() {
  const lesson = getLessonBySlug('lesson-10-drf');
  if (!lesson) return <div>Lesson not found</div>;

  return <LessonViewer lesson={lesson} />;
}
