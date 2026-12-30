"use client";
import { useState } from "react";
import { SLABS, dailyEarning } from "../lib/earnings";

const inr = (v) => "₹" + Math.round(v).toLocaleString("en-IN");

const TIERS = [
  [50, "Starter", "Your first riders. Build your base and learn how it works."],
  [100, "Growth", "Your network is working. Keep riders active and add more."],
  [500, "Operator", "The full 500. A rider network that you built."],
];

export default function FleetGrid() {
  const [n, setN] = useState(50);
  const tier = [...TIERS].reverse().find(([min]) => n >= min);
  return (
    <div className="fleet">
      <div className="fleet-panel">
        <output className="fleet-n" htmlFor="fleet-range">{n.toLocaleString("en-IN")}<small> riders</small></output>
        <p className="fleet-tier">{tier[1]}</p>
        <p className="fleet-desc">{tier[2]}</p>
        <label htmlFor="fleet-range" className="sr">Number of riders</label>
        <input id="fleet-range" type="range" min={50} max={500} step={10} value={n} onChange={(e) => setN(+e.target.value)} />
        <div className="calc">
          <div><small>Per day</small><b>≈{inr(dailyEarning(n))}</b></div>
          <div><small>Per month</small><b>≈{inr(dailyEarning(n) * 30)}</b></div>
          <i className="calc-bar" style={{ "--p": dailyEarning(n) / dailyEarning(500) }} aria-hidden />
          <p>{SLABS.map(([a, b, r]) => `₹${r}/rider/day for riders ${a}–${b}`).join(" · ")}. Before taxes. Assumes every rider is active, 30 days a month. Not guaranteed income.</p>
        </div>
        <div className="fleet-ticks">
          {TIERS.map(([v, l]) => (
            <button key={v} type="button" className={n >= v ? "on" : ""} onClick={() => setN(v)}>{l}<br /><b>{v}</b></button>
          ))}
        </div>
      </div>
      <div className="dots" aria-hidden>
        {Array.from({ length: 500 }, (_, i) => <i key={i} className={i < n ? "on" : ""} />)}
      </div>
    </div>
  );
}
