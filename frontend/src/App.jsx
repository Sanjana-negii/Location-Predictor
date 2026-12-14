 import { useState } from 'react';
import Navbar from './components/Navbar';
import Dashboard from './components/Dashboard';
import History from './components/History';
import HowItWorks from './components/HowItWorks';
import Compare from './components/Compare';

function App() {
  const [page, setPage] = useState('dashboard');

  const [history, setHistory] = useState([
    { business: 'Cafe', pop: '45,200', score: 78, verdict: 'Good Location' },
    { business: 'Restaurant', pop: '80,000', score: 88, verdict: 'Excellent Location' },
    { business: 'Salon', pop: '12,000', score: 42, verdict: 'Poor Location' },
  ]);

  function addToHistory(newEntry) {
    setHistory([newEntry, ...history]);
  }

  return (
    <div className="bg-slate-100 min-h-screen font-sans">
      <Navbar page={page} setPage={setPage} />

      {page === 'dashboard' && <Dashboard onAddHistory={addToHistory} />}
      {page === 'history' && <History history={history} />}
      {page === 'how' && <HowItWorks setPage={setPage} />}
      {page === 'compare' && <Compare />}
    </div>
  );
}

export default App;