"use client";

import React, { useState } from "react";
import { Check, Heart, ShieldCheck, Sparkles, Star, Truck, X } from "lucide-react";
import { ColorVariant, Product } from "@/types/shop";
import { DeviceIllustration } from "./DeviceIllustration";

interface ProductDetailModalProps {
  product: Product;
  initialColorIdx: number;
  isWishlisted: boolean;
  onToggleWishlist: (id: string) => void;
  onClose: () => void;
  onAddToCart: (product: Product, color: ColorVariant, storage: string, price: number) => void;
}

export function ProductDetailModal({
  product,
  initialColorIdx,
  isWishlisted,
  onToggleWishlist,
  onClose,
  onAddToCart,
}: ProductDetailModalProps) {
  const [colorIdx, setColorIdx] = useState(initialColorIdx);
  const [storageIdx, setStorageIdx] = useState(0);

  const selectedColor = product.colors[colorIdx] ?? product.colors[0];
  const selectedStorage = product.storageOptions[storageIdx] ?? product.storageOptions[0];
  const finalPrice = product.basePrice + (selectedStorage?.priceDelta ?? 0);

  return (
    <div
      className="fixed inset-0 z-50 flex items-end md:items-center justify-center bg-slate-950/60 backdrop-blur-sm p-0 md:p-4"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl max-h-[92vh] overflow-y-auto rounded-t-3xl md:rounded-3xl bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top bar */}
        <div className="sticky top-0 z-20 flex items-center justify-between px-5 py-4 bg-white/90 backdrop-blur-md border-b border-slate-100">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-blue-600">
              {product.brand} · {product.category}
            </span>
            <h2 className="text-lg font-bold text-slate-900">{product.name}</h2>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onToggleWishlist(product.id)}
              className={`p-2 rounded-full border transition-colors ${
                isWishlisted
                  ? "border-rose-200 bg-rose-50 text-rose-600"
                  : "border-slate-200 text-slate-500 hover:bg-slate-100"
              }`}
              aria-label="Toggle wishlist"
            >
              <Heart className={`w-4 h-4 ${isWishlisted ? "fill-rose-600" : ""}`} />
            </button>
            <button
              type="button"
              onClick={onClose}
              className="p-2 rounded-full bg-slate-100 text-slate-600 hover:bg-slate-200 transition-colors"
              aria-label="Close product details"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="p-5 sm:p-6 space-y-6">
          {/* Preview + Key config */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 items-center">
            <div className="flex flex-col items-center justify-center rounded-2xl bg-gradient-to-br from-slate-100 via-slate-50 to-white p-6 border border-slate-200/70">
              <DeviceIllustration
                shape={product.shape}
                primaryHex={selectedColor.hex}
                accentHex={selectedColor.accentHex}
                className="w-40 h-40"
              />
              <span className="mt-2 text-xs font-medium text-slate-500">
                Finish: <strong className="text-slate-800">{selectedColor.name}</strong>
              </span>
            </div>

            <div className="space-y-4">
              <div className="flex items-center gap-2 text-sm">
                <div className="flex items-center gap-1 font-semibold text-slate-800">
                  <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                  {product.rating}
                </div>
                <span className="text-slate-400">·</span>
                <span className="text-slate-500">{product.reviewCount} verified reviews</span>
              </div>

              <p className="text-sm text-slate-600 leading-relaxed">{product.tagline}</p>

              {/* Color Swatches */}
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">
                  Select Finish
                </p>
                <div className="flex flex-wrap gap-2">
                  {product.colors.map((color, idx) => (
                    <button
                      key={color.name}
                      type="button"
                      onClick={() => setColorIdx(idx)}
                      className={`inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-medium border transition-all ${
                        idx === colorIdx
                          ? "border-blue-600 bg-blue-50 text-blue-900"
                          : "border-slate-200 bg-white text-slate-700 hover:border-slate-300"
                      }`}
                    >
                      <span
                        className="w-3.5 h-3.5 rounded-full border border-slate-300"
                        style={{ backgroundColor: color.hex }}
                      />
                      {color.name}
                    </button>
                  ))}
                </div>
              </div>

              {/* Storage / Edition */}
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">
                  Configuration
                </p>
                <div className="flex flex-wrap gap-2">
                  {product.storageOptions.map((opt, idx) => (
                    <button
                      key={opt.label}
                      type="button"
                      onClick={() => setStorageIdx(idx)}
                      className={`rounded-xl px-3.5 py-2 text-xs font-semibold border transition-all ${
                        idx === storageIdx
                          ? "border-slate-900 bg-slate-900 text-white"
                          : "border-slate-200 bg-white text-slate-700 hover:border-slate-300"
                      }`}
                    >
                      {opt.label}
                      {opt.priceDelta > 0 && ` (+$${opt.priceDelta})`}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Highlights */}
          <div className="rounded-2xl bg-slate-50 p-4 border border-slate-200/60 space-y-2">
            <h3 className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-500">
              <Sparkles className="w-3.5 h-3.5 text-blue-600" />
              Key Highlights
            </h3>
            <ul className="space-y-1.5">
              {product.highlights.map((item) => (
                <li key={item} className="flex items-start gap-2 text-sm text-slate-700">
                  <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Technical Specs */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2.5">
              Technical Specifications
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
              {product.specs.display && (
                <div className="rounded-xl border border-slate-200 p-3">
                  <span className="text-slate-400 block">Display</span>
                  <span className="font-semibold text-slate-800">{product.specs.display}</span>
                </div>
              )}
              {product.specs.chip && (
                <div className="rounded-xl border border-slate-200 p-3">
                  <span className="text-slate-400 block">Processor</span>
                  <span className="font-semibold text-slate-800">{product.specs.chip}</span>
                </div>
              )}
              {product.specs.camera && (
                <div className="rounded-xl border border-slate-200 p-3">
                  <span className="text-slate-400 block">Camera System</span>
                  <span className="font-semibold text-slate-800">{product.specs.camera}</span>
                </div>
              )}
              <div className="rounded-xl border border-slate-200 p-3">
                <span className="text-slate-400 block">Battery & Power</span>
                <span className="font-semibold text-slate-800">{product.specs.battery}</span>
              </div>
              <div className="rounded-xl border border-slate-200 p-3">
                <span className="text-slate-400 block">Connectivity</span>
                <span className="font-semibold text-slate-800">{product.specs.connectivity}</span>
              </div>
              <div className="rounded-xl border border-slate-200 p-3">
                <span className="text-slate-400 block">Weight</span>
                <span className="font-semibold text-slate-800">{product.specs.weight}</span>
              </div>
            </div>
          </div>

          {/* Perks */}
          <div className="flex flex-wrap items-center gap-4 text-xs text-slate-500 pt-1">
            <span className="inline-flex items-center gap-1.5">
              <Truck className="w-4 h-4 text-blue-600" /> Free express shipping over $499
            </span>
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-emerald-600" /> 2-year official warranty
            </span>
          </div>
        </div>

        {/* Sticky Purchase Footer */}
        <div className="sticky bottom-0 flex items-center justify-between gap-4 px-5 py-4 bg-white border-t border-slate-200">
          <div>
            <p className="text-xs text-slate-500">Total Price</p>
            <div className="flex items-baseline gap-2">
              <span className="text-2xl font-extrabold text-slate-900">
                ${finalPrice.toLocaleString()}
              </span>
              {product.originalPrice && (
                <span className="text-xs text-slate-400 line-through">
                  ${(product.originalPrice + (selectedStorage?.priceDelta ?? 0)).toLocaleString()}
                </span>
              )}
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              onAddToCart(
                product,
                selectedColor,
                selectedStorage?.label ?? "Standard",
                finalPrice
              );
              onClose();
            }}
            className="flex-1 max-w-xs rounded-full bg-blue-600 hover:bg-blue-700 active:scale-[0.99] text-white font-semibold py-3.5 px-6 text-sm shadow-lg shadow-blue-600/20 transition-all cursor-pointer"
          >
            Add to Bag · ${finalPrice.toLocaleString()}
          </button>
        </div>
      </div>
    </div>
  );
}
