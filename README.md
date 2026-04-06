Climagine: Synthesized Future Climate Scenario

Climagine is an AI-powered platform that uses Generative AI to simulate synthetic future climate scenarios for any city or village.It provides visual maps, data, and help communities, urban planners, and disaster management authorities plan for unseen climate disasters.


🚀 Tech Stack
This project is built using a MERN + AI architecture:
Frontend: React (Vite)
Backend: Node.js, Express.js
Database: MongoDB (Managed via Backend)
AI Service: Python-based Generative AI service (Flask/FastAPI)


🛠️ Installation & Setup

1. Prerequisites
Node.js (v18 or higher)
Python (3.10 or higher)
Git

2. Clone the Repository
git clone <repository-url>
cd CLIMAGINE


3.Backend Setup (Node.js)Bashcd backend
npm install
npm install express mongoose cors dotenv
Create a .env file and add your MongoDB URI & Port
npm start


4. Frontend Setup (React/Vite)Bashcd ../frontend
npm install
npm install axios chart.js react-chartjs-2
npm run dev


5. AI Service Setup (Python)Bashcd ../ai-service
Create a virtual environment
python -m venv venv
source venv/bin/activate  # Mac/Linux
.\venv\Scripts\activate # Windows
pip install -r requirements.txt
python app.py


📁 Project Structure
ai-service/: Python-based AI logic and app.py for climate simulations.
backend/: Node.js server handling API requests, user data, and integration.
frontend/: Vite-powered React application for the user interface.



🌍 Key Features
1. Generative AI Simulations: Visualizes future climate risks for urban and rural areas.
2. Disaster Preparedness: Specifically targets the 68% of Indian land vulnerable to drought and  12% prone to floods.

3.Free Access: Designed as a free-to-use tool to bridge the gap in access to advanced modeling in low-income countries.


Pro-Tip for your VS Code Terminal:
Since We have three different environments (Frontend, Backend, and AI), I recommend opening three terminal tabs in VS Code:
1. Tab 1: `cd backend && npm start`
2. Tab 2: `cd frontend && npm run dev`
3. Tab 3: `cd ai-service && python app.py`

