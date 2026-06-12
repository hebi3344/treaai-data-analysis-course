import React from 'react';
import type { Chapter } from '../data/courses';

interface ChapterContentProps {
  chapter: Chapter;
}

const ChapterContent: React.FC<ChapterContentProps> = ({ chapter }) => {
  const renderSection = (section: { title: string; content: string; tips?: string[]; code?: string; codeExplanation?: string[] }) => {
    const lines = section.content.split('\n');
    
    return (
      <div key={section.title} className="mb-8">
        <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
          <span className="w-1 h-5 bg-blue-500 rounded-full"></span>
          {section.title}
        </h3>
        
        <div className="prose prose-sm max-w-none text-gray-700 space-y-4">
          {lines.map((line, index) => {
            // 处理标题行
            if (line.startsWith('【') && line.endsWith('】')) {
              return (
                <h4 key={index} className="text-base font-semibold text-gray-800 mt-4 mb-2">
                  {line.slice(1, -1)}
                </h4>
              );
            }
            
            // 处理加粗文本
            if (line.includes('**')) {
              const parts = line.split(/(\*\*.*?\*\*)/g);
              return (
                <p key={index} className="leading-relaxed">
                  {parts.map((part, i) => 
                    part.startsWith('**') && part.endsWith('**') 
                      ? <strong key={i} className="font-semibold text-gray-900">{part.slice(2, -2)}</strong>
                      : part
                  )}
                </p>
              );
            }
            
            // 处理列表项
            if (line.match(/^\d+\.\s/)) {
              const [num, ...rest] = line.split('. ');
              return (
                <div key={index} className="flex gap-3 ml-2">
                  <span className="flex-shrink-0 w-6 h-6 rounded-full bg-blue-100 text-blue-600 text-sm font-medium flex items-center justify-center">
                    {num}
                  </span>
                  <span className="leading-relaxed">{rest.join('. ')}</span>
                </div>
              );
            }
            
            // 处理子列表项
            if (line.match(/^\s{2,}-/)) {
              return (
                <div key={index} className="flex gap-2 ml-6">
                  <span className="flex-shrink-0 w-1.5 h-1.5 rounded-full bg-gray-400 mt-2"></span>
                  <span className="leading-relaxed">{line.trim().slice(1)}</span>
                </div>
              );
            }
            
            // 处理示例项
            if (line.match(/^示例：/)) {
              return (
                <div key={index} className="flex gap-2 ml-4">
                  <span className="text-gray-400">示例：</span>
                  <code className="text-gray-600 bg-gray-100 px-2 py-0.5 rounded text-sm">
                    {line.slice(3)}
                  </code>
                </div>
              );
            }
            
            // 普通文本
            if (line.trim()) {
              return <p key={index} className="leading-relaxed">{line}</p>;
            }
            
            return null;
          })}
        </div>
        
        {/* 代码块 */}
        {section.code && (
          <div className="mt-4 bg-gray-900 rounded-lg overflow-hidden">
            <div className="flex items-center justify-between px-4 py-2 bg-gray-800">
              <span className="text-xs text-gray-400">代码示例</span>
            </div>
            <pre className="p-4 text-sm text-gray-100 overflow-x-auto">
              <code>{section.code}</code>
            </pre>
          </div>
        )}
        
        {/* 代码解释 */}
        {section.codeExplanation && (
          <div className="mt-3 bg-blue-50 rounded-lg p-4">
            <h5 className="text-sm font-semibold text-blue-800 mb-2">代码说明</h5>
            <ul className="space-y-1">
              {section.codeExplanation.map((explanation, i) => (
                <li key={i} className="text-sm text-blue-700 flex items-start gap-2">
                  <span className="text-blue-400">•</span>
                  {explanation}
                </li>
              ))}
            </ul>
          </div>
        )}
        
        {/* 小白提示框 */}
        {section.tips && section.tips.length > 0 && (
          <div className="mt-4 space-y-2">
            {section.tips.map((tip, index) => (
              <div 
                key={index} 
                className="flex items-start gap-3 bg-amber-50 border border-amber-200 rounded-lg p-3"
              >
                <span className="flex-shrink-0 text-amber-600 text-lg">💡</span>
                <p className="text-sm text-amber-800">{tip}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="max-w-3xl mx-auto">
      {/* 章节标题 */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">{chapter.title}</h1>
      </div>
      
      {/* 学习目标 */}
      <div className="mb-8 bg-blue-50 rounded-xl p-6 border border-blue-100">
        <h3 className="text-base font-semibold text-blue-800 mb-3 flex items-center gap-2">
          <span className="text-xl">🎯</span>
          学习目标
        </h3>
        <ul className="space-y-2">
          {chapter.learningObjectives.map((objective, index) => (
            <li key={index} className="flex items-start gap-2 text-sm text-blue-700">
              <span className="flex-shrink-0 w-5 h-5 rounded-full bg-blue-200 text-blue-700 text-xs font-medium flex items-center justify-center mt-0.5">
                {index + 1}
              </span>
              {objective}
            </li>
          ))}
        </ul>
      </div>
      
      {/* 前置知识 */}
      {chapter.prerequisites && chapter.prerequisites.length > 0 && (
        <div className="mb-8 bg-gray-50 rounded-xl p-6 border border-gray-100">
          <h3 className="text-base font-semibold text-gray-700 mb-3 flex items-center gap-2">
            <span className="text-xl">📚</span>
            前置知识
          </h3>
          <div className="flex flex-wrap gap-2">
            {chapter.prerequisites.map((prereq, index) => (
              <span 
                key={index}
                className="px-3 py-1 bg-white border border-gray-200 rounded-full text-sm text-gray-600"
              >
                {prereq}
              </span>
            ))}
          </div>
        </div>
      )}
      
      {/* 章节内容 */}
      {chapter.sections.map((section) => renderSection(section))}
    </div>
  );
};

export default ChapterContent;
