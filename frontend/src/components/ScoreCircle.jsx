function ScoreCircle({ score }) {
  let color = score >= 75 ? '#16a34a' : score >= 55 ? '#f59e0b' : '#ef4444';

  return (
    <div className="flex justify-center my-7">
      {/* Ye ek hi jagah style lagega, kyuki score har baar badlega - isko Tailwind se nahi kar sakte */}
      <div className="w-[190px] h-[190px] rounded-full flex justify-center items-center"
        style={{ background: `conic-gradient(${color} 0% ${score}%, #bbf7d0 ${score}% 100%)` }}>
        <div className="bg-white w-[150px] h-[150px] rounded-full flex flex-col justify-center items-center">
          <h1 className="text-[54px] m-0 text-slate-800">{score}</h1>
          <p className="m-0 text-slate-400 text-xl">/ 100</p>
        </div>
      </div>
    </div>
  );
}
export default ScoreCircle;