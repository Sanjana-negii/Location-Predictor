import ScoreCircle from './ScoreCircle';
import TipsBox from './TipsBox';

function ScoreResult({ score, verdict }) {
  return (
    <div className="bg-white p-7 rounded-2xl w-1/2 shadow-md">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-extrabold m-0">Score Result</h2>
        <span className="bg-green-100 text-green-700 px-3 py-1.5 rounded-full text-[13px] font-bold">Live • Generated ●</span>
      </div>

      <ScoreCircle score={score} />
      <h2 className="text-center text-green-600 text-2xl my-2.5">✓ {verdict}</h2>
      <TipsBox />

      <div className="text-center">
        <button onClick={() => window.print()} className="bg-white border border-green-200 text-green-700 px-5 py-2.5 rounded-lg font-bold cursor-pointer">↓ Download Report</button>
      </div>
    </div>
  );
}
export default ScoreResult;