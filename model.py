import pandas as pd
import numpy as np
from sklearn.ensemble import RandomForestRegressor
from sklearn.model_selection import train_test_split
from sklearn.metrics import mean_absolute_error, r2_score
import pickle
import warnings
warnings.filterwarnings('ignore')

np.random.seed(42)
n = 500
data = {
    'business_type': np.random.randint(0, 4, n),
    'population': np.random.randint(5000, 60000, n),
    'competitors': np.random.randint(0, 12, n),
    'avg_comp_dist': np.round(np.random.uniform(0.1, 2.0, n), 1),
    'foot_traffic': np.random.randint(0, 3, n),
    'main_road_dist': np.random.randint(50, 1000, n),
    'schools': np.random.randint(0, 5, n),
    'rent_cost': np.random.randint(10000, 80000, n),
}
df = pd.DataFrame(data)

def calculate_score(row):
    score = 50
    score += row['population'] / 2000
    score -= row['competitors'] * 3
    score += row['avg_comp_dist'] * 5
    score += row['foot_traffic'] * 10
    score -= row['main_road_dist'] / 50
    score += row['schools'] * 3
    score -= row['rent_cost'] / 10000
    score += np.random.randint(-5, 5)
    return max(10, min(95, int(score)))

df['score'] = df.apply(calculate_score, axis=1)

# --- YEHI 1 LINE NAYI HAI ---
df.to_csv('dataset.csv', index=False)

print(f"Dataset ready: {len(df)} UNIQUE locations")
print(df.head())

X = df.drop('score', axis=1)
y = df['score']
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)
model = RandomForestRegressor(n_estimators=100, random_state=42)
model.fit(X_train, y_train)
pred = model.predict(X_test)
print(f"\nMAE: {mean_absolute_error(y_test, pred):.2f}")
print(f"R2 Score: {r2_score(y_test, pred):.2f}")
pickle.dump(model, open('model.pkl','wb'))
print("Model saved as model.pkl")