import { Link, useLocation } from 'react-router-dom';

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const location = useLocation();
  const navItems = [
    { path: '/', label: '课程中心' },
    { path: '/practice', label: '练习中心' },
    { path: '/profile', label: '学习进度' },
  ];

  return (
    <div className="min-h-screen flex flex-col" style={{ backgroundColor: '#f5f5f7' }}>
      {/* 顶部导航栏 */}
      <header
        className="sticky top-0 z-50"
        style={{
          backgroundColor: 'rgba(255, 255, 255, 0.85)',
          backdropFilter: 'saturate(180%) blur(20px)',
          WebkitBackdropFilter: 'saturate(180%) blur(20px)',
          borderBottom: '1px solid rgba(0, 0, 0, 0.05)',
          boxShadow: '0 1px 3px rgba(0, 0, 0, 0.03)',
        }}
      >
        <div
          className="mx-auto px-8 h-16 flex items-center justify-between"
          style={{ maxWidth: '1400px' }}
        >
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <div
              className="w-9 h-9 rounded-xl flex items-center justify-center transition-all duration-300 group-hover:scale-105"
              style={{ backgroundColor: '#0071e3' }}
            >
              <span className="text-white text-base font-semibold">T</span>
            </div>
            <span className="font-semibold text-lg tracking-tight" style={{ color: '#1d1d1f' }}>
              TreaAI
            </span>
          </Link>

          {/* 导航链接 */}
          <nav className="flex items-center gap-1">
            {navItems.map((item) => {
              const active =
                item.path === '/'
                  ? location.pathname === '/'
                  : location.pathname.startsWith(item.path);
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className="px-4 py-2 text-sm rounded-full transition-all duration-200 hover:bg-black/5"
                  style={{
                    backgroundColor: active ? 'rgba(0, 113, 227, 0.1)' : 'transparent',
                    color: active ? '#0071e3' : '#333333',
                    fontWeight: active ? 600 : 400,
                  }}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>
      </header>

      {/* 主内容区 */}
      <main className="flex-1">
        <div className="mx-auto px-6 py-8" style={{ maxWidth: '1200px' }}>
          {children}
        </div>
      </main>

      {/* 页脚 */}
      <footer
        className="py-5 text-sm border-t"
        style={{
          color: 'var(--text-tertiary)',
          borderColor: 'var(--border-light)',
          backgroundColor: 'var(--bg)',
        }}
      >
        <div className="mx-auto px-6 text-center" style={{ maxWidth: '1200px' }}>
          © 2026 TreaAI 商务数据分析实战课程
        </div>
      </footer>
    </div>
  );
};

export default Layout;
