import React, { createContext, useContext, useState, useEffect } from 'react';
import type { ReactNode } from 'react';

export interface ChapterProgress {
  id: string;
  completed: boolean;
  completedAt?: string;
  practiceCompleted: boolean;
  practiceCompletedAt?: string;
  exerciseCompleted: boolean;
  exerciseCompletedAt?: string;
}

export interface CourseProgress {
  courseId: string;
  chapters: ChapterProgress[];
  lastAccessed?: string;
}

export interface ProgressState {
  courses: CourseProgress[];
}

interface ProgressContextType {
  progress: ProgressState;
  markChapterComplete: (courseId: string, chapterId: string) => void;
  markChapterIncomplete: (courseId: string, chapterId: string) => void;
  markPracticeComplete: (courseId: string, chapterId: string) => void;
  markExerciseComplete: (courseId: string, chapterId: string) => void;
  getCourseProgress: (courseId: string) => CourseProgress | undefined;
  getChapterProgress: (courseId: string, chapterId: string) => ChapterProgress | undefined;
  getCourseCompletionPercentage: (courseId: string, totalChapters: number) => number;
  getTotalCompletedExercises: () => number;
  getTotalCompletedPractices: () => number;
  resetCourseProgress: (courseId: string) => void;
  resetAllProgress: () => void;
}

const STORAGE_KEY = 'treaai_progress';

const defaultProgress: ProgressState = {
  courses: [],
};

const createChapterProgress = (chapterId: string, completed: boolean = false): ChapterProgress => ({
  id: chapterId,
  completed,
  completedAt: completed ? new Date().toISOString() : undefined,
  practiceCompleted: false,
  practiceCompletedAt: undefined,
  exerciseCompleted: false,
  exerciseCompletedAt: undefined,
});

const ProgressContext = createContext<ProgressContextType | undefined>(undefined);

