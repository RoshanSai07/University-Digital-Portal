import React, { useState, useMemo } from 'react';
import { Button } from '../ui';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

const DataTable = ({ 
  columns, 
  data, 
  actions, 
  pagination = true, 
  pageSize = 10,
  className 
}) => {
  const [currentPage, setCurrentPage] = useState(1);
  const [sortConfig, setSortConfig] = useState(null);

  const sortedData = useMemo(() => {
    let sortableItems = [...data];
    if (sortConfig !== null) {
      sortableItems.sort((a, b) => {
        if (a[sortConfig.key] < b[sortConfig.key]) {
          return sortConfig.direction === 'ascending' ? -1 : 1;
        }
        if (a[sortConfig.key] > b[sortConfig.key]) {
          return sortConfig.direction === 'ascending' ? 1 : -1;
        }
        return 0;
      });
    }
    return sortableItems;
  }, [data, sortConfig]);

  const requestSort = (key) => {
    let direction = 'ascending';
    if (sortConfig && sortConfig.key === key && sortConfig.direction === 'ascending') {
      direction = 'descending';
    }
    setSortConfig({ key, direction });
  };

  const paginatedData = useMemo(() => {
    if (!pagination) return sortedData;
    const start = (currentPage - 1) * pageSize;
    return sortedData.slice(start, start + pageSize);
  }, [sortedData, currentPage, pageSize, pagination]);

  const totalPages = Math.ceil(data.length / pageSize);

  return (
    <div className={twMerge("w-full overflow-hidden bg-white border border-slate-200 rounded-sm shadow-sm", className)}>
      <div className="overflow-x-auto">
        <table className="w-full text-sm text-left font-sans">
          <thead className="text-xs uppercase bg-slate-50 text-slate-500 font-bold border-b border-slate-200">
            <tr>
              {columns.map((col) => (
                <th 
                  key={col.key} 
                  className="px-6 py-4 cursor-pointer hover:bg-slate-100 transition-colors"
                  onClick={() => requestSort(col.key)}
                >
                  <div className="flex items-center gap-2">
                    {col.label}
                    {sortConfig?.key === col.key && (
                      <span className="material-symbols-outlined text-[14px]">
                        {sortConfig.direction === 'ascending' ? 'expand_less' : 'expand_more'}
                      </span>
                    )}
                  </div>
                </th>
              ))}
              {actions && <th className="px-6 py-4 text-center">Actions</th>}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {paginatedData.map((row, idx) => (
              <tr key={idx} className="hover:bg-slate-50/50 transition-colors group">
                {columns.map((col) => (
                  <td key={col.key} className={clsx("px-6 py-4 text-slate-700", col.className)}>
                    {col.render ? col.render(row[col.key], row) : row[col.key]}
                  </td>
                ))}
                {actions && (
                  <td className="px-6 py-4 text-center">
                    <div className="flex items-center justify-center gap-2">
                       {actions(row)}
                    </div>
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {pagination && totalPages > 1 && (
        <div className="flex items-center justify-between px-6 py-4 bg-slate-50 border-t border-slate-200">
          <span className="text-[11px] font-bold text-slate-500 uppercase tracking-widest">
            Showing {(currentPage - 1) * pageSize + 1} to {Math.min(currentPage * pageSize, data.length)} of {data.length}
          </span>
          <div className="flex items-center gap-2">
            <Button 
              variant="ghost" 
              size="sm" 
              onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
              disabled={currentPage === 1}
              icon="chevron_left"
            />
            {Array.from({ length: totalPages }, (_, i) => (
              <button
                key={i + 1}
                onClick={() => setCurrentPage(i + 1)}
                className={clsx(
                  "w-8 h-8 text-xs font-bold rounded-sm transition-all",
                  currentPage === i + 1 
                    ? "bg-brand-maroon text-white" 
                    : "text-slate-500 hover:bg-slate-200"
                )}
              >
                {i + 1}
              </button>
            ))}
            <Button 
               variant="ghost" 
               size="sm" 
               onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
               disabled={currentPage === totalPages}
               icon="chevron_right"
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default DataTable;
