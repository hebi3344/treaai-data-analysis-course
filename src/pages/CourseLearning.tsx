import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getCourseById } from '../data/courses';
import { useProgress } from '../context/ProgressContext';
import ChapterContent from '../components/ChapterContent';
import Layout from '../components/Layout';
import { useGoBack } from '../hooks/useGoBack';

const CourseLearning: React.FC = () => {
  const { courseId, chapterId } = useParams<{ courseId: string; chapterId?: string }>();
  const { goBack } = useGoBack(`/course/${courseId}`);

  const course = getCourseById(courseId || '');
  const { getCourseProgress, getChapterProgress, getCourseCompletionPercentage, markChapterComplete, markChapterIncomplete } =
    useProgress();

  const [currentChapterIndex, setCurrentChapterIndex] = useState(0);
  const [showPracticeModal, setShowPracticeModal] = useState(false);
  const [initialized, setInitialized] = useState(false);

  useEffect(() => {
    if (course && !initialized) {
      setInitialized(true);
      if (chapterId) {
        const index = course.chapters.findIndex((ch) => ch.id === chapterId);
        if (index !== -1) {
          setCurrentChapterIndex(index);
          return;
        }
      }
      const courseProgress = getCourseProgress(course.id);
      if (courseProgress && courseProgress.lastAccessed) {
        const lastChapter = course.chapters.find((ch) =>
          courseProgress.chapters.some((p) => p.id === ch.id && p.completed)
        );
        if (lastChapter) {
          const index = course.chapters.findIndex((ch) => ch.id === lastChapter.id);
          if (index < course.chapters.length - 1) {
            setCurrentChapterIndex(index + 1);
          } else {
            setCurrentChapterIndex(index);
          }
        }
      }
    }
  }, [course, courseId, chapterId, getCourseProgress, initialized]);

  // 课程完成度达到 100% 时自动弹出练习提示（每次达到都弹，不限制次数）
  useEffect(() => {
    if (!course) return;
    const total = course.chapters.length;
    const percentage = getCourseCompletionPercentage(course.id, total);
    if (percentage >= 100) {
      setShowPracticeModal(true);
    }
  }, [course, getCourseCompletionPercentage, courseId]);

  if (!course) {
    return (
      <Layout>
        <div style={{ textAlign: 'center', padding: '48px 16px' }}>
          <h2 style={{ fontSize: '18px', fontWeight: 600, marginBottom: '16px', color: 'var(--text)' }}>
            课程未找到
          </h2>
          <button
            onClick={goBack}
            style={{
              display: 'inline-block',
              padding: '10px 18px',
              fontSize: '14px',
              backgroundColor: 'var(--primary)',
              color: '#fff',
              borderRadius: 'var(--radius-md)',
              textDecoration: 'none',
              border: 'none',
              cursor: 'pointer',
            }}
          >
            返回
          </button>
        </div>
      </Layout>
    );
  }

  const currentChapter = course.chapters[currentChapterIndex];
  const completionPercentage = getCourseCompletionPercentage(course.id, course.chapters.length);
  const chapterProgress = getChapterProgress(course.id, currentChapter.id);

  const goToPrevChapter = () => {
    if (currentChapterIndex > 0) setCurrentChapterIndex(currentChapterIndex - 1);
  };
  const goToNextChapter = () => {
    if (currentChapterIndex < course.chapters.length - 1) setCurrentChapterIndex(currentChapterIndex + 1);
  };

  const handleMarkComplete = () => {
    if (chapterProgress?.completed) {
      markChapterIncomplete(course.id, currentChapter.id);
    } else {
      markChapterComplete(course.id, currentChapter.id);
    }
  };

  const closePracticeModal = () => {
    setShowPracticeModal(false);
  };

  const difficultyColors: Record<string, { bg: string; text: string }> = {
    入门: { bg: 'var(--success-light)', text: 'var(--success)' },
    进阶: { bg: 'var(--primary-light)', text: 'var(--primary)' },
    实战: { bg: 'var(--info-light)', text: 'var(--info)' },
  };
  const diffColor = difficultyColors[course.difficulty] || difficultyColors['入门'];

  return (
    <Layout>
      {/* 练习弹窗 */}
      {showPracticeModal && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            backgroundColor: 'rgba(0, 0, 0, 0.5)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 1000,
          }}
          onClick={closePracticeModal}
        >
          <div
            style={{
              backgroundColor: '#fff',
              borderRadius: '12px',
              padding: '24px',
              width: '420px',
              maxWidth: '90%',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div style={{ fontSize: '28px', marginBottom: '12px' }}>🎉</div>
            <h3 style={{ fontSize: '18px', fontWeight: 600, color: 'var(--text)', marginBottom: '8px' }}>
              恭喜完成全部课程！
            </h3>
            <p style={{ fontSize: '14px', color: 'var(--text-secondary)', marginBottom: '20px' }}>
              是否前往【章节练习】或【综合实战项目】巩固所学？
            </p>
            <div style={{ display: 'flex', gap: '12px' }}>
              <button
                onClick={closePracticeModal}
                style={{
                  flex: 1,
                  padding: '10px',
                  fontSize: '14px',
                  fontWeight: 500,
                  backgroundColor: 'var(--bg-tertiary)',
                  color: 'var(--text-secondary)',
                  border: 'none',
                  borderRadius: 'var(--radius-md)',
                  cursor: 'pointer',
                }}
              >
                继续学习
              </button>
              {course.finalProject && (
                <Link
                  to={`/course/${course.id}/final-project`}
                  onClick={closePracticeModal}
                  style={{
                    flex: 1,
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    padding: '10px',
                    fontSize: '14px',
                    fontWeight: 500,
                    backgroundColor: 'var(--primary)',
                    color: '#fff',
                    borderRadius: 'var(--radius-md)',
                    textDecoration: 'none',
                  }}
                >
                  综合实战项目
                </Link>
              )}
            </div>
          </div>
        </div>
      )}

      {/* 顶部课程信息 */}
      <div
        className="mb-6"
        style={{
          paddingBottom: '20px',
          borderBottom: '1px solid var(--border-light)',
        }}
      >
        <button
          onClick={goBack}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '4px',
            fontSize: '13px',
            color: 'var(--text-tertiary)',
            textDecoration: 'none',
            marginBottom: '12px',
            border: 'none',
            backgroundColor: 'transparent',
            cursor: 'pointer',
          }}
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M15 19l-7-7 7-7" />
          </svg>
          返回
        </button>
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h1 style={{ fontSize: '22px', fontWeight: 700, color: 'var(--text)', marginBottom: '8px' }}>
              {course.title}
            </h1>
            <div className="flex items-center gap-2 flex-wrap">
              <span
                style={{
                  fontSize: '12px',
                  backgroundColor: diffColor.bg,
                  color: diffColor.text,
                  padding: '3px 8px',
                  borderRadius: 'var(--radius-sm)',
                }}
              >
                {course.difficulty}
              </span>
              {course.hasPython && (
                <span
                  style={{
                    fontSize: '12px',
                    backgroundColor: 'var(--bg-tertiary)',
                    color: 'var(--text-secondary)',
                    padding: '3px 8px',
                    borderRadius: 'var(--radius-sm)',
                  }}
                >
                  含 Python 实操
                </span>
              )}
            </div>
          </div>

          {/* 进度 */}
          <div style={{ minWidth: '180px' }}>
            <div className="flex items-center justify-between mb-1.5">
              <span style={{ fontSize: '13px', color: 'var(--text-tertiary)' }}>学习进度</span>
              <span style={{ fontSize: '13px', fontWeight: 600, color: 'var(--primary)' }}>{completionPercentage}%</span>
            </div>
            <div
              style={{
                width: '100%',
                height: '6px',
                backgroundColor: 'var(--bg-tertiary)',
                borderRadius: '999px',
                overflow: 'hidden',
              }}
            >
              <div
                style={{
                  width: `${completionPercentage}%`,
                  height: '100%',
                  backgroundColor: 'var(--primary)',
                  transition: 'width 0.3s ease',
                }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* 主内容：双栏布局 */}
      <div style={{ display: 'flex', gap: '24px', alignItems: 'flex-start' }}>
        {/* 章节导航 */}
        <aside
          style={{
            width: '280px',
            flexShrink: 0,
            position: 'sticky',
            top: '80px',
            maxHeight: 'calc(100vh - 100px)',
            overflowY: 'auto',
          }}
        >
          <div
            style={{
              fontSize: '13px',
              fontWeight: 600,
              color: 'var(--text-tertiary)',
              marginBottom: '12px',
              paddingLeft: '4px',
            }}
          >
            章节列表（{course.chapters.length}）
          </div>
          <nav style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
            {course.chapters.map((chapter, index) => {
              const progress = getChapterProgress(course.id, chapter.id);
              const isActive = index === currentChapterIndex;

              return (
                <button
                  key={chapter.id}
                  onClick={() => setCurrentChapterIndex(index)}
                  style={{
                    textAlign: 'left',
                    padding: '10px 12px',
                    backgroundColor: isActive ? 'var(--primary-light)' : 'transparent',
                    border: 'none',
                    borderRadius: 'var(--radius-md)',
                    cursor: 'pointer',
                    fontSize: '13.5px',
                    color: isActive ? 'var(--primary)' : 'var(--text-secondary)',
                    fontWeight: isActive ? 500 : 400,
                    lineHeight: 1.4,
                    transition: 'background-color 0.15s ease',
                  }}
                >
                  <div className="flex items-start gap-2">
                    <span
                      style={{
                        flexShrink: 0,
                        width: '18px',
                        height: '18px',
                        borderRadius: '4px',
                        backgroundColor: progress?.completed ? 'var(--success)' : 'var(--bg-tertiary)',
                        color: progress?.completed ? '#fff' : 'var(--text-tertiary)',
                        fontSize: '11px',
                        fontWeight: 600,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        marginTop: '1px',
                      }}
                    >
                      {progress?.completed ? '✓' : index + 1}
                    </span>
                    <span style={{ flex: 1 }}>{chapter.title}</span>
                  </div>
                </button>
              );
            })}
          </nav>

          {/* 综合实战项目入口 */}
          {course.finalProject && (
            <div style={{ marginTop: '16px', paddingTop: '16px', borderTop: '1px solid var(--border-light)' }}>
              <Link
                to={`/course/${course.id}/final-project`}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  padding: '10px 12px',
                  backgroundColor: 'var(--bg-tertiary)',
                  borderRadius: 'var(--radius-md)',
                  textDecoration: 'none',
                  fontSize: '13.5px',
                  color: 'var(--text-secondary)',
                }}
              >
                <span className="text-lg">🎯</span>
                <span className="font-medium">{course.finalProject.title}</span>
              </Link>
            </div>
          )}
        </aside>

        {/* 右侧章节内容 */}
        <main style={{ flex: 1, minWidth: 0 }}>
          <div
            style={{
              backgroundColor: 'var(--bg)',
              border: '1px solid var(--border-light)',
              borderRadius: 'var(--radius-lg)',
              padding: '28px',
            }}
          >
            <ChapterContent chapter={currentChapter} />

            {/* 操作按钮 */}
            <div
              style={{
                marginTop: '28px',
                paddingTop: '20px',
                borderTop: '1px solid var(--border-light)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '12px',
              }}
            >
              <div className="flex items-center gap-3">
                <button
                  onClick={handleMarkComplete}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px',
                    padding: '8px 14px',
                    fontSize: '13px',
                    fontWeight: 500,
                    backgroundColor: chapterProgress?.completed ? 'var(--success-light)' : 'var(--bg-tertiary)',
                    color: chapterProgress?.completed ? 'var(--success)' : 'var(--text-secondary)',
                    border: '1px solid transparent',
                    borderRadius: 'var(--radius-md)',
                    cursor: 'pointer',
                  }}
                >
                  {chapterProgress?.completed ? '✓ 已完成' : '○ 标记完成'}
                </button>
                {currentChapter.hasExercise && !chapterProgress?.completed && (
                  <span style={{ fontSize: '12px', color: 'var(--text-tertiary)' }}>完成后可前往练习</span>
                )}
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={goToPrevChapter}
                  disabled={currentChapterIndex === 0}
                  style={{
                    padding: '8px 14px',
                    fontSize: '13px',
                    fontWeight: 500,
                    backgroundColor: 'var(--bg-tertiary)',
                    color: currentChapterIndex === 0 ? 'var(--text-muted)' : 'var(--text-secondary)',
                    border: '1px solid var(--border-light)',
                    borderRadius: 'var(--radius-md)',
                    cursor: currentChapterIndex === 0 ? 'not-allowed' : 'pointer',
                    opacity: currentChapterIndex === 0 ? 0.5 : 1,
                  }}
                >
                  上一章
                </button>
                <span style={{ fontSize: '12px', color: 'var(--text-tertiary)' }}>
                  {currentChapterIndex + 1} / {course.chapters.length}
                </span>
                <button
                  onClick={goToNextChapter}
                  disabled={currentChapterIndex === course.chapters.length - 1}
                  style={{
                    padding: '8px 14px',
                    fontSize: '13px',
                    fontWeight: 500,
                    backgroundColor:
                      currentChapterIndex === course.chapters.length - 1 ? 'var(--bg-tertiary)' : 'var(--primary)',
                    color:
                      currentChapterIndex === course.chapters.length - 1 ? 'var(--text-muted)' : '#fff',
                    border: 'none',
                    borderRadius: 'var(--radius-md)',
                    cursor: currentChapterIndex === course.chapters.length - 1 ? 'not-allowed' : 'pointer',
                    opacity: currentChapterIndex === course.chapters.length - 1 ? 0.5 : 1,
                  }}
                >
                  下一章
                </button>
              </div>
            </div>
          </div>
        </main>
      </div>
    </Layout>
  );
};

export default CourseLearning;
