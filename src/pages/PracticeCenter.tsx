import { Link } from 'react-router-dom';
import Layout from '../components/Layout';
import { courses } from '../data/courses';

export default function PracticeCenter() {
  const totalQuestions = courses.reduce(
    (sum, course) => sum + course.chapters.reduce((s, ch) => s + ch.practiceQuestions.length, 0),
    0
  );
  const totalChapters = courses.reduce((sum, c) => sum + c.chapters.length, 0);

  return (
    <Layout>
      {/* 头部 */}
      <section className="mb-8" style={{ textAlign: 'center' }}>
        <div
          className="inline-block text-xs font-semibold mb-3"
          style={{
            backgroundColor: '#d1fae5',
            color: '#047857',
            padding: '4px 14px',
            borderRadius: '999px',
          }}
        >
          {courses.length} 门课程 · {totalChapters} 个章节 · {totalQuestions} 道练习题
        </div>
        <h1
          className="mb-3"
          style={{
            fontSize: '30px',
            fontWeight: 700,
            color: '#0f172a',
            lineHeight: 1.35,
          }}
        >
          练习中心
        </h1>
        <p
          className="mx-auto"
          style={{
            fontSize: '14px',
            color: '#64748b',
            maxWidth: '520px',
            lineHeight: 1.7,
          }}
        >
          选择下面的章节直接进入练习。每道题都配有参考答案和解析，帮助你巩固学习。
        </p>
      </section>

      {/* 课程分组 */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
        {courses.map((course) => {
          const chapterTotal = course.chapters.reduce(
            (s, ch) => s + ch.practiceQuestions.length,
            0
          );
          return (
            <section
              key={course.id}
              style={{
                backgroundColor: '#fff',
                borderRadius: '14px',
                padding: '20px 22px',
                border: '1px solid #e2e8f0',
                boxShadow: '0 1px 2px rgba(0,0,0,0.02)',
              }}
            >
              {/* 课程标题 */}
              <div
                style={{
                  marginBottom: '14px',
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: '12px',
                  justifyContent: 'space-between',
                }}
              >
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                    <span
                      style={{
                        fontSize: '11px',
                        fontWeight: 600,
                        padding: '2px 8px',
                        borderRadius: '6px',
                        backgroundColor: course.hasPython ? '#ecfdf5' : '#eff6ff',
                        color: course.hasPython ? '#047857' : '#1d4ed8',
                      }}
                    >
                      {course.hasPython ? 'Python' : 'Excel'}
                    </span>
                    <span
                      style={{
                        fontSize: '11px',
                        fontWeight: 500,
                        padding: '2px 8px',
                        borderRadius: '6px',
                        backgroundColor:
                          course.difficulty === '入门'
                            ? '#f0f9ff'
                            : course.difficulty === '进阶'
                            ? '#fef3c7'
                            : '#fee2e2',
                        color:
                          course.difficulty === '入门'
                            ? '#0369a1'
                            : course.difficulty === '进阶'
                            ? '#a16207'
                            : '#b91c1c',
                      }}
                    >
                      {course.difficulty}
                    </span>
                  </div>
                  <h2
                    style={{
                      fontSize: '18px',
                      fontWeight: 600,
                      color: '#0f172a',
                      marginBottom: '2px',
                    }}
                  >
                    {course.title}
                  </h2>
                  <p style={{ fontSize: '13px', color: '#64748b' }}>{course.description}</p>
                </div>
                <div
                  style={{
                    fontSize: '12px',
                    color: '#94a3b8',
                    textAlign: 'right',
                    flexShrink: 0,
                  }}
                >
                  <div style={{ fontSize: '18px', fontWeight: 700, color: '#334155' }}>
                    {chapterTotal}
                  </div>
                  <div>道题</div>
                </div>
              </div>

              {/* 章节列表 */}
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))',
                  gap: '8px',
                }}
              >
                {course.chapters.map((chapter) => {
                  const qCount = chapter.practiceQuestions.length;
                  return (
                    <Link
                      key={chapter.id}
                      to={`/course/${course.id}/${chapter.id}/practice`}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        padding: '10px 14px',
                        backgroundColor: '#f8fafc',
                        borderRadius: '10px',
                        textDecoration: 'none',
                        color: '#334155',
                        border: '1px solid #e2e8f0',
                        transition: 'all 0.15s ease',
                        fontSize: '13px',
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.backgroundColor = '#f0f9ff';
                        e.currentTarget.style.borderColor = '#0ea5e9';
                        e.currentTarget.style.color = '#0369a1';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.backgroundColor = '#f8fafc';
                        e.currentTarget.style.borderColor = '#e2e8f0';
                        e.currentTarget.style.color = '#334155';
                      }}
                    >
                      <span style={{ fontWeight: 500, lineHeight: 1.4 }}>
                        {chapter.title}
                      </span>
                      <span
                        style={{
                          fontSize: '11px',
                          fontWeight: 600,
                          backgroundColor: '#fff',
                          color: '#64748b',
                          padding: '2px 8px',
                          borderRadius: '6px',
                          border: '1px solid #e2e8f0',
                          minWidth: '38px',
                          textAlign: 'center',
                        }}
                      >
                        {qCount} 题
                      </span>
                    </Link>
                  );
                })}
              </div>

              {/* 综合实战 */}
              {course.finalProject && (
                <div
                  style={{
                    marginTop: '12px',
                    paddingTop: '12px',
                    borderTop: '1px solid #f1f5f9',
                  }}
                >
                  <Link
                    to={`/course/${course.id}/final-project`}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      padding: '10px 14px',
                      backgroundColor: '#fff7ed',
                      borderRadius: '10px',
                      textDecoration: 'none',
                      color: '#9a3412',
                      border: '1px solid #fed7aa',
                      transition: 'all 0.15s ease',
                      fontSize: '13px',
                      fontWeight: 500,
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.backgroundColor = '#ffedd5';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.backgroundColor = '#fff7ed';
                    }}
                  >
                    <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                      <span style={{ fontSize: '14px' }}>🎯</span>
                      综合实战项目
                    </span>
                    <span
                      style={{
                        fontSize: '11px',
                        fontWeight: 600,
                        color: '#c2410c',
                      }}
                    >
                      {course.finalProject.title} →
                    </span>
                  </Link>
                </div>
              )}
            </section>
          );
        })}
      </div>

      {/* 底部提示 */}
      <section
        style={{
          marginTop: '24px',
          padding: '18px 22px',
          backgroundColor: '#f8fafc',
          borderRadius: '12px',
          border: '1px solid #e2e8f0',
          display: 'flex',
          alignItems: 'center',
          gap: '12px',
        }}
      >
        <span style={{ fontSize: '22px' }}>💡</span>
        <div style={{ fontSize: '13px', color: '#475569', lineHeight: 1.6 }}>
          建议先浏览
          <Link
            to="/courses"
            style={{ color: '#2563eb', textDecoration: 'none', margin: '0 3px' }}
          >
            课程内容
          </Link>
          ，再回来做题练习效果更好。所有题目做完后，可以重做一遍巩固记忆。
        </div>
      </section>
    </Layout>
  );
}
