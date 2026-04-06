const express = require('express');
const mongoose = require('mongoose');
const axios = require('axios');
const cors = require('cors');

const app = express();
app.use(express.json());
app.use(cors());

// MongoDB connection 
mongoose.connect('mongodb://localhost:27017/sustainasim');

const ScenarioSchema = new mongoose.Schema({
    region: String,
    metric: String, // Energy, Waste, Carbon [cite: 62]
    predictionData: Array,
    simulationImage: String,
    createdAt: { type: Date, default: Date.now }
});

const Scenario = mongoose.model('Scenario', ScenarioSchema);

// API to run simulation [cite: 61]
app.post('/api/simulate', async (req, res) => {
    try {
        const { region, metric, historicalData, years } = req.body;

        // Call AI Microservice [cite: 60]
        const aiResponse = await axios.post('http://localhost:5001/predict', {
            data: historicalData,
            years: years
        });

        const newScenario = new Scenario({
            region,
            metric,
            predictionData: aiResponse.data.forecast,
            simulationImage: aiResponse.data.simulation_map
        });

        await newScenario.save();
        res.status(200).json(newScenario);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.listen(5000, () => console.log('Backend running on port 5000'));