import React, { useState } from 'react';
import { fetchReconciliation, fetchDataQuality } from './api';
import DataQualityCard from './DataQualityCard';
import ReconciliationCard from './ReconciliationCard';

function App() {
  const [requestType, setRequestType] = useState('reconciliation');
  const [jsonInput, setJsonInput] = useState('');
  const [reconData, setReconData] = useState(null);
  const [dqData, setDqData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // --- Drag and Drop Logic ---
  const handleDragOver = (e) => {
    e.preventDefault(); // Prevents the browser from opening the file in a new tab
  };

  const handleDrop = (e) => {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    
    if (file && file.type === "application/json") {
      const reader = new FileReader();
      reader.onload = (event) => {
        setJsonInput(event.target.result);
        setError(null);
      };
      reader.readAsText(file);
    } else {
      setError("Please drop a valid .json file!");
    }
  };

  // --- API Execution Logic ---
  const handleRunEngine = async () => {
    setLoading(true);
    setError(null);
    setReconData(null); // Clear old results
    setDqData(null);    // Clear old results

    try {
      // 1. Validate that the user actually typed valid JSON
      if (!jsonInput.trim()) throw new Error("Please paste or drop some JSON data first.");
      const parsedData = JSON.parse(jsonInput);

      // 2. Route the data to the correct backend endpoint
      if (requestType === 'reconciliation') {
        const result = await fetchReconciliation(parsedData);
        setReconData(result);
      } else {
        const result = await fetchDataQuality(parsedData);
        setDqData(result);
      }
    } catch (err) {
      console.error(err);
      // Catch JSON formatting errors or API errors
      if (err instanceof SyntaxError) {
        setError("Invalid JSON format. Please check your syntax (missing quotes, commas, etc).");
      } else {
        setError(err.message || "Error connecting to backend!");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-5xl mx-auto">
        
        <header className="mb-8">
          <h1 className="text-3xl font-bold text-gray-800">Clinical Data Engine</h1>
          <p className="text-gray-600 mt-2">Paste your JSON payload or drag and drop a file to test the AI engine.</p>
        </header>

        {/* Input Section */}
        <div className="bg-white p-6 rounded-xl shadow-md mb-8">
          
          {/* Radio Buttons for Request Type */}
          <div className="flex gap-6 mb-4">
            <label className="flex items-center gap-2 cursor-pointer font-semibold text-gray-700">
              <input 
                type="radio" 
                value="reconciliation" 
                checked={requestType === 'reconciliation'} 
                onChange={() => setRequestType('reconciliation')}
                className="w-4 h-4 text-blue-600"
              />
              Medication Reconciliation
            </label>
            <label className="flex items-center gap-2 cursor-pointer font-semibold text-gray-700">
              <input 
                type="radio" 
                value="dataQuality" 
                checked={requestType === 'dataQuality'} 
                onChange={() => setRequestType('dataQuality')}
                className="w-4 h-4 text-purple-600"
              />
              Data Quality Audit
            </label>
          </div>

          {/* Drag & Drop Text Area */}
          <div 
            onDragOver={handleDragOver}
            onDrop={handleDrop}
            className="border-2 border-dashed border-gray-300 rounded-lg p-2 hover:border-blue-400 transition-colors focus-within:border-blue-500"
          >
            <textarea
              className="w-full h-64 p-2 outline-none resize-y font-mono text-sm text-gray-800"
              placeholder="Paste your JSON here, or drag and drop a .json file directly into this box..."
              value={jsonInput}
              onChange={(e) => setJsonInput(e.target.value)}
              spellCheck="false"
            />
          </div>

          {/* Error Message Display */}
          {error && (
            <div className="mt-4 p-3 bg-red-100 text-red-700 border-l-4 border-red-500 rounded text-sm font-semibold">
              {error}
            </div>
          )}

          {/* Run Button */}
          <button 
            onClick={handleRunEngine}
            disabled={loading}
            className="mt-4 w-full bg-blue-600 text-white px-6 py-3 rounded-lg font-bold shadow hover:bg-blue-700 disabled:opacity-50 transition-all"
          >
            {loading ? "Processing via AI..." : `Run ${requestType === 'reconciliation' ? 'Reconciliation' : 'Quality'} Engine`}
          </button>
        </div>

        {/* Results Section */}
        {reconData && (
          <div className="animate-fade-in-up">
            <ReconciliationCard data={reconData} />
          </div>
        )}
        
        {dqData && (
          <div className="animate-fade-in-up">
            <DataQualityCard data={dqData} />
          </div>
        )}
        
      </div>
    </div>
  );
}

export default App;