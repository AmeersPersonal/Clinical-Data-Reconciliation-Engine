import React from 'react';

function ReconciliationCard({ data }) {
  // If data hasn't loaded yet, don't try to draw the card
  if (!data) return null;

  return (
    <div className="bg-white p-6 rounded-xl shadow-md border-t-4 border-blue-500">
      <h2 className="text-xl font-bold text-gray-800 mb-4">AI Reconciliation</h2>
      
      <div className="mb-3">
        <span className="font-semibold text-gray-700">Truth: </span> 
        <span className="text-blue-700 font-bold">{data.reconciled_medication}</span>
      </div>
      
      <div className="mb-3">
        <span className="font-semibold text-gray-700">Confidence: </span> 
        {/* Multiply by 100 to make 0.85 look like 85% */}
        <span className="text-green-600 font-bold">{data.confidence_score * 100}%</span>
      </div>
      
      <div className="mb-3">
        <span className="font-semibold text-gray-700">Reasoning: </span>
        <p className="text-sm text-gray-600 mt-1">{data.reasoning}</p>
      </div>
      
      <div className="mb-3">
        <span className="font-semibold text-gray-700">Recommended Actions: </span>
        <ul className="list-disc ml-5 mt-1 text-sm text-gray-600">
          {/* We must use .map() to loop through the array of strings */}
          {data.recommended_actions.map((action, index) => (
            <li key={index}>{action}</li>
          ))}
        </ul>
      </div>

      <div className="mt-4 p-3 bg-yellow-50 border-l-4 border-yellow-400 text-sm text-yellow-800">
        <strong>Safety Check:</strong> {data.clinical_safety_check}
      </div>
    </div>
  );
}

export default ReconciliationCard;