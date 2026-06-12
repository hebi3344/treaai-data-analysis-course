import React, { useCallback, useEffect, useRef, useState } from 'react';
import { EditorState } from '@codemirror/state';
import { EditorView, keymap, lineNumbers, highlightActiveLine, highlightActiveLineGutter, drawSelection } from '@codemirror/view';
import { defaultKeymap, history, historyKeymap } from '@codemirror/commands';
import { pythonLanguage } from '@codemirror/lang-python';
import { autocompletion, closeBrackets, closeBracketsKeymap, completionKeymap } from '@codemirror/autocomplete';
import { syntaxHighlighting, HighlightStyle } from '@codemirror/language';
import { tags as t } from '@lezer/highlight';

const customHighlightStyle = HighlightStyle.define([
  { tag: t.keyword, color: '#c792ea' },
  { tag: t.string, color: '#c3e88d' },
  { tag: t.number, color: '#f78c6c' },
  { tag: t.bool, color: '#ff5370' },
  { tag: t.null, color: '#ff5370' },
  { tag: t.typeName, color: '#82aaff' },
  { tag: t.name, color: '#82aaff' },
  { tag: t.variableName, color: '#ffffff' },
  { tag: t.operator, color: '#89ddff' },
  { tag: t.comment, color: '#546e7a', fontStyle: 'italic' },
  { tag: t.meta, color: '#7c4dff' },
  { tag: t.string, color: '#c3e88d' },
  { tag: t.processingInstruction, color: '#c792ea' },
]);

const Editor = ({ initialCode, onChange, readOnly = false }: {
  initialCode: string;
  onChange: (code: string) => void;
  readOnly?: boolean;
}) => {
  const editorRef = useRef<HTMLDivElement>(null);
  const viewRef = useRef<EditorView | null>(null);

  useEffect(() => {
    if (!editorRef.current) return;

    const updateListener = EditorView.updateListener.of((update) => {
      if (update.docChanged) {
        onChange(update.state.doc.toString());
      }
    });

    const extensions = [
      lineNumbers(),
      highlightActiveLine(),
      highlightActiveLineGutter(),
      drawSelection(),
      history(),
      closeBrackets(),
      autocompletion(),
      syntaxHighlighting(customHighlightStyle),
      pythonLanguage,
      updateListener,
      keymap.of([
        ...defaultKeymap,
        ...historyKeymap,
        ...closeBracketsKeymap,
        ...completionKeymap,
      ]),
      EditorView.theme({
        '&': {
          height: '100%',
          fontSize: '14px',
          fontFamily: "'JetBrains Mono', 'Fira Code', 'Consolas', monospace",
          backgroundColor: '#1a1a2e',
        },
        '.cm-scroller': {
          overflow: 'auto',
          backgroundColor: '#1a1a2e',
        },
        '.cm-content': {
          padding: '8px 0',
          backgroundColor: '#1a1a2e',
        },
        '.cm-line': {
          padding: '0 12px',
          minHeight: '20px',
          color: '#ffffff',
        },
        '.cm-cursor': {
          borderLeftColor: '#82aaff',
        },
        '.cm-activeLine': {
          backgroundColor: 'rgba(130, 175, 255, 0.1)',
        },
        '.cm-activeLineGutter': {
          backgroundColor: 'rgba(130, 175, 255, 0.15)',
        },
        '.cm-gutters': {
          backgroundColor: '#1a1a2e',
          borderRight: '1px solid #2d2d44',
          minWidth: '40px',
        },
        '.cm-lineNumbers .cm-gutterElement': {
          padding: '0 8px 0 4px',
          color: '#546e7a',
        },
        '.cm-selectionBackground': {
          backgroundColor: 'rgba(130, 175, 255, 0.25)',
        },
        '.cm-completionInfo': {
          backgroundColor: '#1a1a2e',
          borderColor: '#3d5afe',
        },
        '.cm-tooltip-autocomplete': {
          backgroundColor: '#1a1a2e',
          borderColor: '#3d5afe',
        },
        '.cm-tooltip-autocomplete > ul > li[aria-selected]': {
          backgroundColor: '#3d5afe',
        },
      }),
      readOnly ? EditorState.readOnly.of(true) : [],
    ];

    const state = EditorState.create({
      doc: initialCode,
      extensions,
    });

    const view = new EditorView({
      state,
      parent: editorRef.current,
    });

    viewRef.current = view;

    return () => {
      view.destroy();
    };
  }, []);

  useEffect(() => {
    if (viewRef.current && viewRef.current.state.doc.toString() !== initialCode) {
      viewRef.current.dispatch({
        changes: {
          from: 0,
          to: viewRef.current.state.doc.length,
          insert: initialCode,
        },
      });
    }
  }, [initialCode]);

  return (
    <div ref={editorRef} className="h-full" />
  );
};

