import React from 'react';
import { getLessonBySlug } from '@/data/lessons';
import { LessonViewer } from '@/components/lesson/LessonViewer';

export default function Lesson9Page() {
  const lesson = getLessonBySlug('lesson-9-drf');
  if (!lesson) return <div>Lesson not found</div>;

  return <LessonViewer lesson={lesson} />;
}
