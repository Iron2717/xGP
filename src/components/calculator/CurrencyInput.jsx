import React, { useState } from "react";

export default function CurrencyInput({ label, value, onChange, prefix = "$", showDecimals = false }) {
  const [focused, setFocused] = useState(false);

  const handleChange = (e) => {
    const raw = e.target.value.replace(/[^0-9.]/g, "");
    const parts = raw.split(".");
    const sanitized = parts.length > 2 ? parts[0] + "." + parts.slice(1).join("") : raw;
    onChange(sanitized);
  };

  const handleBlur = () => {
    setFocused(false);
  };

  const displayValue = value;


  return (
    <div className="space-y-1.5">
      <label className="text-[11px] font-medium tracking-widest uppercase text-muted-foreground">
        {label}
      </label>
      <div className="relative flex items-center bg-secondary border border-border rounded-lg h-12 focus-within:ring-2 focus-within:ring-foreground/20 transition-all px-4">
        <span className="text-lg font-semibold text-foreground mr-0.5 shrink-0">{prefix}</span>
        <input
          type="text"
          inputMode="decimal"
          value={displayValue}
          onChange={handleChange}
          onFocus={() => setFocused(true)}
          onBlur={handleBlur}
          placeholder="0.00"
          className="flex-1 bg-transparent text-right text-lg font-semibold font-inter text-foreground focus:outline-none min-w-0" />
        
      </div>
    </div>);

}