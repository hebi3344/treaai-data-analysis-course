import { useState, useMemo } from 'react';
import Layout from '../components/Layout';
import CourseCard from '../components/CourseCard';
import { courses } from '../data/courses';

export default function Courses() {
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>('all');
  const [selectedSkill, setSelectedSkill] = useState<string>('all');

  const allSkills = useMemo(() => {
    const skills = new Set<string>();
    courses.forEach((course) => course.skills.forEach((skill) => skills.add(skill)));
    return Array.from(skills).sort();
  }, []);

  const filteredCourses = useMemo(() => {
    return courses.filter((course) => {
      if (selectedDifficulty !== 'all' && course.difficulty !== selectedDifficulty) {
        return false;
      }
      if (selectedSkill !== 'all' && !course.skills.includes(selectedSkill)) {
        return false;
      }
      return true;
    });
  }, [selectedDifficulty, selectedSkill]);

  const selectStyle: React.CSSProperties = {
    padding: '8px 32px 8px 12px',
    fontSize: '14px',
    backgroundColor: 'var(--bg)',
    color: 'var(--text)',
    border: '1px solid var(--border)',
    borderRadius: 'var(--radius-md)',
    cursor: 'pointer',
    appearance: 'none',
    WebkitAppearance: 'none',
    backgroundImage:
      "url(\"data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3e%3cpath stroke='%2364748b' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='M6 8l4 4 4-4'/%3e%3c/svg%3e\")",
    backgroundPosition: 'right 8px center',
    backgroundRepeat: 'no-repeat',
    backgroundSize: '20px',
  };

  return (
    <Layout>
      <div>
        {/* 标题 */}
        <div className="mb-8">
          <h1 style={{ fontSize: '24px', fontWeight: 700, color: 'var(--text)' }}>课程总览</h1>
          <p className="mt-1" style={{ fontSize: '14px', color: 'var(--text-secondary)' }}>
            共 {courses.length} 套商务数据分析实战课程，覆盖主流业务场景
          </p>
        </div>

        {/* 筛选 */}
        <div
          className="mb-6"
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '12px',
            alignItems: 'center',
          }}
        >
          <select value={selectedDifficulty} onChange={(e) => setSelectedDifficulty(e.target.value)} style={selectStyle}>
            <option value="all">全部难度</option>
            <option value="入门">入门</option>
            <option value="进阶">进阶</option>
            <option value="实战">实战</option>
          </select>

          <select value={selectedSkill} onChange={(e) => setSelectedSkill(e.target.value)} style={selectStyle}>
            <option value="all">全部技能</option>
            {allSkills.map((skill) => (
              <option key={skill} value={skill}>
                {skill}
              </option>
            ))}
          </select>

          {(selectedDifficulty !== 'all' || selectedSkill !== 'all') && (
            <button
              onClick={() => {
                setSelectedDifficulty('all');
                setSelectedSkill('all');
              }}
              style={{
                padding: '8px 14px',
                fontSize: '13px',
                backgroundColor: 'var(--primary-light)',
                color: 'var(--primary)',
                border: 'none',
                borderRadius: 'var(--radius-md)',
                cursor: 'pointer',
              }}
            >
              清除筛选
            </button>
          )}
        </div>

        {/* 结果数量 */}
        <div className="mb-4" style={{ fontSize: '13px', color: 'var(--text-tertiary)' }}>
          共 {filteredCourses.length} 门课程
        </div>

        {/* 课程卡片网格 */}
        {filteredCourses.length > 0 ? (
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
              gap: '16px',
            }}
          >
            {filteredCourses.map((course) => (
              <CourseCard key={course.id} course={course} />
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
            <p className="mb-3" style={{ fontSize: '14px', color: 'var(--text-secondary)' }}>
              未找到匹配的课程
            </p>
            <button
              onClick={() => {
                setSelectedDifficulty('all');
                setSelectedSkill('all');
              }}
              style={{
                padding: '7px 14px',
                fontSize: '13px',
                backgroundColor: 'var(--bg-tertiary)',
                color: 'var(--text-secondary)',
                border: '1px solid var(--border-light)',
                borderRadius: 'var(--radius-md)',
                cursor: 'pointer',
              }}
            >
              清除筛选
            </button>
          </div>
        )}
      </div>
    </Layout>
  );
}
