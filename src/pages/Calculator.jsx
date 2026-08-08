import React, { useState, useMemo } from "react";
import { RotateCcw, Info, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import CurrencyInput from "../components/calculator/CurrencyInput";
import WeightInput from "../components/calculator/WeightInput";
import GPSlider from "../components/calculator/GPSlider";

export default function Calculator() {
  const [fob, setFob] = useState("");
  const [gpPercent, setGpPercent] = useState(25);
  const [showInfo, setShowInfo] = useState(false);
  const [freightCost, setFreightCost] = useState("");
  const [freightWeight, setFreightWeight] = useState("");
  const [misc, setMisc] = useState("");
  const [showTotalGP, setShowTotalGP] = useState(false);

  const calculations = useMemo(() => {
    const fobVal = parseFloat(fob) || 0;
    const freightVal = parseFloat(freightCost) || 0;
    const miscVal = parseFloat(misc) || 0;
    const freightWeightVal = parseFloat(freightWeight) || 0;

    // Final Cost = FOB / (1 - GP%)
    const gpDecimal = gpPercent / 100;
    const finalCost = gpDecimal < 1 ? fobVal / (1 - gpDecimal) : 0;

    // GP$ = Final Cost - FOB
    const gpDollars = finalCost - fobVal;

    // GP$ x Freight Weight
    const gpPerWeight = gpDollars * freightWeightVal;

    // Total Cost = Final Cost x Freight Weight + Freight Cost + Misc
    const totalCost = finalCost * freightWeightVal + freightVal + miscVal;

    // Freight$/LB = Freight Cost / Freight Weight
    const freightPerLb = freightWeightVal > 0 ? freightVal / freightWeightVal : 0;

    // Product Sell Price = (FOB + Freight$/lb) * (1 + GP%) + MISC
    const productSellPrice = (fobVal + freightPerLb) * (1 + gpDecimal) + miscVal;

    // Total GP = (Product Sell Price - Freight$/LB - Product Cost) x Freight Weight
    const totalGP = parseFloat(((productSellPrice - freightPerLb - fobVal) * freightWeightVal).toPrecision(10));

    return {
      finalCost: finalCost.toFixed(2),
      gpDollars: gpDollars.toFixed(2),
      gpPerWeight: gpPerWeight.toFixed(2),
      totalCost: totalCost.toFixed(2),
      freightPerLb: freightPerLb.toFixed(5),
      productSellPrice: productSellPrice.toFixed(4),
      totalGP: Math.round(totalGP).toLocaleString()
    };
  }, [fob, gpPercent, freightCost, freightWeight, misc]);

  const handleReset = () => {
    setFob("");
    setGpPercent(25);
    setFreightCost("");
    setFreightWeight("");
    setMisc("");
  };

  return (
    <div className="min-h-screen bg-background font-inter flex justify-center relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 flex justify-center pointer-events-none select-none z-0" style={{ top: '6rem' }}>
        <span className="text-[18vw] font-bold tracking-widest rotate-[-15deg]" style={{ color: 'rgba(255,0,0,0.2)' }}>BETA</span>
      </div>
      <div className="w-full max-w-[390px] min-h-screen px-4 pt-14 pb-10 overflow-y-auto relative z-10">
        {/* Logo */}
        <div className="flex justify-center mb-5">
          <div className="relative inline-block">
            <img
              src="xgp-logo.png"
              alt="xGP Logo"
              className="w-16 h-16 rounded-2xl" />
            <span className="absolute bottom-0 -right-3 text-[8px] font-bold text-muted-foreground leading-none">SM</span>
          </div>
        </div>

        {/* Info Modal */}
        {showInfo && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60" onClick={() => setShowInfo(false)}>
            <div className="bg-secondary border border-border rounded-2xl p-6 max-w-sm w-full space-y-4 relative" onClick={e => e.stopPropagation()}>
              <div className="flex items-center justify-between">
                <h2 className="text-base font-bold tracking-wide">How GP is Calculated</h2>
                <button onClick={() => setShowInfo(false)} className="text-muted-foreground hover:text-foreground transition-colors">
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="space-y-3 text-sm text-muted-foreground leading-relaxed">
                <div>
                  <p className="text-foreground font-semibold mb-1">Freight$/LB</p>
                  <p>Freight Cost ÷ Freight Weight</p>
                </div>
                <div>
                  <p className="text-foreground font-semibold mb-1">Final Cost (Sell Price before GP)</p>
                  <p>Product Cost ÷ (1 − GP%)</p>
                </div>
                <div>
                  <p className="text-foreground font-semibold mb-1">GP$</p>
                  <p>Final Cost − Product Cost</p>
                </div>
                <div>
                  <p className="text-foreground font-semibold mb-1" style={{ color: '#4CAF50' }}>Product Sell Price</p>
                  <p>(Product Cost + Freight$/LB) × (1 + GP%) + MISC$/LB</p>
                </div>
                <div>
                  <p className="text-foreground font-semibold mb-1">GP$ × Weight</p>
                  <p>GP$ × Freight Weight</p>
                </div>
                <div>
                  <p className="text-foreground font-semibold mb-1">Total Cost</p>
                  <p>Final Cost × Freight Weight + Freight Cost + MISC$/LB</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Header */}
        <div className="relative flex items-center justify-center mb-6">
          <Button variant="outline"
          size="icon"
          onClick={() => setShowInfo(true)}
          className="absolute left-0 h-9 w-9 rounded-lg border-border">
            <Info className="h-4 w-4" />
          </Button>
          <p className="text-xs text-muted-foreground tracking-wide text-center">Gross Profit Calculator</p>
          <Button variant="outline"
          size="icon"
          onClick={handleReset}
          className="absolute right-0 h-9 w-9 rounded-lg border-border">
            <RotateCcw className="h-4 w-4" />
          </Button>
        </div>

        {/* Input Fields */}
        <div className="space-y-4">
          <CurrencyInput
            label="Product Cost $/LB"
            value={fob}
            onChange={setFob}
            showDecimals />

          <div className="border border-border rounded-xl p-4">
            <GPSlider value={gpPercent} onChange={setGpPercent} />
            <div className="flex items-center justify-between mt-3">
              <button
                onClick={() => setShowTotalGP(v => !v)}
                className="text-[11px] px-3 py-1.5 rounded-full border border-border text-muted-foreground hover:text-foreground hover:border-foreground/40 transition-all"
              >
                {showTotalGP ? "HIDE TOTAL GP$" : "SHOW TOTAL GP$"}
              </button>
              {showTotalGP && (
                <div className="flex flex-col items-end">
                  <span className="text-base font-semibold tabular-nums" style={{ color: '#4CAF50' }}>
                    ${calculations.totalGP}
                  </span>
                  <span className="text-[9px] text-muted-foreground">approx. rounded</span>
                </div>
              )}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <CurrencyInput
              label="Freight Cost"
              value={freightCost}
              onChange={setFreightCost} />
            <WeightInput
              label="Freight Weight"
              value={freightWeight}
              onChange={setFreightWeight} />
          </div>

          <CurrencyInput
            label="Freight$/LB"
            value={calculations.freightPerLb}
            onChange={() => {}}
            showDecimals />

          <CurrencyInput
            label="MISC$/LB"
            value={misc}
            onChange={setMisc}
            showDecimals />

          <div className="space-y-1.5">
            <label className="text-[13px] font-bold tracking-widest uppercase" style={{ color: '#4CAF50' }}>
              Product Sell $/LB
            </label>
            <div className="h-11 px-3 bg-secondary border border-border rounded-lg flex items-center justify-end">
              <span className="text-lg font-bold font-inter tabular-nums" style={{ color: '#4CAF50' }}>
                ${calculations.productSellPrice}
              </span>
            </div>
          </div>


        </div>


      </div>
    </div>);

}