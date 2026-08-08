import React, { useState } from "react";

export default function ResultsPanel({ finalCost, gpDollars, gpPerWeight, totalCost }) {
  const [showGpTotal, setShowGpTotal] = useState(false);

  return (
    <div className="space-y-3">
      {/* GP$ with toggle button */}
      <div className="flex items-center justify-between px-1">
        <div className="flex items-center gap-2">
          <span className="text-xs text-muted-foreground tracking-wide uppercase">GP$</span>
          <button
            onClick={() => setShowGpTotal(!showGpTotal)}
            className="text-[10px] px-2 py-0.5 rounded-full border border-border text-muted-foreground hover:text-foreground hover:border-foreground/40 transition-all"
          >
            {showGpTotal ? "hide total" : "× weight"}
          </button>
        </div>
        <div className="flex items-center gap-2">
          {showGpTotal && (
            <span className="text-xs text-muted-foreground tabular-nums">${gpPerWeight}</span>
          )}
          <span className="text-sm font-semibold tabular-nums">${gpDollars}</span>
        </div>
      </div>

    </div>
  );
}