import React from 'react';

export interface SheetCellSelection {
  row: number;
  col: number;
}

interface SheetGridProps {
  columns: string[];
  rows: (string | number)[][];
  rowStart?: number;
  selected?: SheetCellSelection;
  onSelect?: (selection: SheetCellSelection) => void;
  highlight?: { row: number; col: number; tone?: 'green' | 'amber' | 'coral' }[];
  hiddenColumns?: number[];
  hiddenRows?: number[];
  caption?: string;
  compact?: boolean;
  editableCell?: SheetCellSelection;
  renderCell?: (value: string | number, row: number, col: number) => React.ReactNode;
}

export const SheetGrid: React.FC<SheetGridProps> = ({
  columns,
  rows,
  rowStart = 1,
  selected,
  onSelect,
  highlight = [],
  hiddenColumns = [],
  hiddenRows = [],
  caption,
  compact = false,
  editableCell,
  renderCell,
}) => {
  const highlightFor = (row: number, col: number) =>
    highlight.find((item) => item.row === row && item.col === col)?.tone ?? null;

  return (
    <div className={`sheet-wrap ${compact ? 'sheet-compact' : ''}`}>
      <table className="sheet" role="grid" aria-label={caption ?? 'Planilha de demonstração'}>
        {caption && <caption className="sr-only">{caption}</caption>}
        <thead>
          <tr>
            <th className="sheet-corner" aria-hidden />
            {columns.map((column, colIndex) =>
              hiddenColumns.includes(colIndex) ? null : (
                <th key={column} scope="col" className="sheet-col-head">
                  {column}
                </th>
              ),
            )}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, rowIndex) =>
            hiddenRows.includes(rowIndex) ? null : (
              <tr key={rowIndex}>
                <th scope="row" className="sheet-row-head">
                  {rowStart + rowIndex}
                </th>
                {row.map((value, colIndex) => {
                  if (hiddenColumns.includes(colIndex)) return null;
                  const isSelected =
                    selected?.row === rowIndex && selected?.col === colIndex;
                  const isEditable =
                    editableCell?.row === rowIndex && editableCell?.col === colIndex;
                  const tone = highlightFor(rowIndex, colIndex);
                  return (
                    <td
                      key={colIndex}
                      className={[
                        'sheet-cell',
                        typeof value === 'number' ? 'sheet-cell-num' : '',
                        isSelected ? 'is-selected' : '',
                        isEditable ? 'is-editable' : '',
                        tone ? `is-${tone}` : '',
                      ]
                        .filter(Boolean)
                        .join(' ')}
                      onClick={onSelect ? () => onSelect({ row: rowIndex, col: colIndex }) : undefined}
                      aria-selected={isSelected}
                    >
                      {renderCell ? renderCell(value, rowIndex, colIndex) : value}
                    </td>
                  );
                })}
              </tr>
            ),
          )}
        </tbody>
      </table>
    </div>
  );
};