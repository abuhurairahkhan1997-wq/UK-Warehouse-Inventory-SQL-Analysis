const fs = require('fs');

// Reads the 148 numbered tasks (such as "-- 5.12 ...") from the SQL script,
// so the report's appendix always matches the SQL.
const REPORT_SECTION = {
  1: "6. Database Preparation", 2: "7. Data Quality Assessment", 3: "8. Overall KPI Summary",
  4: "9. Warehouse Performance", 5: "9. Warehouse Performance", 6: "10. Product and Category Performance",
  7: "11. Supplier Performance", 8: "12. Operational Performance", 9: "12. Operational Performance",
  10: "12. Operational Performance", 11: "13. Financial Analysis", 12: "14. Time-Series Analysis",
  13: "15. Advanced SQL Findings",
};

const lines = fs.readFileSync('./sql/warehouse_inventory_analysis.sql', 'utf8').split(/\r?\n/);
const tasks = [];
lines.forEach((line, i) => {
  const match = line.match(/^-- (\d+)\.(\d+) (.*)$/);
  if (!match) return;
  let text = match[3];
  for (let j = i + 1; lines[j].startsWith('-- '); j++) text += ' ' + lines[j].slice(3).trim();
  tasks.push([`${match[1]}.${match[2]}`, text, REPORT_SECTION[Number(match[1])]]);
});

module.exports = tasks;
