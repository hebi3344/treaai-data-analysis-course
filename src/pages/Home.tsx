import { Link } from 'react-router-dom';
import Layout from '../components/Layout';
import { courses } from '../data/courses';

export default function Home() {
  const totalQuestions = courses.reduce(
    (sum, course) => sum + course.chapters.reduce((s, ch) => s + ch.practiceQuestions.length, 0),
    0
  );
  const totalChapters = courses.reduce((sum, c) => sum + c.chapters.length, 0);
  const excelCourses = courses.filter(c => !c.hasPython).length;
  const pythonCourses = courses.filter(c => c.hasPython).length;

  return (
    <Layout>
      {/* 欢迎区 */}
      <section className="mb-8" style={{ textAlign: 'center', padding: '20px 0 12px' }}>
        <div
          className="inline-block text-xs font-semibold mb-3"
          style={{
            backgroundColor: '#e0f2fe',
            color: '#0369a1',
            padding: '4px 14px',
            borderRadius: '999px',
          }}
        >
          TreaAI · 商务数据分析实战
        </div>
        <h1
          className="mb-3"
          style={{
            fontSize: '28px',
            fontWeight: 700,
            color: '#0f172a',
            lineHeight: 1.35,
          }}
        >
          选择你的学习路径
        </h1>
        <p
          className="mx-auto"
          style={{
            fontSize: '14px',
            color: '#64748b',
            maxWidth: '480px',
            lineHeight: 1.7,
          }}
        >
          先学习课程打好基础，再进入练习中心巩固。建议两部分交替进行。
        </p>
      </section>

      {/* 双入口卡片 */}
      <section
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '20px',
          marginBottom: '28px',
        }}
      >
        {/* 课程中心 */}
        <Link
          to="/courses"
          style={{
            display: 'block',
            padding: '28px 26px',
            backgroundColor: '#fff',
            borderRadius: '16px',
            border: '1px solid #e2e8f0',
            textDecoration: 'none',
            color: '#0f172a',
            transition: 'all 0.2s ease',
            boxShadow: '0 1px 3px rgba(0,0,0,0.02)',
            position: 'relative',
            overflow: 'hidden',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = 'translateY(-2px)';
            e.currentTarget.style.boxShadow = '0 8px 24px rgba(37,99,235,0.12)';
            e.currentTarget.style.borderColor = '#bfdbfe';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = 'translateY(0)';
            e.currentTarget.style.boxShadow = '0 1px 3px rgba(0,0,0,0.02)';
            e.currentTarget.style.borderColor = '#e2e8f0';
          }}
        >
          <div
            style={{
              width: '48px',
              height: '48px',
              borderRadius: '12px',
              backgroundColor: '#eff6ff',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '24px',
              marginBottom: '14px',
            }}
          >
            📚
          </div>
          <h2 style={{ fontSize: '20px', fontWeight: 700, color: '#1e3a8a', marginBottom: '6px' }}>
            课程中心
          </h2>
          <p style={{ fontSize: '13px', color: '#64748b', lineHeight: 1.6, marginBottom: '16px' }}>
            从零基础开始，系统学习商务数据分析的核心概念、工具和方法。
          </p>
          <div
            style={{
              display: 'flex',
              gap: '14px',
              paddingTop: '14px',
              borderTop: '1px solid #f1f5f9',
            }}
          >
            <div>
              <div style={{ fontSize: '18px', fontWeight: 700, color: '#2563eb' }}>{courses.length}</div>
              <div style={{ fontSize: '11px', color: '#94a3b8' }}>门课程</div>
            </div>
            <div>
              <div style={{ fontSize: '18px', fontWeight: 700, color: '#2563eb' }}>{totalChapters}</div>
              <div style={{ fontSize: '11px', color: '#94a3b8' }}>个章节</div>
            </div>
            <div>
              <div style={{ fontSize: '18px', fontWeight: 700, color: '#2563eb' }}>{excelCourses}</div>
              <div style={{ fontSize: '11px', color: '#94a3b8' }}>Excel 课程</div>
            </div>
          </div>
          <div
            style={{
              position: 'absolute',
              right: '20px',
              top: '24px',
              fontSize: '12px',
              color: '#2563eb',
              fontWeight: 500,
            }}
          >
            进入 →
          </div>
        </Link>

        {/* 练习中心 */}
        <Link
          to="/practice"
          style={{
            display: 'block',
            padding: '28px 26px',
            backgroundColor: '#fff',
            borderRadius: '16px',
            border: '1px solid #e2e8f0',
            textDecoration: 'none',
            color: '#0f172a',
            transition: 'all 0.2s ease',
            boxShadow: '0 1px 3px rgba(0,0,0,0.02)',
            position: 'relative',
            overflow: 'hidden',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = 'translateY(-2px)';
            e.currentTarget.style.boxShadow = '0 8px 24px rgba(5,150,105,0.12)';
            e.currentTarget.style.borderColor = '#a7f3d0';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = 'translateY(0)';
            e.currentTarget.style.boxShadow = '0 1px 3px rgba(0,0,0,0.02)';
            e.currentTarget.style.borderColor = '#e2e8f0';
          }}
        >
          <div
            style={{
              width: '48px',
              height: '48px',
              borderRadius: '12px',
              backgroundColor: '#ecfdf5',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '24px',
              marginBottom: '14px',
            }}
          >
            ✏️
          </div>
          <h2 style={{ fontSize: '20px', fontWeight: 700, color: '#064e3b', marginBottom: '6px' }}>
            练习中心
          </h2>
          <p style={{ fontSize: '13px', color: '#64748b', lineHeight: 1.6, marginBottom: '16px' }}>
            选择题、判断题、代码题、案例分析题，所有练习集中在这里随时做题。
          </p>
          <div
            style={{
              display: 'flex',
              gap: '14px',
              paddingTop: '14px',
              borderTop: '1px solid #f1f5f9',
            }}
          >
            <div>
              <div style={{ fontSize: '18px', fontWeight: 700, color: '#059669' }}>{totalQuestions}</div>
              <div style={{ fontSize: '11px', color: '#94a3b8' }}>道练习题</div>
            </div>
            <div>
              <div style={{ fontSize: '18px', fontWeight: 700, color: '#059669' }}>{totalChapters}</div>
              <div style={{ fontSize: '11px', color: '#94a3b8' }}>个章节练习</div>
            </div>
            <div>
              <div style={{ fontSize: '18px', fontWeight: 700, color: '#059669' }}>{pythonCourses}</div>
              <div style={{ fontSize: '11px', color: '#94a3b8' }}>Python 实战</div>
            </div>
          </div>
          <div
            style={{
              position: 'absolute',
              right: '20px',
              top: '24px',
              fontSize: '12px',
              color: '#059669',
              fontWeight: 500,
            }}
          >
            进入 →
          </div>
        </Link>
      </section>

      {/* 快速开始 */}
      <section
        style={{
          padding: '20px 24px',
          backgroundColor: '#f8fafc',
          borderRadius: '12px',
          border: '1px solid #e2e8f0',
          display: 'flex',
          alignItems: 'center',
          gap: '14px',
        }}
      >
        <span style={{ fontSize: '24px' }}>💡</span>
        <div style={{ fontSize: '13px', color: '#475569', lineHeight: 1.7, flex: 1 }}>
          <strong style={{ color: '#0f172a' }}>学习建议：</strong>
          先在「课程中心」学习章节内容，理解核心概念后，再到「练习中心」完成对应章节的练习题。每学完一章立即做一章练习，效果最好。
        </div>
      </section>
    </Layout>
  );
}
