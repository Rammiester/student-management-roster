import React from 'react';
import { Download } from 'lucide-react';
import * as XLSX from 'xlsx';

const ExportButton = ({ data, filename = 'students_export' }) => {
  const handleExport = () => {
    const exportData = data.map(({ id, ...rest }) => rest);

    const worksheet = XLSX.utils.json_to_sheet(exportData);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Students");
    
    worksheet['!cols'] = Object.keys(exportData[0] || {}).map(key => ({
      wch: Math.max(key.length, ...exportData.map(obj => obj[key]?.toString().length || 0)) + 2
    }));

    XLSX.writeFile(workbook, `${filename}.xlsx`);
  };

  return (
    <button 
      onClick={handleExport} 
      className="btn btn-secondary"
      title="Download Excel"
      disabled={data.length === 0}
    >
      <Download size={18} />
      <span>Export to Excel</span>
    </button>
  );
};

export default ExportButton;
