"use client";

import React, { useState } from "react";
import { Heart, Plus, Scale, Star } from "lucide-react";
import { ColorVariant, Product } from "@/types/shop";
import { DeviceIllustration } from "./DeviceIllustration";

interface ProductCardProps {
  product: Product;
  isWishlisted: boolean;
  isCompared: boolean;
  onToggleWishlist: (id: string) => void;
  onToggleCompare: (id: string) => void;
  onOpenDetail: (product: Product, colorIndex: number) => void;
  onQuickAdd: (product: Product, color: ColorVariant, storage: string, price: number) => void;
}

export function ProductCard({
  product,
  isWishlisted,
  isCompared,
  onToggleWishlist,
  onToggleCompare,
  onOpenDetail,
  onQuickAdd,
}: ProductCardProps) {
  const [selectedColorIdx, setSelectedColorIdx] = useState(0);
  const activeColor = product.colors[selectedColorIdx] ?? product.colors[0];
  const defaultStorage = product.storageOptions[0];
  const displayPrice = product.basePrice + (defaultStorage?.priceDelta ?? 0);

  return (
    <article className="group relative flex flex-col rounded-3xl bg-white border border-slate-200/80 shadow-sm hover:shadow-md transition-all duration-200 overflow-hidden">
      {/* Top badges & quick actions */}
      <div className="flex items-center justify-between px-4 pt-3.5 z-10">
        {product.badge ? (
          <span className="inline-flex items-center rounded-full bg-slate-900 px-2.5 py-0.5 text-[11px] font-semibold tracking-tight text-white">
            {product.badge}
          </span>
        ) : (
          <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
            {product.brand}
          </span>
        )}

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => onToggleCompare(product.id)}
            title={isCompared ? "Remove from compare" : "Compare specs"}
            className={`p-1.5 rounded-full transition-colors ${
              isCompared
                ? "bg-blue-600 text-white"
                : "bg-slate-100 text-slate-500 hover:bg-slate-200"
            }`}
            aria-label={`Compare ${product.name}`}
          >
            <Scale className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={() => onToggleWishlist(product.id)}
            title={isWishlisted ? "Remove from saved" : "Save item"}
            className={`p-1.5 rounded-full transition-colors ${
              isWishlisted
                ? "bg-rose-50 text-rose-600"
                : "bg-slate-100 text-slate-500 hover:bg-slate-200"
            }`}
            aria-label={`Save ${product.name}`}
          >
            <Heart className={`w-3.5 h-3.5 ${isWishlisted ? "fill-rose-600" : ""}`} />
          </button>
        </div>
      </div>

      {/* Interactive Device Stage */}
      <button
        type="button"
        onClick={() => onOpenDetail(product, selectedColorIdx)}
        className="relative flex items-center justify-center py-4 px-4 bg-gradient-to-b from-slate-50/70 to-white cursor-pointer"
      >
        <div className="transition-transform duration-300 group-hover:scale-105">
          <DeviceIllustration
            shape={product.shape}
            primaryHex={activeColor.hex}
            accentHex={activeColor.accentHex}
            className="w-28 h-28 sm:w-32 sm:h-32"
          />
        </div>
      </button>

      {/* Info & Swatches */}
      <div className="flex flex-col flex-1 px-4 pb-4">
        {/* Color dots */}
        <div className="flex items-center justify-between gap-2 mb-2">
          <div className="flex items-center gap-1.5">
            {product.colors.map((color, idx) => (
              <button
                key={color.name}
                type="button"
                onClick={() => setSelectedColorIdx(idx)}
                title={color.name}
                aria-label={`Select ${color.name}`}
                className={`w-4 h-4 rounded-full border transition-transform ${
                  idx === selectedColorIdx
                    ? "ring-2 ring-blue-600 ring-offset-1 scale-110 border-white"
                    : "border-slate-300 hover:scale-105"
                }`}
                style={{ backgroundColor: color.hex }}
              />
            ))}
          </div>

          <div className="flex items-center gap-1 text-xs font-medium text-slate-600">
            <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
            <span>{product.rating}</span>
            <span className="text-slate-400">({product.reviewCount})</span>
          </div>
        </div>

        <button
          type="button"
          onClick={() => onOpenDetail(product, selectedColorIdx)}
          className="text-left"
        >
          <p className="text-[11px] font-semibold uppercase tracking-wider text-blue-600">
            {product.brand} · {product.category}
          </p>
          <h3 className="text-base font-bold text-slate-900 leading-snug mt-0.5">
            {product.name}
          </h3>
          <p className="text-xs text-slate-500 line-clamp-2 mt-1 min-h-[2rem]">
            {product.tagline}
          </p>
        </button>

        {/* Price + Quick Add */}
        <div className="flex items-center justify-between gap-2 mt-3 pt-3 border-t border-slate-100">
          <div>
            <div className="flex items-baseline gap-1.5">
              <span className="text-lg font-extrabold text-slate-900">
                ${displayPrice.toLocaleString()}
              </span>
              {product.originalPrice && (
                <span className="text-xs text-slate-400 line-through">
                  ${product.originalPrice.toLocaleString()}
                </span>
              )}
            </div>
            <p className="text-[11px] text-slate-400">{defaultStorage?.label}</p>
          </div>

          <button
            type="button"
            onClick={() =>
              onQuickAdd(
                product,
                activeColor,
                defaultStorage?.label ?? "Standard",
                displayPrice
              )
            }
            className="inline-flex items-center gap-1 rounded-full bg-slate-900 hover:bg-blue-600 active:scale-95 text-white px-3.5 py-2 text-xs font-semibold transition-all cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            Add
          </button>
        </div>
      </div>
    </article>
  );
}
