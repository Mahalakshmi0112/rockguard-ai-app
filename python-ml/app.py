from flask import Flask, jsonify
from flask_cors import CORS
import numpy as np
import joblib

app = Flask(__name__)
CORS(app)  # Allow your React app to access this API

# Load the pre-trained model
model = joblib.load('rockfall_model.pkl')
print("Model loaded successfully.")

# Function to generate random sensor data for a single zone
def generate_live_sensor_data():
    return np.random.rand(1, 3) # Returns a 2D array for the model

# The API endpoint that your React app will call
@app.route('/api/predict', methods=['GET'])
def predict():
    zones = ['A-3', 'B-2', 'C-1', 'D-1']
    predictions = []

    for i, zone in enumerate(zones):
        # Generate new "live" sensor data
        live_data = generate_live_sensor_data()
        
        # Use the ML model to make a prediction (0 or 1)
        prediction_result = model.predict(live_data)[0]
        
        status = 'resolved' if prediction_result == 0 else 'active'
        
        predictions.append({
            'id': str(i + 1),
            'title': f"{'Critical' if status == 'active' else 'Risk Normalized'} - Zone {zone}",
            'description': f"Model prediction based on live sensor data. Status: {status.upper()}",
            'location': f"Sector {zone}, Level {np.random.randint(1, 4)}",
            'timestamp': 'Just now',
            'status': status,
        })
        
    return jsonify(predictions)

if __name__ == '__main__':
    # Run the server on port 5000
    app.run(debug=True, port=5000)