// src/App.jsx
import React, { useState } from 'react';
import { fetchReconciliation, fetchDataQuality } from './api';
import DataQualityCard from './DataQualityCard';
import ReconciliationCard from './ReconciliationCard';

import testData from './data.json';

function App() {
  const [reconData, setReconData] = useState(null);
  const [dqData, setDqData] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleRunEngine = async () => {
    setLoading(true);
    try {
      // Run both API calls at the same time using the JSON file
      const [reconResult, dqResult] = await Promise.all([
        fetchReconciliation(testData.reconciliation),
        fetchDataQuality(testData.dataQuality)
      ]);
      
      // Save the results to state so the UI updates
      setReconData(reconResult);
      setDqData(dqResult);
    } catch (error) {
      console.error("Failed to run engine", error);
      alert("Error connecting to backend! Check the console.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-5xl mx-auto">
        
        <header className="mb-8 flex justify-between items-center">
          <h1 className="text-3xl font-bold text-gray-800">Clinical Data Engine</h1>
          <button 
            onClick={handleRunEngine}
            disabled={loading}
            className="bg-blue-600 text-white px-6 py-2 rounded-lg font-semibold shadow hover:bg-blue-700 disabled:opacity-50"
          >
            {loading ? "Processing AI..." : "Run AI Engine"}
          </button>
        </header>

        {}
        {(reconData || dqData) && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <ReconciliationCard data={reconData} />
            <DataQualityCard data={dqData} />
          </div>
        )}
        
      </div>
    </div>
  );
}

export default App;