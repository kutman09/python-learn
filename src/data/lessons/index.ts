import { LessonContent } from '@/types/lesson';
import { lesson1 } from './lesson-1-basics';
import { lesson2 } from './lesson-2-operators';
import { lesson3 } from './lesson-3-conditions';
import { lesson4 } from './lesson-4-methods';
import { lesson5 } from './lesson-5-loops';
import { lesson6 } from './lesson-6-functions';
import { lesson7 } from './lesson-7-oop';
import { lesson8 } from './lesson-8-drf';
import { lesson9 } from './lesson-9-drf';
import { lesson10 } from './lesson-10-drf';
import { lesson11 } from './lesson-11-drf';

export const lessonsList = [
  {
    id: 'l1',
    slug: 'lesson-1-basics',
    title: { ru: 'Занятие 1: Основы Python', ky: '1-сабак: Python негиздери' },
    description: { ru: 'Переменные, типы данных, print, input и f-строки.', ky: 'Өзгөрмөлөр, маалымат типтери, print, input жана f-саптар.' },
    available: true,
  },
  {
    id: 'l2',
    slug: 'lesson-2-operators',
    title: { ru: 'Занятие 2: Операторы', ky: '2-сабак: Операторлор' },
    description: { ru: 'Арифметические операторы и операторы сравнения.', ky: 'Арифметикалык операторлор жана салыштыруу операторлору.' },
    available: true,
  },
  {
    id: 'l3',
    slug: 'lesson-3-conditions',
    title: { ru: 'Занятие 3: Условия', ky: '3-сабак: Шарттар' },
    description: { ru: 'Конструкции if, elif, else, логические операторы.', ky: 'if, elif, else конструкциялары, логикалык операторлор.' },
    available: true,
  },
  {
    id: 'l4',
    slug: 'lesson-4-methods',
    title: { ru: 'Занятие 4: Методы и функции', ky: '4-сабак: Методдор жана функциялар' },
    description: { ru: 'Методы списков, строк, словарей, множеств.', ky: 'Тизмелердин, саптардын, сөздүктөрдүн жана көптүктөрдүн методдору.' },
    available: true,
  },
  {
    id: 'l5',
    slug: 'lesson-5-loops',
    title: { ru: 'Занятие 5: Циклы', ky: '5-сабак: Циклдер' },
    description: { ru: 'for и while.', ky: 'for жана while циклдери.' },
    available: true,
  },
  {
    id: 'l6',
    slug: 'lesson-6-functions',
    title: { ru: 'Занятие 6: Функции', ky: '6-сабак: Функциялар' },
    description: { ru: 'def, параметры, return, область видимости и lambda.', ky: 'def, параметрлер, return, көрүнүү аймагы жана lambda.' },
    available: true,
  },
  {
    id: 'l7',
    slug: 'lesson-7-oop',
    title: { ru: 'Занятие 7: ООП и его принципы', ky: '7-сабак: ООП жана анын принциптери' },
    description: { ru: 'Классы, объекты, __init__, self, инкапсуляция, наследование и полиморфизм.', ky: 'Класстар, объекттер, __init__, self, инкапсуляция, мурастоо жана полиморфизм.' },
    available: true,
  },
  {
    id: 'l8',
    slug: 'lesson-8-drf',
    title: { ru: 'Занятие 8: Django REST Framework — старт проекта', ky: '8-сабак: Django REST Framework — долбоорду баштоо' },
    description: { ru: 'Виртуальное окружение, установка Django и DRF, проект mysite, приложение lalafo_app, .env, .gitignore, настройки, модели и запуск.', ky: 'Виртуалдык чөйрө, Django жана DRF орнотуу, mysite долбоору, lalafo_app тиркемеси, .env, .gitignore, жөндөөлөр, моделдер жана иштетүү.' },
    available: true,
  },
  {
    id: 'l9',
    slug: 'lesson-9-drf',
    title: { ru: 'Занятие 9: Django REST Framework — PostgreSQL, переводы и API', ky: '9-сабак: Django REST Framework — PostgreSQL, котормолор жана API' },
    description: { ru: 'Продолжение занятия 8: PostgreSQL, modeltranslation, товары с фото, serializers.py, views.py и подключение фронтенда из ZIP.', ky: '8-сабактын уландысы: PostgreSQL, modeltranslation, сүрөттүү товарлар, serializers.py, views.py жана ZIP ичиндеги фронтендди туташтыруу.' },
    available: true,
  },
  {
    id: 'l10',
    slug: 'lesson-10-drf',
    title: { ru: 'Занятие 10: Django REST Framework — отзывы в Avito', ky: '10-сабак: Django REST Framework — Avito ичиндеги пикирлер' },
    description: { ru: 'Продолжение занятия 9: отзывы с оценкой и фото, ReviewSerializer, ModelViewSet, DefaultRouter, админка, миграции и проверка API.', ky: '9-сабактын уландысы: баасы жана сүрөтү бар пикирлер, ReviewSerializer, ModelViewSet, DefaultRouter, админка, миграциялар жана API текшерүү.' },
    available: true,
  },
  {
    id: 'l11',
    slug: 'lesson-11-drf',
    title: lesson11.title,
    description: lesson11.description,
    available: true,
  }
];

export const getLessonBySlug = (slug: string): LessonContent | undefined => {
  if (slug === 'lesson-1-basics') return lesson1;
  if (slug === 'lesson-2-operators') return lesson2;
  if (slug === 'lesson-3-conditions') return lesson3;
  if (slug === 'lesson-4-methods') return lesson4;
  if (slug === 'lesson-5-loops') return lesson5;
  if (slug === 'lesson-6-functions') return lesson6;
  if (slug === 'lesson-7-oop') return lesson7;
  if (slug === 'lesson-8-drf') return lesson8;
  if (slug === 'lesson-9-drf') return lesson9;
  if (slug === 'lesson-10-drf') return lesson10;
  if (slug === 'lesson-11-drf') return lesson11;
  return undefined;
};
