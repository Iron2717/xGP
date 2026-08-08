import React from "react";

export default function WeightInput({ label, value, onChange }) {
  const handleChange = (e) => {
    const raw = e.target.value.replace(/[^0-9.]/g, "");
    const parts = raw.split(".");
    const sanitized = parts.length > 2 ? parts[0] + "." + parts.slice(1).join("") : raw;
    onChange(sanitized);
  };

  return (
    <div className="space-y-1.5">
      <label className="text-[11px] font-medium tracking-widest uppercase text-muted-foreground">
        {label}
      </label>
      <div className="relative">
        <input
          type="text"
          inputMode="decimal"
          value={value}
          onChange={handleChange}
          placeholder="0.00"
          className="w-full h-12 pl-3 pr-10 bg-secondary border border-border rounded-lg text-right text-lg font-semibold font-inter text-foreground focus:outline-none focus:ring-2 focus:ring-foreground/20 transition-all"
        />
        <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-medium text-muted-foreground">
          lbs
        </span>
      </div>
    </div>
  );
}