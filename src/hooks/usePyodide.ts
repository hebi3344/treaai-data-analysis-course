import { useState, useEffect, useRef, useCallback } from 'react';
import { loadPyodide, type PyodideInterface } from 'pyodide';

interface PyodideState {
  isLoading: boolean;
  error: string | null;
  pyodide: PyodideInterface | null;
  packageStatus: string;
  availableFiles: Array<{ name: string; size: number; preview: string }>;
}

let globalPyodide: PyodideInterface | null = null;
let globalInitPromise: Promise<PyodideInterface> | null = null;
let globalFilesLoaded = false;

const PRESET_FILES = [
  { name: 'sales.csv', url: '/data/sales.csv' },
  { name: 'employees.csv', url: '/data/employees.csv' },
  { name: 'online_sales.csv', url: '/data/online_sales.csv' },
];

async function ensurePyodide(
  onStatus: (s: string) => void
): Promise<PyodideInterface> {
  if (globalPyodide) return globalPyodide;
  if (globalInitPromise) return globalInitPromise;

  globalInitPromise = (async () => {
    onStatus('initializing');
    try {
      const py = await loadPyodide({
        indexURL: '/pyodide/',
      });

      onStatus('loading_packages');
      await py.loadPackage(['pandas', 'numpy']);

      globalPyodide = py;
      onStatus('ready');
      return py;
    } catch (cdnError) {
      console.warn('Local pyodide failed, trying CDN:', cdnError);
      try {
        const py = await loadPyodide({
          indexURL: 'https://cdn.jsdelivr.net/pyodide/v0.26.1/full/',
        });

        onStatus('loading_packages');
        await py.loadPackage(['micropip']);
        const micropip = py.pyimport('micropip');
        await micropip.install(['pandas', 'numpy']);

        globalPyodide = py;
        onStatus('ready');
        return py;
      } catch (error) {
        console.error('Failed to load pyodide:', error);
        throw error;
      }
    }
  })();

  return globalInitPromise;
}

async function ensureFiles(
  py: PyodideInterface
): Promise<Array<{ name: string; size: number; preview: string }>> {
  if (globalFilesLoaded) {
    const result: Array<{ name: string; size: number; preview: string }> = [];
    for (const f of PRESET_FILES) {
      try {
        // @ts-ignore
        const data = py.FS.readFile(f.name, { encoding: 'utf8' });
        const preview = data.split('\n').slice(0, 5).join('\n');
        result.push({
          name: f.name,
          size: data.length,
          preview,
        });
      } catch (e) {
        console.warn('Failed to read file', f.name, e);
      }
    }
    return result;
  }

  const result: Array<{ name: string; size: number; preview: string }> = [];
  for (const f of PRESET_FILES) {
    try {
      const resp = await fetch(f.url);
      const text = await resp.text();
      const encoder = new TextEncoder();
      const data = encoder.encode(text);
      // @ts-ignore
      py.FS.writeFile(f.name, data);

      const preview = text.split('\n').slice(0, 5).join('\n');
      result.push({
        name: f.name,
        size: data.length,
        preview,
      });
    } catch (e) {
      console.warn('Failed to load file', f.name, e);
    }
  }
  globalFilesLoaded = true;
  return result;
}

export function usePyodide() {
  const [state, setState] = useState<PyodideState>({
    isLoading: true,
    error: null,
    pyodide: null,
    packageStatus: 'initializing',
    availableFiles: [],
  });

  const isInitialized = useRef(false);

  useEffect(() => {
    if (isInitialized.current) return;
    isInitialized.current = true;

    let cancelled = false;

    (async () => {
      try {
        const py = await ensurePyodide((status) => {
          setState((s) => ({ ...s, packageStatus: status }));
        });
        if (cancelled) return;

        const files = await ensureFiles(py);
        if (cancelled) return;

        setState({
          isLoading: false,
          error: null,
          pyodide: py,
          packageStatus: 'ready',
          availableFiles: files,
        });
      } catch (error: any) {
        console.error('Pyodide init failed:', error);
        setState({
          isLoading: false,
          error: error && error.message ? error.message : String(error),
          pyodide: null,
          packageStatus: 'error',
          availableFiles: [],
        });
      }
    })();

    return () => {
      cancelled = true;
    };
  }, []);

  const runPython = useCallback(
    async (code: string): Promise<{ result: string; error: string | null }> => {
      if (!state.pyodide) {
        return { result: '', error: 'Pyodide is not initialized yet' };
      }
      const py = state.pyodide;

      try {
        const wrapped = `
import sys, io, traceback
_buf_out = io.StringIO()
_buf_err = io.StringIO()
_old_out = sys.stdout
_old_err = sys.stderr
sys.stdout = _buf_out
sys.stderr = _buf_err
try:
    exec(${JSON.stringify(code)}, globals(), locals())
except Exception:
    _buf_err.write(traceback.format_exc())
sys.stdout = _old_out
sys.stderr = _old_err
(_buf_out.getvalue(), _buf_err.getvalue())
`;

        const result = await py.runPythonAsync(wrapped);
        const stdout = result && result.length >= 1 ? String(result[0] || '') : '';
        const stderr = result && result.length >= 2 ? String(result[1] || '') : '';

        const combined = [stdout, stderr].filter(Boolean).join('\n').trim();

        return {
          result: combined || '(无输出)',
          error: stderr ? stderr.trim() : null,
        };
      } catch (err: any) {
        const msg = err && err.message ? err.message : String(err);
        return {
          result: msg,
          error: msg,
        };
      }
    },
    [state.pyodide]
  );

  return {
    ...state,
    runPython,
  };
}
