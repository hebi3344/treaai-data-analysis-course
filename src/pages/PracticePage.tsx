import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getCourseById } from '../data/courses';
import PythonEditor from '../components/PythonEditor';
import ExcelExercise from '../components/ExcelExercise';

const PracticePage: React.FC = () => {
  const { courseId, chapterId } = useParams<{ courseId: string; chapterId: string }>();
  const navigate = useNavigate();
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [userAnswers, setUserAnswers] = useState<{ [key: number]: string | string[] }>({});
  const [submittedMap, setSubmittedMap] = useState<{ [key: number]: boolean }>({});
  const [showAnswerMap, setShowAnswerMap] = useState<{ [key: number]: boolean }>({});
  const [excelDataMap, setExcelDataMap] = useState<{ [key: number]: string[][] }>({});

  const course = getCourseById(courseId || '');
  const chapter = course?.chapters.find(c => c.id === chapterId);
  const isPythonCourse = course?.hasPython ?? false;

  if (!course || !chapter) {
    return (
      <div className="h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="text-6xl mb-4">📚</div>
          <h2 className="text-xl font-semibold text-gray-700 mb-2">未找到章节</h2>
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

  const currentQuestion = chapter.practiceQuestions[currentQuestionIndex];
  const submitted = submittedMap[currentQuestionIndex] || false;
  const showAnswer = showAnswerMap[currentQuestionIndex] || false;

  const handleOptionClick = (option: string) => {
    setUserAnswers({
      ...userAnswers,
      [currentQuestionIndex]: option
    });
  };

  const handleJudgeToggle = (value: string) => {
    setUserAnswers({
      ...userAnswers,
      [currentQuestionIndex]: value
    });
  };

  const handleCodeChange = (code: string) => {
    setUserAnswers({
      ...userAnswers,
      [currentQuestionIndex]: code
    });
  };

  const handleExcelDataChange = (data: string[][]) => {
    setExcelDataMap({
      ...excelDataMap,
      [currentQuestionIndex]: data
    });
  };

  const getInitialExcelData = (idx: number): string[][] | undefined => {
    return excelDataMap[idx];
  };

  const handleSubmit = () => {
    setSubmittedMap({ ...submittedMap, [currentQuestionIndex]: true });
    setShowAnswerMap({ ...showAnswerMap, [currentQuestionIndex]: true });
  };

  const handleContinue = () => {
    navigate(-1);
  };

  const handleBack = () => {
    navigate(-1);
  };

  const handleNextQuestion = () => {
    if (currentQuestionIndex < chapter.practiceQuestions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    }
  };

  const handlePrevQuestion = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1);
    }
  };

  const getInitialCodeForQuestion = (idx: number) => {
    const q = chapter.practiceQuestions[idx];
    if (userAnswers[idx] && typeof userAnswers[idx] === 'string' && (userAnswers[idx] as string).trim().length > 0) {
      return userAnswers[idx] as string;
    }
    if (q.type === 'code') {
      return `# 在这里编写Python代码\n\n# 当前题目：${q.question || ''}\n\nprint("开始练习...")`;
    }
    return `# 在这里编写Python代码\n\n# 当前题目：${q.question || ''}\n\nprint("开始练习...")`;
  };

  const getQuestionTypeIcon = (type: string) => {
    switch (type) {
      case 'choice': return '○';
      case 'judge': return '◱';
      case 'code': return '⊕';
      case 'analysis': return '◈';
      default: return '○';
    }
  };

  const getQuestionTypeLabel = (type: string) => {
    switch (type) {
      case 'choice': return '选择题';
      case 'judge': return '判断题';
      case 'code': return '代码题';
      case 'analysis': return '分析题';
      default: return '';
    }
  };

  const renderQuestionContent = () => {
    if (!currentQuestion) return null;

    return (
      <div className="space-y-4">
        {/* 题目内容 */}
        <div className="p-4 bg-white rounded-xl border border-gray-200 shadow-sm">
          <div className="flex items-center gap-2 mb-3">
            <span className={`px-2 py-0.5 rounded text-xs font-medium ${
              currentQuestion.type === 'choice' ? 'bg-blue-100 text-blue-700' :
              currentQuestion.type === 'judge' ? 'bg-purple-100 text-purple-700' :
              currentQuestion.type === 'code' ? 'bg-green-100 text-green-700' :
              'bg-orange-100 text-orange-700'
            }`}>
              {getQuestionTypeLabel(currentQuestion.type)}
            </span>
            <span className="text-sm text-gray-500">第 {currentQuestionIndex + 1} / {chapter.practiceQuestions.length} 题</span>
          </div>
          <p className="text-gray-800 font-medium text-lg leading-relaxed">
            {currentQuestion.question}
          </p>
        </div>

        {/* 选择题选项 */}
        {currentQuestion.type === 'choice' && currentQuestion.options && (
          <div className="space-y-3">
            {currentQuestion.options.map((option, optIndex) => {
              const isSelected = userAnswers[currentQuestionIndex] === option;
              const isCorrectAnswer = option === currentQuestion.answer;
              const showResult = submitted;

              return (
                <button
                  key={optIndex}
                  onClick={() => !submitted && handleOptionClick(option)}
                  disabled={submitted}
                  className={`w-full text-left px-5 py-4 rounded-xl border-2 transition-all duration-200 ${
                    showResult
                      ? isCorrectAnswer
                        ? 'border-green-500 bg-green-50 text-green-800 shadow-md'
                        : isSelected
                        ? 'border-red-500 bg-red-50 text-red-800 shadow-md'
                        : 'border-gray-200 text-gray-500 bg-gray-50'
                      : isSelected
                      ? 'border-blue-500 bg-blue-50 text-blue-800 shadow-md scale-[1.01]'
                      : 'border-gray-200 hover:border-blue-400 hover:bg-blue-50 hover:text-blue-700'
                  } ${submitted ? 'cursor-default' : 'cursor-pointer'}`}
                >
                  <div className="flex items-center">
                    <span className={`w-8 h-8 rounded-full flex items-center justify-center font-bold mr-4 ${
                      showResult
                        ? isCorrectAnswer
                          ? 'bg-green-500 text-white'
                          : isSelected
                          ? 'bg-red-500 text-white'
                          : 'bg-gray-200 text-gray-500'
                        : isSelected
                        ? 'bg-blue-500 text-white'
                        : 'bg-gray-200 text-gray-600'
                    }`}>
                      {String.fromCharCode(65 + optIndex)}
                    </span>
                    <span className="flex-1">{option}</span>
                    {showResult && isCorrectAnswer && (
                      <span className="ml-3 text-green-600 font-semibold text-lg">✓</span>
                    )}
                    {showResult && isSelected && !isCorrectAnswer && (
                      <span className="ml-3 text-red-600 font-semibold text-lg">✗</span>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        )}

        {/* 判断题选项 */}
        {currentQuestion.type === 'judge' && (
          <div className="flex gap-4">
            <button
              onClick={() => !submitted && handleJudgeToggle('正确')}
              disabled={submitted}
              className={`flex-1 py-5 rounded-xl border-2 font-semibold text-lg transition-all duration-200 ${
                submitted
                  ? userAnswers[currentQuestionIndex] === '正确'
                    ? currentQuestion.answer === '正确'
                      ? 'border-green-500 bg-green-50 text-green-800 shadow-md'
                      : 'border-red-500 bg-red-50 text-red-800 shadow-md'
                    : currentQuestion.answer === '正确'
                    ? 'border-green-500 bg-green-50 text-green-800 shadow-md'
                    : 'border-gray-200 text-gray-500 bg-gray-50'
                  : userAnswers[currentQuestionIndex] === '正确'
                  ? 'border-green-500 bg-green-50 text-green-800 shadow-md scale-[1.01]'
                  : 'border-gray-200 hover:border-green-400 hover:bg-green-50 hover:text-green-700'
              } ${submitted ? 'cursor-default' : 'cursor-pointer'}`}
            >
              <div className="flex items-center justify-center">
                <span className={`w-10 h-10 rounded-full flex items-center justify-center mr-3 ${
                  userAnswers[currentQuestionIndex] === '正确' && !submitted
                    ? 'bg-green-500 text-white'
                    : 'bg-gray-200 text-gray-600'
                }`}>
                  ✓
                </span>
                正确
                {submitted && currentQuestion.answer === '正确' && (
                  <span className="ml-3 text-green-600 font-bold text-xl">✓</span>
                )}
              </div>
            </button>
            <button
              onClick={() => !submitted && handleJudgeToggle('错误')}
              disabled={submitted}
              className={`flex-1 py-5 rounded-xl border-2 font-semibold text-lg transition-all duration-200 ${
                submitted
                  ? userAnswers[currentQuestionIndex] === '错误'
                    ? currentQuestion.answer === '错误'
                      ? 'border-green-500 bg-green-50 text-green-800 shadow-md'
                      : 'border-red-500 bg-red-50 text-red-800 shadow-md'
                    : currentQuestion.answer === '错误'
                    ? 'border-green-500 bg-green-50 text-green-800 shadow-md'
                    : 'border-gray-200 text-gray-500 bg-gray-50'
                  : userAnswers[currentQuestionIndex] === '错误'
                  ? 'border-red-500 bg-red-50 text-red-800 shadow-md scale-[1.01]'
                  : 'border-gray-200 hover:border-red-400 hover:bg-red-50 hover:text-red-700'
              } ${submitted ? 'cursor-default' : 'cursor-pointer'}`}
            >
              <div className="flex items-center justify-center">
                <span className={`w-10 h-10 rounded-full flex items-center justify-center mr-3 ${
                  userAnswers[currentQuestionIndex] === '错误' && !submitted
                    ? 'bg-red-500 text-white'
                    : 'bg-gray-200 text-gray-600'
                }`}>
                  ✗
                </span>
                错误
                {submitted && currentQuestion.answer === '错误' && (
                  <span className="ml-3 text-green-600 font-bold text-xl">✓</span>
                )}
              </div>
            </button>
          </div>
        )}

        {/* 答案展示区 */}
        {showAnswer && (
          <div className="space-y-3">
            {/* 参考答案 */}
            <div className="bg-gray-50 rounded-xl p-4 border border-gray-200">
              <h5 className="text-sm font-semibold text-gray-700 mb-2">参考答案</h5>
              <pre className="text-sm text-gray-600 whitespace-pre-wrap font-sans">
                {currentQuestion.answer}
              </pre>
            </div>
            {/* 解析 */}
            <div className="bg-blue-50 rounded-xl p-4 border border-blue-100">
              <h5 className="text-sm font-semibold text-blue-800 mb-1">解析</h5>
              <p className="text-sm text-blue-700">{currentQuestion.explanation}</p>
            </div>
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="h-screen flex flex-col bg-gray-50">
      {/* 顶部导航 */}
      <div className="bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between shadow-sm">
        <button
          onClick={handleBack}
          className="flex items-center gap-2 text-gray-700 hover:text-gray-900 transition-colors font-medium"
        >
          <span className="text-xl">←</span>
          <span>返回</span>
        </button>
        <div className="text-center">
          <h1 className="text-lg font-bold text-gray-900">章节练习</h1>
          <p className="text-sm text-gray-500">{chapter.title}</p>
        </div>
        <div className="w-28"></div>
      </div>

      {/* 主体内容 */}
      <div className="flex-1 flex overflow-hidden">
        {/* 左侧：题目列表 */}
        <div className="w-80 bg-white border-r border-gray-200 flex flex-col">
          <div className="p-4 border-b border-gray-200 bg-gradient-to-r from-blue-50 to-indigo-50">
            <h2 className="font-semibold text-gray-800 mb-1">练习题目</h2>
            <p className="text-sm text-gray-500">
              {isPythonCourse ? 'Python' : 'Excel'} · 共 {chapter.practiceQuestions.length} 道
            </p>
          </div>
          <div className="flex-1 overflow-y-auto p-3 space-y-2">
            {chapter.practiceQuestions.map((q, idx) => {
              const isActive = idx === currentQuestionIndex;
              const hasAnswer = userAnswers[idx] !== undefined;
              return (
                <button
                  key={idx}
                  onClick={() => setCurrentQuestionIndex(idx)}
                  className={`w-full text-left px-4 py-3 rounded-xl transition-all flex items-center gap-3 ${
                    isActive
                      ? 'bg-blue-600 text-white shadow-lg scale-[1.02]'
                      : hasAnswer
                      ? 'bg-green-50 text-green-700 border-2 border-green-200'
                      : 'bg-gray-50 text-gray-700 hover:bg-gray-100 border-2 border-transparent'
                  }`}
                >
                  <span className={`text-lg ${isActive ? 'text-white' : 'text-gray-400'}`}>
                    {getQuestionTypeIcon(q.type)}
                  </span>
                  <div className="flex-1 min-w-0">
                    <div className={`text-sm font-medium truncate ${isActive ? 'text-white' : ''}`}>
                      {getQuestionTypeLabel(q.type)}
                    </div>
                    <div className={`text-xs truncate ${isActive ? 'text-blue-200' : 'text-gray-400'}`}>
                      第 {idx + 1} 题
                    </div>
                  </div>
                  {hasAnswer && (
                    <span className={`${isActive ? 'text-white' : 'text-green-500'} font-bold`}>✓</span>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* 中间：题目内容 */}
        <div className="flex-1 flex flex-col overflow-hidden">
          <div className="flex-1 overflow-y-auto p-6">
            {renderQuestionContent()}
          </div>

          {/* 底部操作栏 */}
          <div className="bg-white border-t border-gray-200 px-6 py-4 shadow-sm">
            <div className="flex items-center justify-between">
              <button
                onClick={handlePrevQuestion}
                disabled={currentQuestionIndex === 0}
                className={`px-5 py-2.5 rounded-lg font-medium transition-all ${
                  currentQuestionIndex === 0
                    ? 'text-gray-300 cursor-not-allowed'
                    : 'text-gray-700 hover:bg-gray-100'
                }`}
              >
                ← 上一题
              </button>

              <div className="flex items-center gap-3">
                {!submitted ? (
                  <button
                    onClick={handleSubmit}
                    className="px-8 py-2.5 bg-blue-600 text-white font-semibold rounded-xl hover:bg-blue-700 transition-colors shadow-lg hover:shadow-xl"
                  >
                    提交答案
                  </button>
                ) : (
                  <>
                    {currentQuestionIndex < chapter.practiceQuestions.length - 1 ? (
                      <button
                        onClick={handleNextQuestion}
                        className="px-8 py-2.5 bg-blue-600 text-white font-semibold rounded-xl hover:bg-blue-700 transition-colors shadow-lg hover:shadow-xl"
                      >
                        下一题 →
                      </button>
                    ) : (
                      <button
                        onClick={handleContinue}
                        className="px-8 py-2.5 bg-green-600 text-white font-semibold rounded-xl hover:bg-green-700 transition-colors shadow-lg hover:shadow-xl"
                      >
                        完成练习
                      </button>
                    )}
                  </>
                )}
              </div>

              <button
                onClick={handleNextQuestion}
                disabled={currentQuestionIndex === chapter.practiceQuestions.length - 1}
                className={`px-5 py-2.5 rounded-lg font-medium transition-all ${
                  currentQuestionIndex === chapter.practiceQuestions.length - 1
                    ? 'text-gray-300 cursor-not-allowed'
                    : 'text-gray-700 hover:bg-gray-100'
                }`}
              >
                下一题 →
              </button>
            </div>
          </div>
        </div>

        {/* 右侧：练习窗口 */}
        <div className="w-[600px] bg-gray-100 p-4 overflow-y-auto">
          <div className="mb-3 flex items-center justify-between">
            <h3 className="font-semibold text-gray-700">
              {isPythonCourse ? 'Python' : 'Excel'} 练习窗口
            </h3>
            <span className={`text-xs px-2 py-1 rounded-full ${
              isPythonCourse
                ? 'bg-green-100 text-green-700'
                : 'bg-blue-100 text-blue-700'
            }`}>
              {isPythonCourse ? 'Python 3' : 'Excel 模拟'}
            </span>
          </div>
          {isPythonCourse ? (
            <div className="h-[calc(100%-2rem)] bg-gray-900 rounded-xl overflow-hidden">
              <PythonEditor
                key={currentQuestionIndex}
                initialCode={getInitialCodeForQuestion(currentQuestionIndex)}
                onCodeChange={handleCodeChange}
              />
            </div>
          ) : (
            <div className="h-[calc(100%-2rem)]">
              <ExcelExercise
                key={currentQuestionIndex}
                initialData={getInitialExcelData(currentQuestionIndex)}
                task={currentQuestion?.type === 'analysis' ? currentQuestion.question : '请根据题目要求完成Excel操作练习'}
                onDataChange={handleExcelDataChange}
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default PracticePage;
