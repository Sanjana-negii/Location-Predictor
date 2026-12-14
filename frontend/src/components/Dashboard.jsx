import { useState } from 'react';
import LocationForm from './LocationForm';
import ScoreResult from './ScoreResult';

function Dashboard({ onAddHistory }) {
  const [form, setForm] = useState({ business_type: 'Cafe', population: '45,200', competitors: '6', foot_traffic: 'High (1200/day)', rent_cost: '$2,800 / month' });
  const [score, setScore] = useState(78);
  const [verdict, setVerdict] = useState('Good Location');

  function handleChange(e) { setForm({ ...form, [e.target.name]: e.target.value }); }

  async function calculateScore() {
    let dataToSend = {
      business_type: form.business_type === 'Cafe' ? 0 : form.business_type === 'Restaurant' ? 1 : form.business_type === 'Salon' ? 2 : 3,
      population: Number(form.population.replace(/[^0-9]/g, '')),
      competitors: Number(form.competitors),
      avg_comp_dist: 0.8,
      foot_traffic: form.foot_traffic.includes('High') ? 2 : form.foot_traffic.includes('Medium') ? 1 : 0,
      main_road_dist: 250, schools: 3,
      rent_cost: Number(form.rent_cost.replace(/[^0-9]/g, ''))
    };
    try {
      let res = await fetch('http://127.0.0.1:5000/predict', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(dataToSend) });
      let data = await res.json();
      let newScore = data.score || data.prediction;
      setScore(newScore);
      let newVerdict = data.verdict || (newScore >= 80 ? 'Excellent Location' : newScore >= 60 ? 'Good Location' : 'Poor Location');
      setVerdict(newVerdict);
      onAddHistory({ business: form.business_type, pop: form.population, score: newScore, verdict: newVerdict });
    } catch (err) { alert('Backend nahi chal raha! python app.py chalao'); }
  }

  return (
    <div className="flex gap-[22px] max-w-[1050px] mx-auto my-6 px-5">
      <LocationForm form={form} onChange={handleChange} onCalculate={calculateScore} />
      <ScoreResult score={score} verdict={verdict} />
    </div>
  );
}
export default Dashboard;