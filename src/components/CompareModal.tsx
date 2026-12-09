"use client";

import React from "react";
import { X } from "lucide-react";
import { Product } from "@/types/shop";
import { DeviceIllustration } from "./DeviceIllustration";

interface CompareModalProps {
  products: Product[];
  onClose: () => void;
  onRemove: (id: string) => void;
}

export function CompareModal({ products, onClose, onRemove }: CompareModalProps) {
  if (products.length === 0) return null;

  const specRows: { label: string; getValue: (p: Product) => string }[] = [
    { label: "Starting Price", getValue: (p) => `$${p.basePrice.toLocaleString()}` },
    { label: "Display", getValue: (p) => p.specs.display || "—" },
    { label: "Chipset", getValue: (p) => p.specs.chip || "—" },
    { label: "Camera", getValue: (p) => p.specs.camera || "—" },
    { label: "Battery", getValue: (p) => p.specs.battery },
    { label: "Connectivity", getValue: (p) => p.specs.connectivity },
    { label: "Weight", getValue: (p) => p.specs.weight },
  ];

  return (
    <div
      className="fixed inset-0 z-50 flex items-end md:items-center justify-center bg-slate-950/60 backdrop-blur-sm p-0 md:p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl max-h-[88vh] overflow-y-auto rounded-t-3xl md:rounded-3xl bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100">
          <div>
            <h2 className="text-lg font-bold text-slate-900">Spec Comparison</h2>
            <p className="text-xs text-slate-500">Compare up to 2 devices side-by-side</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-full bg-slate-100 text-slate-600 hover:bg-slate-200"
            aria-label="Close comparison"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-5">
          <div className="grid grid-cols-2 gap-4 mb-6">
            {products.map((product) => (
              <div
                key={product.id}
                className="relative flex flex-col items-center rounded-2xl bg-slate-50 p-4 border border-slate-200"
              >
                <button
                  type="button"
                  onClick={() => onRemove(product.id)}
                  className="absolute top-2.5 right-2.5 p-1 rounded-full bg-white text-slate-500 hover:text-slate-900 border border-slate-200"
                  aria-label={`Remove ${product.name}`}
                >
                  <X className="w-3.5 h-3.5" />
                </button>
                <DeviceIllustration
                  shape={product.shape}
                  primaryHex={product.colors[0].hex}
                  accentHex={product.colors[0].accentHex}
                  className="w-24 h-24"
                />
                <span className="text-[11px] font-bold text-blue-600 uppercase mt-2">
                  {product.brand}
                </span>
                <h3 className="text-sm font-bold text-slate-900 text-center">{product.name}</h3>
              </div>
            ))}
          </div>

          <div className="divide-y divide-slate-100 border border-slate-200 rounded-2xl overflow-hidden">
            {specRows.map((row) => (
              <div key={row.label} className="bg-white p-3.5">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
                  {row.label}
                </p>
                <div className="grid grid-cols-2 gap-4 text-xs font-medium text-slate-800">
                  {products.map((p) => (
                    <div key={p.id}>{row.getValue(p)}</div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
