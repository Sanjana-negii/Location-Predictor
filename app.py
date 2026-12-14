from flask import Flask, request, jsonify
from flask_cors import CORS
import pickle

app = Flask(__name__)
CORS(app)

model = pickle.load(open('model.pkl', 'rb'))

@app.route('/predict', methods=['POST'])
def predict():
    data = request.json
    features = [
        int(data['business_type']),
        int(data['population']),
        int(data['competitors']),
        float(data['avg_comp_dist']),
        int(data['foot_traffic']),
        int(data['main_road_dist']),
        int(data['schools']),
        int(data['rent_cost']),
    ]
    score = model.predict([features])[0]

    if score >= 75:
        verdict = 'Excellent Location'
    elif score >= 55:
        verdict = 'Good Location'
    else:
        verdict = 'Risky Location'

    return jsonify({'score': round(float(score), 1), 'verdict': verdict})

if __name__ == '__main__':
    app.run(debug=True, port=5000)