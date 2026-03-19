import React from 'react';

export default function DataQualityCard({ data }) {
  if (!data) return null;

  // Helper function for the Red/Yellow/Green requirement
  const getScoreColor = (score) => {
    if (score >= 80) return "text-green-600 font-bold";
    if (score >= 60) return "text-yellow-600 font-bold";
    return "text-red-600 font-bold";
  };

  return (
    <div className="border p-4 rounded shadow-sm bg-white">
      <h2 className="text-xl font-semibold mb-4">Data Quality Assessment</h2>
      
      <div className="mb-4">
        <span className="text-gray-600">Overall Score: </span>
        <span className={`text-2xl ${getScoreColor(data.overall_score)}`}>
          {data.overall_score}/100
        </span>
      </div>

      <div className="grid grid-cols-2 gap-2 mb-4">
        <div>Completeness: <span className={getScoreColor(data.breakdown.completeness)}>{data.breakdown.completeness}</span></div>
        <div>Accuracy: <span className={getScoreColor(data.breakdown.accuracy)}>{data.breakdown.accuracy}</span></div>
      </div>

      <h3 className="font-semibold text-red-600">Issues Detected:</h3>
      <ul className="list-disc pl-5">
        {data.issues_detected.map((issue, idx) => (
          <li key={idx} className="text-sm">
            <strong>{issue.field}</strong>: {issue.issue} ({issue.severity})
          </li>
        ))}
      </ul>
    </div>
  );
}