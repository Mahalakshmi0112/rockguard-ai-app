import numpy as np
from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestClassifier
import joblib

print("Generating synthetic data...")
# Generate 1000 samples of synthetic sensor data
# Features: [seismicActivity, moistureLevel, geologicalStress]
X = np.random.rand(1000, 3) 

# Create labels (0 = safe, 1 = danger) based on a simple rule
# A rockfall is more likely if seismic activity and moisture are high
y = (X[:, 0] > 0.6) & (X[:, 1] > 0.6)

print("Training the model...")
# Create and train a RandomForestClassifier model
model = RandomForestClassifier(n_estimators=100, random_state=42)
model.fit(X, y)

print("Model training complete. Accuracy:", model.score(X, y))

# Save the trained model to a file
joblib.dump(model, 'rockfall_model.pkl')
print("Model saved to rockfall_model.pkl")