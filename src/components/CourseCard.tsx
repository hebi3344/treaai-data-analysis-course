import { Link } from 'react-router-dom';

interface CourseCardProps {
  course: any;
  compact?: boolean;
}

const CourseCard: React.FC<CourseCardProps> = ({ course, compact = false }) => {
  const difficultyColors: Record<string, { bg: string; text: string }> = {
    入门: { bg: 'var(--success-light)', text: 'var(--success)' },
    进阶: { bg: 'var(--primary-light)', text: 'var(--primary)' },
    实战: { bg: 'var(--info-light)', text: 'var(--info)' },
  };

  const diffColor = difficultyColors[course.difficulty] || difficultyColors['入门'];

  return (
    <Link
      to={`/course/${course.id}`}
      className="block transition-all"
      style={{
        backgroundColor: 'var(--bg)',
        border: '1px solid var(--border-light)',
        borderRadius: 'var(--radius-lg)',
        padding: '20px',
        textDecoration: 'none',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.borderColor = 'var(--border)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.borderColor = 'var(--border-light)';
      }}
    >
      {/* 顶部：图标和标签 */}
      <div className="flex items-start justify-between mb-3">
        <div
          className="flex items-center justify-center"
          style={{
            width: '32px',
            height: '32px',
            borderRadius: 'var(--radius)',
            backgroundColor: 'var(--primary-light)',
            color: 'var(--primary)',
            fontSize: '16px',
          }}
        >
          📊
        </div>

        <div className="flex items-center gap-1.5">
          <span
            className="text-xs font-medium"
            style={{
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
              className="text-xs"
              style={{
                backgroundColor: 'var(--bg-tertiary)',
                color: 'var(--text-secondary)',
                padding: '3px 8px',
                borderRadius: 'var(--radius-sm)',
              }}
            >
              Python
            </span>
          )}
        </div>
      </div>

      {/* 标题和描述 */}
      <h3 className="mb-2" style={{ fontSize: '16px', fontWeight: 600, color: 'var(--text)' }}>
        {course.title}
      </h3>

      {!compact && (
        <>
          <p
            className="mb-4"
            style={{
              fontSize: '13.5px',
              color: 'var(--text-secondary)',
              lineHeight: 1.6,
            }}
          >
            {course.description}
          </p>

          <div className="flex flex-wrap gap-1.5 mb-4">
            {course.skills.slice(0, 4).map((skill: string, idx: number) => (
              <span
                key={idx}
                className="text-xs"
                style={{
                  backgroundColor: 'var(--bg-secondary)',
                  color: 'var(--text-tertiary)',
                  padding: '2px 8px',
                  borderRadius: 'var(--radius-sm)',
                }}
              >
                {skill}
              </span>
            ))}
          </div>
        </>
      )}

      {/* 底部：章节数和进入按钮 */}
      <div
        className="flex items-center justify-between pt-3 mt-auto"
        style={{ borderTop: '1px solid var(--border-light)' }}
      >
        <span className="text-xs" style={{ color: 'var(--text-tertiary)' }}>
          {course.chapters?.length || 0} 个章节
        </span>
        <span className="text-sm font-medium flex items-center gap-1" style={{ color: 'var(--primary)' }}>
          进入学习
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M9 5l7 7-7 7" />
          </svg>
        </span>
      </div>
    </Link>
  );
};

export default CourseCard;
