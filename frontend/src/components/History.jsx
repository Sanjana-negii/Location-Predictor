function History({ history }) {
  return (
    <div className="bg-white max-w-[1050px] mx-auto my-6 p-7 rounded-2xl shadow-md">
      <h2 className="text-2xl font-extrabold m-0">🕒 History — Pehle Check Kiye Scores</h2>
      <p className="text-slate-500 text-sm mt-1 mb-5">Har baar Dashboard me Calculate dabane pe yaha naya entry add ho jayega.</p>

      {history.map((h, i) => (
        <div key={i} className="flex justify-between p-3.5 border-b border-slate-100 text-[15px]">
          <span><b>{h.business}</b> • Population: {h.pop}</span>
          <span><b className="text-green-600 font-extrabold">{h.score} / 100</b> • {h.verdict}</span>
        </div>
      ))}
    </div>
  );
}
export default History;