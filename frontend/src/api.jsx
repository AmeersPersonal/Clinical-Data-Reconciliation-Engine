const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:8000/api";
const VITE_API_KEY = import.meta.env.VITE_API_KEY || "UNIQUE_PASSCODE_FOR_AUTHENTICATION"; // this should be set in the .env file and not hardcoded unfortuntly react is not loading it?


const fetchReconciliation = async (payload) => {
    const response = await fetch(`${API_BASE_URL}/reconcile/medication`, {
        method: "POST",
        headers: {
                "Content-Type": "application/json",
                "X-API-Key": VITE_API_KEY
            
            },
        body: JSON.stringify(payload)
    });

    if(!response.ok) {
        throw new Error(`API request failed with status ${response.status}`);
    }
    return response.json();


};

const fetchDataQuality = async (payload) => {
    const response = await fetch(`${API_BASE_URL}/validate/data-quality`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "X-API-Key": VITE_API_KEY
        },
        body: JSON.stringify(payload)
    });
    if(!response.ok) {
        throw new Error(`API request failed with status ${response.status}`);
    }
    return response.json();

};

export { fetchReconciliation, fetchDataQuality };
