import React, { useState, useCallback, useEffect } from 'react';

interface ExcelExerciseProps {
  initialData?: string[][];
  task?: string;
  onDataChange?: (data: string[][]) => void;
}

const ExcelExercise: React.FC<ExcelExerciseProps> = ({
  initialData = [
    ['产品', '一月', '二月', '三月', '总计'],
    ['A产品', '1200', '1500', '1800', ''],
    ['B产品', '800', '900', '1100', ''],
    ['C产品', '1500', '1600', '1700', ''],
  ],
  task = '请在"总计"列计算每个产品的季度总销售额',
  onDataChange,
}) => {
  const [data, setData] = useState<string[][]>(initialData);
  const [selectedCell, setSelectedCell] = useState<{ row: number; col: number } | null>(null);
  const [editValue, setEditValue] = useState('');

  // 当 initialData 变化时更新 data
  useEffect(() => {
    setData(initialData);
  }, [initialData]);

  const handleCellClick = useCallback((row: number, col: number) => {
    setSelectedCell({ row, col });
    setEditValue(data[row][col]);
  }, [data]);

  const handleCellChange = useCallback((value: string) => {
    if (!selectedCell) return;
    const newData = data.map(row => [...row]);
    newData[selectedCell.row][selectedCell.col] = value;
    setData(newData);
    onDataChange?.(newData);
  }, [selectedCell, data, onDataChange]);

  const handleKeyDown = useCallback((e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && selectedCell) {
      handleCellChange(editValue);
      // 移动到下一行
      if (selectedCell.row < data.length - 1) {
        setSelectedCell({ row: selectedCell.row + 1, col: selectedCell.col });
        setEditValue(data[selectedCell.row + 1][selectedCell.col]);
      }
    }
  }, [selectedCell, editValue, handleCellChange, data]);

  const handleInputChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    setEditValue(e.target.value);
  }, []);

  const handleInputBlur = useCallback(() => {
    if (selectedCell) {
      handleCellChange(editValue);
    }
  }, [selectedCell, editValue, handleCellChange]);

  const getColumnLabel = (col: number) => {
    return String.fromCharCode(65 + col); // A, B, C, D...
  };

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        backgroundColor: '#ffffff',
        border: '1px solid #e2e8f0',
        borderRadius: '10px',
        overflow: 'hidden',
        minHeight: '520px',
      }}
    >
      {/* 工具栏 */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '10px 14px',
          backgroundColor: '#f8fafc',
          borderBottom: '1px solid #e2e8f0',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <span style={{ fontSize: '13px', fontWeight: 600, color: '#0f172a' }}>
            Excel 练习窗口
          </span>
          <span
            style={{
              fontSize: '12px',
              color: '#16a34a',
              backgroundColor: '#f0fdf4',
              padding: '3px 8px',
              borderRadius: '6px',
              fontWeight: 500,
            }}
          >
            就绪
          </span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span style={{ fontSize: '12px', color: '#64748b' }}>
            支持基本的数据录入和计算
          </span>
        </div>
      </div>

      {/* 任务说明 */}
      <div
        style={{
          padding: '12px 14px',
          backgroundColor: '#eff6ff',
          borderBottom: '1px solid #bfdbfe',
          fontSize: '13px',
          color: '#1e40af',
        }}
      >
        <strong>任务：</strong>{task}
      </div>

      {/* Excel表格主体 */}
      <div style={{ flex: 1, overflow: 'auto', padding: '0' }}>
        <table
          style={{
            width: '100%',
            borderCollapse: 'collapse',
            fontSize: '13px',
            fontFamily: 'SF Mono, Monaco, Menlo, Consolas, Courier New, monospace',
          }}
        >
          {/* 表头 */}
          <thead>
            <tr style={{ backgroundColor: '#f1f5f9' }}>
              <th
                style={{
                  width: '50px',
                  padding: '10px 8px',
                  border: '1px solid #e2e8f0',
                  textAlign: 'center',
                  fontWeight: 600,
                  color: '#475569',
                  position: 'sticky',
                  top: 0,
                  backgroundColor: '#f1f5f9',
                  zIndex: 2,
                }}
              >
                #
              </th>
              {data[0]?.map((_cell, colIndex) => (
                <th
                  key={colIndex}
                  style={{
                    padding: '10px 8px',
                    border: '1px solid #e2e8f0',
                    textAlign: 'center',
                    fontWeight: 600,
                    color: '#475569',
                    minWidth: '100px',
                    position: 'sticky',
                    top: 0,
                    backgroundColor: '#f1f5f9',
                    zIndex: 2,
                  }}
                >
                  {getColumnLabel(colIndex)}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {data.map((row, rowIndex) => (
              <tr key={rowIndex}>
                {/* 行号 */}
                <td
                  style={{
                    padding: '10px 8px',
                    border: '1px solid #e2e8f0',
                    textAlign: 'center',
                    fontWeight: 600,
                    color: '#64748b',
                    backgroundColor: '#f8fafc',
                    position: 'sticky',
                    left: 0,
                  }}
                >
                  {rowIndex + 1}
                </td>
                {row.map((_cell, colIndex) => {
                  const isSelected = selectedCell?.row === rowIndex && selectedCell?.col === colIndex;
                  const isHeader = rowIndex === 0;
                  return (
                    <td
                      key={colIndex}
                      onClick={() => handleCellClick(rowIndex, colIndex)}
                      style={{
                        padding: isSelected ? '0' : '10px 8px',
                        border: '1px solid #e2e8f0',
                        textAlign: 'center',
                        backgroundColor: isHeader
                          ? '#e0f2fe'
                          : isSelected
                          ? '#eff6ff'
                          : rowIndex % 2 === 0
                          ? '#ffffff'
                          : '#fafafa',
                        cursor: 'cell',
                        position: 'relative',
                      }}
                    >
                      {isSelected ? (
                        <input
                          type="text"
                          value={editValue}
                          onChange={handleInputChange}
                          onKeyDown={handleKeyDown}
                          onBlur={handleInputBlur}
                          autoFocus
                          style={{
                            width: '100%',
                            height: '100%',
                            padding: '10px 8px',
                            border: '2px solid #2563eb',
                            outline: 'none',
                            textAlign: 'center',
                            fontSize: '13px',
                            fontFamily: 'inherit',
                            backgroundColor: '#ffffff',
                          }}
                        />
                      ) : (
                        <span
                          style={{
                            color: isHeader ? '#1e40af' : '#334155',
                            fontWeight: isHeader ? 600 : 400,
                          }}
                        >
                          {_cell}
                        </span>
                      )}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* 底部状态栏 */}
      <div
        style={{
          padding: '8px 14px',
          backgroundColor: '#f8fafc',
          borderTop: '1px solid #e2e8f0',
          fontSize: '12px',
          color: '#64748b',
          display: 'flex',
          justifyContent: 'space-between',
        }}
      >
        <span>
          当前选中：{selectedCell ? `${getColumnLabel(selectedCell.col)}${selectedCell.row + 1}` : '无'}
        </span>
        <span>
          {data.length} 行 x {data[0]?.length || 0} 列
        </span>
      </div>
    </div>
  );
};

export default ExcelExercise;
