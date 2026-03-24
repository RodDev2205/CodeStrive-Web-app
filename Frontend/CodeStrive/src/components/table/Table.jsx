import { Eye } from 'lucide-react';
import './Table.css';

function Table({ headers, data, onViewAction }) {

  return (
    <>
      {/* Desktop Table */}
      <table className="table desktop-table">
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

      {/* Mobile Cards */}
      <div className="mobile-cards">
        {data.map((row, rowIndex) => (
          <div key={rowIndex} className="mobile-card">
            {headers.map((header, headerIndex) => (
              <div key={headerIndex} className="card-row">
                <span className="card-label">{header}:</span>
                <span className="card-value">{row[headerIndex]}</span>
              </div>
            ))}
            {onViewAction && (
              <div className="card-actions">
                <button
                  className="action-btn view-btn"
                  onClick={() => onViewAction(rowIndex)}
                >
                  <Eye size={16} />
                  View Details
                </button>
              </div>
            )}
          </div>
        ))}
      </div>
    </>
  );
}

export default Table;