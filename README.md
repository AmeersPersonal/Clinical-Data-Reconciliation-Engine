Ameer Tayeh 
Onye Clinical Data Reconciliation Engine OA

Background:

Healthcare providers often have conflicting information about the same patient across different systems. 

The goal is to use AI in a cost-efficient and time cordially matter to determine which data is more up-to-date and realistic. Then it will give reccomadtion for what the client should do next.

To utilize the program, you must have:
Python
NPM
OpenAI key

Backend set up:
bash cd backend # Create and activate a virtual environment (optional but recommended) python -m venv venv source venv/bin/activate # On Windows use `venv\Scripts\activate` # Install dependencies: pip install -r requirements.txt
Create a .env filem then in the .env file, enter your OpenAI key, such as and the secret key as such:
OPEN_AI_KEY=your_openai_api_key_here
KEY: UNIQUE_PASSCODE_FOR_AUTHENTICATION

Then run the program as such
uvicorn main:app --reload --port 8000

For the Frontend: 
In your terminal:

Cd frontend
Npm install

Create your .env file and insert the following:
VITE_API_BASE_URL=http://localhost:8000/api
VITE_API_KEY=UNIQUE_PASSCODE_FOR_AUTHENTICATION

Then you can run it:
npm run dev