export const ProgressProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [progress, setProgress] = useState<ProgressState>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : defaultProgress;
    } catch {
      return defaultProgress;
    }
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  }, [progress]);

  const getCourseProgress = (courseId: string): CourseProgress | undefined => {
    return progress.courses.find(course => course.courseId === courseId);
  };

  const getChapterProgress = (courseId: string, chapterId: string): ChapterProgress | undefined => {
    const courseProgress = getCourseProgress(courseId);
    return courseProgress?.chapters.find(ch => ch.id === chapterId);
  };

  const getCourseCompletionPercentage = (courseId: string, totalChapters: number): number => {
    if (totalChapters === 0) return 0;
    const courseProgress = getCourseProgress(courseId);
    if (!courseProgress) return 0;
    const completedCount = courseProgress.chapters.filter(ch => ch.completed).length;
    return Math.round((completedCount / totalChapters) * 100);
  };

  const markChapterComplete = (courseId: string, chapterId: string) => {
    setProgress(prev => {
      const updatedCourses = [...prev.courses];
      let courseIndex = updatedCourses.findIndex(c => c.courseId === courseId);
      
      if (courseIndex === -1) {
        updatedCourses.push({
          courseId,
          chapters: [],
          lastAccessed: new Date().toISOString(),
        });
        courseIndex = updatedCourses.length - 1;
      }

      const course = updatedCourses[courseIndex];
      const chapterIndex = course.chapters.findIndex(ch => ch.id === chapterId);
      
      if (chapterIndex === -1) {
        course.chapters.push(createChapterProgress(chapterId, true));
      } else {
        course.chapters[chapterIndex] = {
          ...course.chapters[chapterIndex],
          completed: true,
          completedAt: new Date().toISOString(),
        };
      }

      course.lastAccessed = new Date().toISOString();

      return { ...prev, courses: updatedCourses };
    });
  };

  const markPracticeComplete = (courseId: string, chapterId: string) => {
    setProgress(prev => {
      const updatedCourses = [...prev.courses];
      let courseIndex = updatedCourses.findIndex(c => c.courseId === courseId);
      
      if (courseIndex === -1) {
        updatedCourses.push({
          courseId,
          chapters: [],
          lastAccessed: new Date().toISOString(),
        });
        courseIndex = updatedCourses.length - 1;
      }

      const course = updatedCourses[courseIndex];
      const chapterIndex = course.chapters.findIndex(ch => ch.id === chapterId);
      
      if (chapterIndex === -1) {
        const chapter = createChapterProgress(chapterId);
        chapter.practiceCompleted = true;
        chapter.practiceCompletedAt = new Date().toISOString();
        course.chapters.push(chapter);
      } else {
        course.chapters[chapterIndex] = {
          ...course.chapters[chapterIndex],
          practiceCompleted: true,
          practiceCompletedAt: new Date().toISOString(),
        };
      }

      course.lastAccessed = new Date().toISOString();

      return { ...prev, courses: updatedCourses };
    });
  };

  const markExerciseComplete = (courseId: string, chapterId: string) => {
    setProgress(prev => {
      const updatedCourses = [...prev.courses];
      let courseIndex = updatedCourses.findIndex(c => c.courseId === courseId);
      
      if (courseIndex === -1) {
        updatedCourses.push({
          courseId,
          chapters: [],
          lastAccessed: new Date().toISOString(),
        });
        courseIndex = updatedCourses.length - 1;
      }

      const course = updatedCourses[courseIndex];
      const chapterIndex = course.chapters.findIndex(ch => ch.id === chapterId);
      
      if (chapterIndex === -1) {
        const chapter = createChapterProgress(chapterId);
        chapter.exerciseCompleted = true;
        chapter.exerciseCompletedAt = new Date().toISOString();
        course.chapters.push(chapter);
      } else {
        course.chapters[chapterIndex] = {
          ...course.chapters[chapterIndex],
          exerciseCompleted: true,
          exerciseCompletedAt: new Date().toISOString(),
        };
      }

      course.lastAccessed = new Date().toISOString();

      return { ...prev, courses: updatedCourses };
    });
  };

  const getTotalCompletedExercises = () => {
    return progress.courses.reduce((total, course) => {
      return total + course.chapters.filter(ch => ch.exerciseCompleted).length;
    }, 0);
  };

  const getTotalCompletedPractices = () => {
    return progress.courses.reduce((total, course) => {
      return total + course.chapters.filter(ch => ch.practiceCompleted).length;
    }, 0);
  };

  const markChapterIncomplete = (courseId: string, chapterId: string) => {
    setProgress(prev => {
      const updatedCourses = prev.courses.map(course => {
        if (course.courseId !== courseId) return course;
        
        return {
          ...course,
          chapters: course.chapters.map(ch => 
            ch.id === chapterId ? { ...ch, completed: false, completedAt: undefined } : ch
          ),
          lastAccessed: new Date().toISOString(),
        };
      });

      return { ...prev, courses: updatedCourses };
    });
  };

  const resetCourseProgress = (courseId: string) => {
    setProgress(prev => ({
      ...prev,
      courses: prev.courses.filter(c => c.courseId !== courseId),
    }));
  };

  const resetAllProgress = () => {
    setProgress(defaultProgress);
  };

  return (
    <ProgressContext.Provider
      value={{
        progress,
        markChapterComplete,
        markChapterIncomplete,
        markPracticeComplete,
        markExerciseComplete,
        getCourseProgress,
        getChapterProgress,
        getCourseCompletionPercentage,
        getTotalCompletedExercises,
        getTotalCompletedPractices,
        resetCourseProgress,
        resetAllProgress,
      }}
    >
      {children}
    </ProgressContext.Provider>
  );
};

export const useProgress = (): ProgressContextType => {
  const context = useContext(ProgressContext);
  if (context === undefined) {
    throw new Error('useProgress must be used within a ProgressProvider');
  }
  return context;
};
