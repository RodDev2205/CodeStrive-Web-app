import { Eye } from 'lucide-react';
import './Table.css';

function Table({ headers, data, onViewAction }) {
  return (
    <table className="table">
      <thead>
        <tr>
          {headers.map((header, index) => (
            <th key={index}>{header}</th>
          ))}
          {onViewAction && <th>Actions</th>}
        </tr>
      </thead>
      <tbody>
        {data.map((row, rowIndex) => (
          <tr key={rowIndex} className={rowIndex % 2 === 0 ? 'even' : 'odd'}>
            {row.map((cell, cellIndex) => (
              <td key={cellIndex}>{cell}</td>
            ))}
            {onViewAction && (
              <td>
                <button
                  className="action-btn view-btn"
                  onClick={() => onViewAction(rowIndex)}
                >
                  <Eye size={16} />
                  View
                </button>
              </td>
            )}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default Table;