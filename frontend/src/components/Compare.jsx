import { useState } from 'react';

function Compare() {
  const [loc1, setLoc1] = useState({ name: 'MG Road', score: 78 });
  const [loc2, setLoc2] = useState({ name: 'Rajpur Road', score: 88 });

  const card = "bg-white p-7 rounded-2xl w-1/2 shadow-md text-center";
  const inputClass = "w-full p-3 mt-2 border border-slate-200 rounded-lg text-[15px] bg-white";

  function getWinner() {
    if (loc1.score > loc2.score) return `${loc1.name} is Better ✅`;
    if (loc2.score > loc1.score) return `${loc2.name} is Better ✅`;
    return "Both are Equal";
  }

  return (
    <div className="max-w-[1050px] mx-auto my-6 px-5">
      <h2 className="text-2xl font-extrabold text-center">Compare Two Locations</h2>
      <p className="text-slate-500 text-sm text-center mt-1 mb-5">Dono location ka score daal ke dekh kaunsi best hai</p>

      <div className="flex gap-[22px]">
        {/* LEFT */}
        <div className={card}>
          <h3 className="text-xl font-bold m-0">Location 1</h3>
          <input value={loc1.name} onChange={(e) => setLoc1({ ...loc1, name: e.target.value })} className={inputClass} placeholder="Location Name" />
          <input type="number" value={loc1.score} onChange={(e) => setLoc1({ ...loc1, score: Number(e.target.value) })} className={inputClass} placeholder="Score / 100" />
          <h1 className="text-[54px] text-green-600 m-0 mt-4">{loc1.score}</h1>
          <p className="text-slate-400 m-0">/ 100</p>
        </div>

        {/* RIGHT */}
        <div className={card}>
          <h3 className="text-xl font-bold m-0">Location 2</h3>
          <input value={loc2.name} onChange={(e) => setLoc2({ ...loc2, name: e.target.value })} className={inputClass} placeholder="Location Name" />
          <input type="number" value={loc2.score} onChange={(e) => setLoc2({ ...loc2, score: Number(e.target.value) })} className={inputClass} placeholder="Score / 100" />
          <h1 className="text-[54px] text-green-600 m-0 mt-4">{loc2.score}</h1>
          <p className="text-slate-400 m-0">/ 100</p>
        </div>
      </div>

      <div className="bg-green-50 p-5 rounded-xl mt-5 text-center text-lg font-bold text-green-700">
        🏆 {getWinner()}
      </div>
    </div>
  );
}
export default Compare;