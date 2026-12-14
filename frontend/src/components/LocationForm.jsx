function LocationForm({ form, onChange, onCalculate }) {
  const inputClass = "w-full p-3 mt-1.5 border border-slate-200 rounded-lg text-[15px] bg-white box-border";
  const labelClass = "block mt-4 font-bold text-[15px]";

  return (
    <div className="bg-white p-7 rounded-2xl w-1/2 shadow-md">
      <h2 className="text-2xl font-extrabold m-0">Location Inputs</h2>
      <p className="text-slate-500 text-sm mt-1 mb-5">Fill in the details to calculate your location score</p>

      <label className={labelClass}>Business Type</label>
      <select name="business_type" value={form.business_type} onChange={onChange} className={inputClass}>
        <option>Cafe</option><option>Restaurant</option><option>Salon</option><option>Shop</option>
      </select>

      <label className={labelClass}>Population</label>
      <input name="population" value={form.population} onChange={onChange} className={inputClass} />
      <p className="text-xs text-slate-400 mt-1">Total residents in 2km radius</p>

      <label className={labelClass}>Competitors</label>
      <input name="competitors" value={form.competitors} onChange={onChange} className={inputClass} />

      <label className={labelClass}>Foot Traffic</label>
      <select name="foot_traffic" value={form.foot_traffic} onChange={onChange} className={inputClass}>
        <option>High (1200/day)</option><option>Medium (600/day)</option><option>Low (200/day)</option>
      </select>

      <label className={labelClass}>Rent Cost</label>
      <input name="rent_cost" value={form.rent_cost} onChange={onChange} className={inputClass} />

      <button onClick={onCalculate} className="bg-green-600 hover:bg-green-700 text-white w-full p-3.5 mt-5 rounded-lg text-base font-bold cursor-pointer">✦ Calculate Score</button>
    </div>
  );
}
export default LocationForm;