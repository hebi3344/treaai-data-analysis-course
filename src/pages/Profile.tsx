import Layout from '../components/Layout';
import { useProgress } from '../context/ProgressContext';
import { courses } from '../data/courses';
import { Link } from 'react-router-dom';

export default function Profile() {
  const { progress, getTotalCompletedExercises, getTotalCompletedPractices } = useProgress();

  let totalChaptersCount = 0;
  let totalCompletedChapters = 0;

  courses.forEach((course) => {
    totalChaptersCount += course.chapters.length;
    const courseProgress = progress.courses.find((p) => p.courseId === course.id);
    totalCompletedChapters += courseProgress?.chapters.filter((ch) => ch.completed).length || 0;
  });

  const overallPercentage =
    totalChaptersCount > 0 ? Math.round((totalCompletedChapters / totalChaptersCount) * 100) : 0;

  const cardStyle: React.CSSProperties = {
    padding: '18px',
    backgroundColor: 'var(--bg)',
    border: '1px solid var(--border-light)',
    borderRadius: 'var(--radius-lg)',
  };

  return (
    <Layout>
      <div>
        <h1 style={{ fontSize: '22px', fontWeight: 700, color: 'var(--text)', marginBottom: '20px' }}>
          学习进度
        </h1>

        {/* 统计卡片 */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '12px',
            marginBottom: '28px',
          }}
        >
          <div style={cardStyle}>
            <div
              style={{
                fontSize: '12.5px',
                color: 'var(--text-tertiary)',
                marginBottom: '8px',
                fontWeight: 500,
              }}
            >
              已完成章节
            </div>
            <div
              style={{
                fontSize: '26px',
                fontWeight: 700,
                color: 'var(--primary)',
                marginBottom: '6px',
              }}
            >
              {totalCompletedChapters}
              <span style={{ fontSize: '13px', fontWeight: 400, color: 'var(--text-tertiary)' }}>
                {' '}
                / {totalChaptersCount}
              </span>
            </div>
            <div
              style={{
                width: '100%',
                height: '5px',
                backgroundColor: 'var(--bg-tertiary)',
                borderRadius: '999px',
                overflow: 'hidden',
                marginTop: '8px',
              }}
            >
              <div
                style={{
                  width: `${overallPercentage}%`,
                  height: '100%',
                  backgroundColor: 'var(--primary)',
                }}
              />
            </div>
            <div style={{ fontSize: '12px', color: 'var(--text-tertiary)', marginTop: '6px' }}>
              整体进度 {overallPercentage}%
            </div>
          </div>

          <div style={cardStyle}>
            <div
              style={{
                fontSize: '12.5px',
                color: 'var(--text-tertiary)',
                marginBottom: '8px',
                fontWeight: 500,
              }}
            >
              已完成练习
            </div>
            <div
              style={{
                fontSize: '26px',
                fontWeight: 700,
                color: 'var(--success)',
                marginBottom: '6px',
              }}
            >
              {getTotalCompletedExercises()}
            </div>
            <div style={{ fontSize: '12px', color: 'var(--text-tertiary)' }}>巩固学习成果</div>
          </div>

          <div style={cardStyle}>
            <div
              style={{
                fontSize: '12.5px',
                color: 'var(--text-tertiary)',
                marginBottom: '8px',
                fontWeight: 500,
              }}
            >
              已完成实操
            </div>
            <div
              style={{
                fontSize: '26px',
                fontWeight: 700,
                color: 'var(--primary)',
                marginBottom: '6px',
              }}
            >
              {getTotalCompletedPractices()}
            </div>
            <div style={{ fontSize: '12px', color: 'var(--text-tertiary)' }}>实战项目经验</div>
          </div>
        </div>

        {/* 课程列表 */}
        <h2
          style={{
            fontSize: '15px',
            fontWeight: 600,
            color: 'var(--text)',
            marginBottom: '12px',
          }}
        >
          我的课程
        </h2>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          {courses.map((course) => {
            const courseProgress = progress.courses.find((p) => p.courseId === course.id);
            const completedCount = courseProgress?.chapters.filter((ch) => ch.completed).length || 0;
            const totalChapters = course.chapters.length;
            const percentage =
              totalChapters > 0 ? Math.round((completedCount / totalChapters) * 100) : 0;

            const isCompleted = percentage === 100;

            return (
              <div
                key={course.id}
                style={{
                  padding: '16px',
                  backgroundColor: 'var(--bg)',
                  border: '1px solid var(--border-light)',
                  borderRadius: 'var(--radius-lg)',
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '16px',
                    marginBottom: '10px',
                  }}
                >
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                      <h3
                        style={{
                          fontSize: '14.5px',
                          fontWeight: 600,
                          color: 'var(--text)',
                          margin: 0,
                          whiteSpace: 'nowrap',
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                        }}
                      >
                        {course.title}
                      </h3>
                      {isCompleted && (
                        <span
                          style={{
                            fontSize: '11px',
                            fontWeight: 500,
                            backgroundColor: 'var(--success-light)',
                            color: 'var(--success)',
                            padding: '2px 8px',
                            borderRadius: 'var(--radius-sm)',
                            flexShrink: 0,
                          }}
                        >
                          已完成
                        </span>
                      )}
                    </div>
                    <div
                      style={{
                        fontSize: '12.5px',
                        color: 'var(--text-tertiary)',
                      }}
                    >
                      {completedCount} / {totalChapters} 章节
                    </div>
                  </div>
                  <Link
                    to={`/course/${course.id}`}
                    style={{
                      padding: '7px 14px',
                      fontSize: '12.5px',
                      fontWeight: 500,
                      backgroundColor: isCompleted ? 'var(--success-light)' : 'var(--primary)',
                      color: isCompleted ? 'var(--success)' : '#fff',
                      borderRadius: 'var(--radius-md)',
                      textDecoration: 'none',
                      flexShrink: 0,
                    }}
                  >
                    {isCompleted ? '复习课程' : percentage > 0 ? '继续学习' : '开始学习'}
                  </Link>
                </div>
                <div
                  style={{
                    width: '100%',
                    height: '5px',
                    backgroundColor: 'var(--bg-tertiary)',
                    borderRadius: '999px',
                    overflow: 'hidden',
                  }}
                >
                  <div
                    style={{
                      width: `${percentage}%`,
                      height: '100%',
                      backgroundColor: isCompleted ? 'var(--success)' : 'var(--primary)',
                      transition: 'width 0.3s ease',
                    }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </Layout>
  );
}
