import React, { useState } from 'react';
import axios from 'axios';
import { Line } from 'react-chartjs-2';
import './Dashboard.css'; 

import { 
    Chart as ChartJS, 
    CategoryScale, 
    LinearScale, 
    PointElement, 
    LineElement, 
    Title, 
    Tooltip, 
    Legend,
    Filler // 1. Import Filler
} from 'chart.js';

// 2. Register Filler
ChartJS.register(
    CategoryScale, 
    LinearScale, 
    PointElement, 
    LineElement, 
    Title, 
    Tooltip, 
    Legend,
    Filler 
);


ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend);

function Dashboard() {
    const [region, setRegion] = useState('New York');
    const [metric, setMetric] = useState('Carbon Emissions');
    const [results, setResults] = useState(null);
    const [loading, setLoading] = useState(false);

    const runSimulation = async () => {
        setLoading(true);
        const mockHistory = [100, 95, 92, 88, 85]; // 
        try {
            const response = await axios.post('http://localhost:5000/api/simulate', {
                region,
                metric,
                historicalData: mockHistory,
                years: 15
            });
            setResults(response.data);
        } catch (error) {
            console.error("Simulation failed:", error);
        } finally {
            setLoading(false);
        }
    };

    const chartData = {
        labels: ['2025', '2030', '2035', '2040', '2045'],
        datasets: [{
            label: `${metric} Projection for ${region}`,
            data: results ? results.predictionData : [],
            borderColor: '#2ecc71',
            backgroundColor: 'rgba(46, 204, 113, 0.2)',
            tension: 0.3,
            fill: true
        }]
    };

    return (
        <div className="dashboard-container">
            <header className="dashboard-header">
                <h1>Climagine Dashboard</h1>
                <p>AI-Powered Sustainable Future Simulator</p>
            </header>

            <div className="controls-card">
                <div className="input-group">
                    <label>Select Region:</label>
                    <input 
                        type="text" 
                        value={region} 
                        onChange={(e) => setRegion(e.target.value)} 
                        placeholder="e.g. New York"
                    />
                </div>

                <div className="input-group">
                    <label>Sustainability Metric:</label>
                    <select onChange={(e) => setMetric(e.target.value)}>
                        <option value="Carbon Emissions">Carbon Emissions</option>
                        <option value="Renewable Energy Share">Renewable Energy Share</option>
                        <option value="Waste Generation">Waste Generation</option>
                    </select>
                </div>

                <button className="simulate-btn" onClick={runSimulation} disabled={loading}>
                    {loading ? 'Processing...' : 'Run "What-if" Simulation'}
                </button>
            </div>

            {results && (
                <div className="results-grid">
                    <div className="chart-section">
                        <h3>{metric} Trend (2025–2050)</h3>
                        <Line data={chartData} />
                    </div>
                    
                    <div className="simulation-section">
                        <h3>AI-Generated Simulation Map</h3>
                        <div className="map-container">
                            <p>Future Sustainability Projection</p>
                        </div>
                        <p className="caption">Synthesized via GAN/Diffusion Models </p>
                    </div>
                </div>
            )}
        </div>
    );
}

export default Dashboard;