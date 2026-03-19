import React from 'react';

function DataQualityCard({ data }) {
  if (!data) return null;

  return (
    <div className="bg-white p-6 rounded-xl shadow-md border-t-4 border-purple-500">
      <h2 className="text-xl font-bold text-gray-800 mb-4">Data Quality Engine</h2>
      
      <div className="mb-4">
        <span className="text-3xl font-bold text-purple-600">{data.overall_score}</span>
        <span className="text-gray-500 ml-1">/ 100 Overall Score</span>
      </div>

      <div className="mb-4 bg-gray-50 p-3 rounded">
        <h3 className="font-semibold text-gray-700 mb-2">Score Breakdown</h3>
        <ul className="text-sm text-gray-600 space-y-1">
          <li><strong>Completeness:</strong> {data.breakdown.completeness}/100</li>
          <li><strong>Accuracy:</strong> {data.breakdown.accuracy}/100</li>
          <li><strong>Timeliness:</strong> {data.breakdown.timeliness}/100</li>
          <li><strong>Plausibility:</strong> {data.breakdown.clinical_plausibility}/100</li>
        </ul>
      </div>

      <div>
        <h3 className="font-semibold text-gray-700 mb-2 flex items-center">
          Detected Issues ({data.issues.length})
        </h3>
        {data.issues.length === 0 ? (
          <p className="text-sm text-green-600">No data quality issues found!</p>
        ) : (
          <ul className="space-y-2">
            {data.issues.map((issue, index) => (
              <li key={index} className="text-sm bg-red-50 text-red-800 p-2 rounded border border-red-100">
                <strong>{issue.field}</strong> ({issue.severity}): {issue.issue}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

export default DataQualityCard;