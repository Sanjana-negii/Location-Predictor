 function Navbar({ page, setPage }) {
  const btn = "px-3 py-1.5 text-[16px] cursor-pointer text-slate-500 font-medium";
  const btnActive = "px-3 py-1.5 text-[16px] cursor-pointer text-green-700 font-bold border-b-[3px] border-green-500";

  return (
    <div className="bg-slate-50 px-10 py-4 flex justify-between items-center border-b border-slate-200">
      <div className="flex items-center gap-2.5">
        <span className="bg-green-100 px-2.5 py-2 rounded-lg text-[22px]">📍</span>
        <h2 className="m-0 text-[28px] font-extrabold">LocScore</h2>
      </div>

      <div>
        <button className={page === 'dashboard' ? btnActive : btn} onClick={() => setPage('dashboard')}>Dashboard</button>
        <button className={page === 'compare' ? btnActive : btn} onClick={() => setPage('compare')}>Compare</button>
        <button className={page === 'history' ? btnActive : btn} onClick={() => setPage('history')}>History</button>
        <button className={page === 'how' ? btnActive : btn} onClick={() => setPage('how')}>How it Works</button>
      </div>

      <div className="flex items-center gap-3.5">
        <span className="text-[22px] cursor-pointer">🔔</span>
        <span className="bg-green-100 text-green-700 font-extrabold px-3 py-2 rounded-lg">JD</span>
        <span>⌄</span>
      </div>
    </div>
  );
}
export default Navbar;