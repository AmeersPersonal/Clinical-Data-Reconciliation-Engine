import React, { useState } from 'react';

export default function ReconciliationCard({ data }) {
  const [status, setStatus] = useState("pending"); // pending, approved, rejected

  if (!data) return null;

  // Convert decimal to percentage for UI (e.g., 0.88 -> 88%)
  const confidencePercent = Math.round(data.confidence_score * 100);

  return (
    <div className="border p-4 rounded shadow-sm bg-white">
      <h2 className="text-xl font-semibold mb-4">AI Medication Reconciliation</h2>
      
      <div className="bg-blue-50 p-4 rounded mb-4">
        <h3 className="text-sm text-gray-500 uppercase">Recommended Truth</h3>
        <p className="text-lg font-bold text-blue-900">{data.reconciled_medication}</p>
      </div>

      <div className="mb-4">
        <div className="flex justify-between mb-1">
          <span className="text-sm font-medium">AI Confidence</span>
          <span className="text-sm font-medium">{confidencePercent}%</span>
        </div>
        {/* Simple progress bar to visualize confidence */}
        <div className="w-full bg-gray-200 rounded-full h-2.5">
          <div className="bg-blue-600 h-2.5 rounded-full" style={{ width: `${confidencePercent}%` }}></div>
        </div>
      </div>

      <div className="mb-4">
        <h3 className="font-semibold">Clinical Reasoning:</h3>
        <p className="text-sm text-gray-700 italic border-l-4 border-gray-300 pl-2 mt-1">
          "{data.reasoning}"
        </p>
      </div>

      {status === "pending" ? (
        <div className="flex gap-4 mt-6">
          <button 
            onClick={() => setStatus("approved")}
            className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 w-full"
          >
            Approve & Update EHR
          </button>
          <button 
            onClick={() => setStatus("rejected")}
            className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700 w-full"
          >
            Reject Suggestion
          </button>
        </div>
      ) : (
        <div className={`mt-6 p-2 text-center rounded text-white font-bold ${status === 'approved' ? 'bg-green-500' : 'bg-red-500'}`}>
          Suggestion {status.toUpperCase()}
        </div>
      )}
    </div>
  );
}