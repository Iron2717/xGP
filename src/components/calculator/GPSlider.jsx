import React from "react";
import { Slider } from "@/components/ui/slider";

export default function GPSlider({ value, onChange }) {
  const step = 0.5;

  const decrement = () => onChange(Math.max(0, parseFloat((value - step).toFixed(1))));
  const increment = () => onChange(Math.min(80, parseFloat((value + step).toFixed(1))));

  return (
    <div className="space-y-3">
      <label className="text-[11px] font-medium tracking-widest uppercase text-muted-foreground block text-center mb-1">
        Gross Profit %
      </label>
      <div className="flex items-center justify-center gap-3">
        <button
          onClick={decrement}
          className="w-10 h-10 rounded-md bg-secondary border border-border flex items-center justify-center text-foreground font-bold text-xl leading-none hover:bg-accent transition-colors"
        >−</button>
        <span className="text-2xl font-bold font-inter tabular-nums w-20 text-center">
          {value.toFixed(1)}%
        </span>
        <button
          onClick={increment}
          className="w-10 h-10 rounded-md bg-secondary border border-border flex items-center justify-center text-foreground font-bold text-xl leading-none hover:bg-accent transition-colors"
        >+</button>
      </div>
      <div className="px-1">
        <Slider
          value={[value]}
          onValueChange={(vals) => onChange(vals[0])}
          min={0}
          max={80}
          step={0.5}
          className="w-full"
        />
      </div>
      <div className="flex justify-between text-[10px] text-muted-foreground font-medium">
        <span>0%</span>
        <span>20%</span>
        <span>40%</span>
        <span>60%</span>
        <span>80%</span>
      </div>
    </div>
  );
}