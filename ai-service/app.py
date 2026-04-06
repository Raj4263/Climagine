from flask import Flask, request, jsonify
from flask_cors import CORS
import numpy as np
from sklearn.linear_model import LinearRegression

app = Flask(__name__)
CORS(app)  # Allows the React frontend to communicate with this API

def predict_sustainability(data, years_ahead):
    """
    Performs predictive ML to forecast future resource levels
    """
    X = np.array(range(len(data))).reshape(-1, 1)
    y = np.array(data)
    model = LinearRegression().fit(X, y)
    
    future_X = np.array(range(len(data), len(data) + years_ahead)).reshape(-1, 1)
    predictions = model.predict(future_X)
    
    # Clean data: no negative values, rounded for display
    return [max(0, round(val, 2)) for val in predictions.tolist()]

@app.route('/predict', methods=['POST'])
def predict():
    try:
        content = request.json
        historical_data = content.get('data', [100, 90, 80])
        years = int(content.get('years', 5))
        
        # AI Forecasting
        forecast = predict_sustainability(historical_data, years)
        
        # Generative Simulation Placeholder 
        # In full implementation, GANs/Diffusion create unique maps
        simulation_url = "https://placehold.co/600x400/27ae60/white?text=Sustainability+Map+2050"
        
        return jsonify({
            "forecast": forecast,
            "simulation_map": simulation_url,
            "status": "Success"
        })
    except Exception as e:
        return jsonify({"status": "Error", "message": str(e)}), 500

if __name__ == '__main__':
    app.run(port=5001, debug=True)