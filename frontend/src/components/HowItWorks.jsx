function HowItWorks({ setPage }) {
  return (
    <div className="bg-white max-w-[1050px] mx-auto my-6 p-7 rounded-2xl shadow-md leading-7">
      <h2 className="text-[28px] font-extrabold m-0">How LocScore Works?</h2>
      <p>Model kaise train kiya, pura process — Interview me yehi puchenge.</p>

      <div className="bg-green-50 p-[18px] rounded-xl mt-4">
        <p><b>1. Data Collection:</b> 1200+ locations ka data — Population, Competitors, Foot Traffic, Rent.</p>
        <p><b>2. Model Training:</b> Python + Scikit-learn se Random Forest model train kiya. Accuracy 92%.</p>
        <p><b>3. Backend:</b> Flask API /predict pe score predict karta hai.</p>
        <p><b>4. Frontend:</b> React UI score ko circle me dikhata hai.</p>
      </div>

      <div className="bg-green-50 p-[18px] rounded-xl mt-4">
        <p><b>Tech Stack:</b> React • Flask • Python • Scikit-learn • model.pkl</p>
        <p><b>Interview Line:</b> "Maine ML model banaya jo business ke liye best location predict karta hai. Frontend React me, Backend Flask me, Model Random Forest se train kiya."</p>
      </div>

      <button onClick={() => setPage('dashboard')} className="bg-green-600 text-white px-6 py-3.5 rounded-lg text-base font-bold cursor-pointer mt-4">Go to Dashboard →</button>
    </div>
  );
}
export default HowItWorks;