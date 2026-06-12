import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getCourseById } from '../data/courses';

const FinalProjectPage: React.FC = () => {
  const { courseId } = useParams<{ courseId: string }>();
  const navigate = useNavigate();

  const course = getCourseById(courseId || '');

  if (!course || !course.finalProject) {
    return (
      <div className="max-w-3xl mx-auto p-6">
        <div className="text-center py-12">
          <div className="text-6xl mb-4">📋</div>
          <h2 className="text-xl font-semibold text-gray-700 mb-2">未找到综合实战项目</h2>
          <button
            onClick={() => navigate(-1)}
            className="text-blue-600 hover:text-blue-700 font-medium"
          >
            返回
          </button>
        </div>
      </div>
    );
  }

  const { finalProject } = course;

  return (
    <div className="max-w-4xl mx-auto p-6">
      {/* 顶部导航 */}
      <div className="flex items-center justify-between mb-8">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-gray-600 hover:text-gray-800"
        >
          <span>←</span>
          返回
        </button>
        <h1 className="text-xl font-bold text-gray-900">课程综合实战项目</h1>
        <div className="w-20"></div>
      </div>

      {/* 项目标题 */}
      <div className="mb-8 p-6 bg-gradient-to-r from-blue-500 to-blue-600 rounded-2xl text-white">
        <div className="flex items-center gap-3 mb-3">
          <span className="text-3xl">🎯</span>
          <h2 className="text-2xl font-bold">{finalProject.title}</h2>
        </div>
        <p className="text-blue-100">{finalProject.description}</p>
      </div>

      {/* 项目要求 */}
      <div className="mb-8 p-6 bg-gray-50 rounded-xl">
        <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
          <span className="text-xl">📋</span>
          项目要求
        </h3>
        <ul className="space-y-3">
          {finalProject.requirements.map((req, index) => (
            <li key={index} className="flex items-start gap-3">
              <span className="flex-shrink-0 w-6 h-6 rounded-full bg-blue-100 text-blue-600 text-sm font-medium flex items-center justify-center">
                {index + 1}
              </span>
              <span className="text-gray-700">{req}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* 数据说明 */}
      <div className="mb-8 p-6 bg-green-50 rounded-xl border border-green-100">
        <h3 className="text-lg font-semibold text-green-800 mb-3 flex items-center gap-2">
          <span className="text-xl">📊</span>
          数据集说明
        </h3>
        <p className="text-green-700">{finalProject.dataDescription}</p>
      </div>

      {/* 分步指引 */}
      <div className="mb-8">
        <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
          <span className="text-xl">🚀</span>
          分步指引
        </h3>
        <div className="space-y-4">
          {finalProject.steps.map((step, index) => (
            <div key={index} className="flex items-start gap-4 p-4 bg-white rounded-xl border border-gray-200">
              <div className="flex-shrink-0 relative">
                <span className="w-10 h-10 rounded-full bg-blue-500 text-white text-sm font-bold flex items-center justify-center">
                  {index + 1}
                </span>
                {index < finalProject.steps.length - 1 && (
                  <div className="absolute top-10 left-1/2 w-0.5 h-8 bg-blue-200 transform -translate-x-1/2"></div>
                )}
              </div>
              <div className="pt-1">
                <p className="text-gray-800 font-medium">{step}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 参考答案 */}
      <div className="mb-8 p-6 bg-amber-50 rounded-xl border border-amber-200">
        <h3 className="text-lg font-semibold text-amber-800 mb-3 flex items-center gap-2">
          <span className="text-xl">💡</span>
          参考思路与答案
        </h3>
        <div className="text-amber-700 whitespace-pre-wrap">
          {finalProject.referenceAnswer}
        </div>
      </div>

      {/* 完成按钮 */}
      <div className="flex items-center justify-center">
        <button
          onClick={() => navigate(-1)}
          className="px-8 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors"
        >
          完成项目，返回
        </button>
      </div>
    </div>
  );
};

export default FinalProjectPage;