interface PythonEditorProps {
  initialCode: string;
  onCodeChange?: (code: string) => void;
}

const PythonEditor: React.FC<PythonEditorProps> = ({ initialCode, onCodeChange }) => {
  const [output, setOutput] = useState('');
  const [isRunning, setIsRunning] = useState(false);
  const [status, setStatus] = useState<'initializing' | 'loading_packages' | 'ready'>('initializing');
  const [availableFiles, setAvailableFiles] = useState<Array<{ name: string; size: number; preview: string }>>([]);
  const [expandedFile, setExpandedFile] = useState<string | null>(null);
  const [code, setCode] = useState(initialCode);

  const handleCodeChange = (newCode: string) => {
    setCode(newCode);
    if (onCodeChange) {
      onCodeChange(newCode);
    }
  };

  useEffect(() => {
    const initPyodide = async () => {
      try {
        setStatus('initializing');
        const pyodideScript = document.createElement('script');
        pyodideScript.src = 'https://cdn.jsdelivr.net/pyodide/v0.26.1/full/pyodide.js';
        pyodideScript.onload = async () => {
          try {
            // @ts-ignore
            const pyodide = await window.loadPyodide({
              indexURL: 'https://cdn.jsdelivr.net/pyodide/v0.26.1/full/',
            });
            setStatus('loading_packages');
            await pyodide.loadPackage(['micropip']);
            const micropip = pyodide.pyimport('micropip');
            await micropip.install(['pandas', 'numpy']);

            const files = [
              { name: 'sales.csv', url: '/data/sales.csv' },
              { name: 'employees.csv', url: '/data/employees.csv' },
              { name: 'online_sales.csv', url: '/data/online_sales.csv' },
            ];

            const loadedFiles: Array<{ name: string; size: number; preview: string }> = [];
            for (const f of files) {
              const resp = await fetch(f.url);
              const text = await resp.text();
              const encoder = new TextEncoder();
              // @ts-ignore
              pyodide.FS.writeFile(f.name, encoder.encode(text));
              const preview = text.split('\n').slice(0, 5).join('\n');
              loadedFiles.push({
                name: f.name,
                size: text.length,
                preview,
              });
            }
            setAvailableFiles(loadedFiles);
            setStatus('ready');
            // @ts-ignore
            window.pyodideInstance = pyodide;
          } catch (error) {
            console.error('Pyodide init failed:', error);
            setOutput(`初始化失败: ${error}`);
            setStatus('ready');
          }
        };
        document.head.appendChild(pyodideScript);
      } catch (error) {
        console.error('Failed to load pyodide:', error);
        setOutput(`加载失败: ${error}`);
        setStatus('ready');
      }
    };

    initPyodide();
  }, []);

  const runCode = useCallback(async () => {
    if (isRunning) return;
    setIsRunning(true);
    setOutput('');

    try {
      // @ts-ignore
      const pyodide = window.pyodideInstance;
      if (!pyodide) {
        setOutput('Python环境尚未就绪，请稍候...');
        setIsRunning(false);
        return;
      }

      const wrappedCode = `
import sys, io, traceback, warnings
warnings.filterwarnings('ignore', category=DeprecationWarning)
warnings.filterwarnings('ignore', category=FutureWarning)
warnings.filterwarnings('ignore', category=UserWarning)
_buf_out = io.StringIO()
_buf_err = io.StringIO()
_old_out = sys.stdout
_old_err = sys.stderr
sys.stdout = _buf_out
sys.stderr = _buf_err
try:
    _code_lines = ${JSON.stringify(code)}.split('\\n')
    _last_line = _code_lines[-1].strip() if _code_lines else ''
    _exec_code = '\\n'.join(_code_lines[:-1]) if len(_code_lines) > 1 else ''
    if _exec_code:
        exec(_exec_code, globals(), locals())
    if _last_line and _last_line:
        _result = eval(_last_line, globals(), locals())
        if _result is not None:
            print(_result)
except Exception as _e:
    try:
        exec(${JSON.stringify(code)}, globals(), locals())
    except Exception:
        _buf_err.write(traceback.format_exc())
sys.stdout = _old_out
sys.stderr = _old_err
(_buf_out.getvalue(), _buf_err.getvalue())
`;

      const result = await pyodide.runPythonAsync(wrappedCode);
      const stdout = result && result.length >= 1 ? String(result[0] || '') : '';
      const stderr = result && result.length >= 2 ? String(result[1] || '') : '';
      const combined = [stdout, stderr].filter(Boolean).join('\n').trim();
      setOutput(combined || '(无输出)');
    } catch (error: any) {
      const msg = error && error.message ? error.message : String(error);
      setOutput(`错误: ${msg}`);
    } finally {
      setIsRunning(false);
    }
  }, [code, isRunning]);

  const clearOutput = () => {
    setOutput('');
  };

  const resetCode = () => {
    setCode(initialCode);
    setOutput('');
  };

  const formatSize = (bytes: number) => {
    if (bytes < 1024) return `${bytes} B`;
    return `${(bytes / 1024).toFixed(1)} KB`;
  };

  return (
    <div className="flex flex-col h-full bg-gray-900 rounded-xl overflow-hidden shadow-lg">
      {/* 顶部工具栏 */}
      <div className="flex items-center justify-between px-4 py-3 bg-gray-800 border-b border-gray-700">
        <div className="flex items-center gap-3">
          <span className="text-gray-400 font-medium">Python 编辑器</span>
          <span className={`px-2 py-1 rounded-full text-xs font-medium ${
            status === 'ready' 
              ? 'bg-green-500/20 text-green-400' 
              : status === 'loading_packages'
              ? 'bg-yellow-500/20 text-yellow-400'
              : 'bg-gray-600/20 text-gray-400'
          }`}>
            {status === 'ready' ? '就绪 (pandas/numpy)' : status === 'loading_packages' ? '安装包中...' : '初始化中...'}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={clearOutput}
            className="px-3 py-1.5 bg-gray-700 hover:bg-gray-600 text-gray-300 text-sm rounded-lg transition-colors"
          >
            清空输出
          </button>
          <button
            onClick={resetCode}
            className="px-3 py-1.5 bg-gray-700 hover:bg-gray-600 text-gray-300 text-sm rounded-lg transition-colors"
          >
            重置代码
          </button>
          <button
            onClick={runCode}
            disabled={isRunning || status !== 'ready'}
            className={`px-4 py-1.5 text-sm font-semibold rounded-lg transition-all ${
              isRunning || status !== 'ready'
                ? 'bg-gray-600 text-gray-400 cursor-not-allowed'
                : 'bg-blue-600 hover:bg-blue-700 text-white shadow-md hover:shadow-lg'
            }`}
          >
            {isRunning ? (
              <span className="flex items-center gap-2">
                <svg className="w-4 h-4 animate-spin" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                </svg>
                运行中...
              </span>
            ) : (
              <span className="flex items-center gap-2">
                <span className="text-lg">▶</span>
                运行代码
              </span>
            )}
          </button>
        </div>
      </div>

      {/* 主编辑区 */}
      <div className="flex-1 flex overflow-hidden">
        {/* 左侧文件列表 */}
        <div className="w-56 bg-gray-800 border-r border-gray-700 flex flex-col">
          <div className="p-3 border-b border-gray-700">
            <div className="flex items-center gap-2 text-gray-400 text-sm">
              <span className="text-lg">📁</span>
              <span className="font-medium">数据文件</span>
            </div>
          </div>
          <div className="flex-1 overflow-y-auto p-2 space-y-1">
            {availableFiles.map((file) => (
              <div key={file.name} className="bg-gray-700/50 rounded-lg overflow-hidden">
                <button
                  onClick={() => setExpandedFile(expandedFile === file.name ? null : file.name)}
                  className="w-full px-3 py-2 text-left flex items-center justify-between hover:bg-gray-700 transition-colors"
                >
                  <span className="text-blue-400 text-sm font-medium">{file.name}</span>
                  <span className="text-gray-500 text-xs">{formatSize(file.size)}</span>
                </button>
                {expandedFile === file.name && (
                  <div className="px-3 pb-3">
                    <pre className="text-xs text-gray-400 bg-gray-900 rounded p-2 overflow-x-auto">
                      {file.preview}
                      {file.preview.split('\n').length >= 5 && '\n...'}
                    </pre>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* 中间代码编辑区 */}
        <div className="flex-1 flex flex-col">
          <div className="flex-1">
            <Editor initialCode={code} onChange={handleCodeChange} />
          </div>
        </div>

        {/* 右侧输出区 */}
        <div className="w-80 bg-gray-900 border-l border-gray-700 flex flex-col">
          <div className="px-3 py-2 bg-gray-800 border-b border-gray-700">
            <div className="flex items-center gap-2 text-gray-400 text-sm">
              <span className="text-lg">📝</span>
              <span className="font-medium">输出结果</span>
            </div>
          </div>
          <div className="flex-1 overflow-y-auto p-3">
            <pre className="text-sm text-gray-300 whitespace-pre-wrap font-mono leading-relaxed">
              {output || '运行代码后输出将显示在这里...'}
            </pre>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PythonEditor;
