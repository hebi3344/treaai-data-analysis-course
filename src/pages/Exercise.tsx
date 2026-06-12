import { useParams, Link } from 'react-router-dom';
import Layout from '../components/Layout';
import { getCourseById } from '../data/courses';
import { useGoBack } from '../hooks/useGoBack';

export default function Exercise() {
  const { courseId } = useParams<{ courseId: string }>();
  const course = getCourseById(courseId || '');
  const { goBack } = useGoBack(`/course/${courseId}`);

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

  const exerciseChapters = course.chapters.filter((ch: any) => ch.hasExercise);

  return (
    <Layout>
      {/* 顶部信息 */}
      <div
        style={{
          marginBottom: '24px',
          paddingBottom: '16px',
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
            marginBottom: '10px',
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
        <h1 style={{ fontSize: '22px', fontWeight: 700, color: 'var(--text)', marginBottom: '6px' }}>
          {course.title} - 实战练习
        </h1>
        <p style={{ fontSize: '13.5px', color: 'var(--text-secondary)' }}>
          共 {exerciseChapters.length} 个练习任务
        </p>
      </div>

      {/* 练习列表 */}
      {exerciseChapters.length > 0 ? (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {exerciseChapters.map((chapter: any, index: number) => (
            <div
              key={chapter.id}
              style={{
                padding: '20px',
                backgroundColor: 'var(--bg)',
                border: '1px solid var(--border-light)',
                borderRadius: 'var(--radius-lg)',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '16px', marginBottom: '12px' }}>
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '6px' }}>
                    <span
                      style={{
                        width: '22px',
                        height: '22px',
                        borderRadius: '4px',
                        backgroundColor: 'var(--info-light)',
                        color: 'var(--info)',
                        fontSize: '12px',
                        fontWeight: 600,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      {index + 1}
                    </span>
                    <h3 style={{ fontSize: '16px', fontWeight: 600, color: 'var(--text)' }}>{chapter.title}</h3>
                  </div>
                </div>
                <Link
                  to={`/course/${course.id}/practice`}
                  style={{
                    padding: '7px 14px',
                    fontSize: '12.5px',
                    fontWeight: 500,
                    backgroundColor: 'var(--primary)',
                    color: '#fff',
                    borderRadius: 'var(--radius-md)',
                    textDecoration: 'none',
                    whiteSpace: 'nowrap',
                  }}
                >
                  开始练习
                </Link>
              </div>

              {chapter.exercise && (
                <div
                  style={{
                    padding: '12px 14px',
                    backgroundColor: 'var(--bg-secondary)',
                    borderRadius: 'var(--radius-md)',
                  }}
                >
                  <div
                    style={{
                      fontSize: '12px',
                      fontWeight: 600,
                      color: 'var(--info)',
                      marginBottom: '6px',
                    }}
                  >
                    练习任务
                  </div>
                  <p style={{ fontSize: '13.5px', color: 'var(--text-secondary)', lineHeight: 1.65, margin: 0 }}>
                    {chapter.exercise}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>
      ) : (
        <div
          style={{
            textAlign: 'center',
            padding: '48px 16px',
            backgroundColor: 'var(--bg)',
            border: '1px solid var(--border-light)',
            borderRadius: 'var(--radius-lg)',
          }}
        >
          <div style={{ marginBottom: '10px', fontSize: '32px' }}>📝</div>
          <h3 style={{ fontSize: '15px', fontWeight: 600, marginBottom: '6px', color: 'var(--text)' }}>暂无练习</h3>
          <p style={{ fontSize: '13.5px', color: 'var(--text-secondary)', marginBottom: '14px' }}>本课程暂未配置练习任务</p>
          <button
            onClick={goBack}
            style={{
              display: 'inline-block',
              padding: '8px 16px',
              fontSize: '13px',
              fontWeight: 500,
              backgroundColor: 'var(--bg-tertiary)',
              color: 'var(--text-secondary)',
              borderRadius: 'var(--radius-md)',
              textDecoration: 'none',
              border: 'none',
              cursor: 'pointer',
            }}
          >
            返回
          </button>
        </div>
      )}
    </Layout>
  );
}
