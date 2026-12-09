"use client";

import React, { useState } from "react";
import {
  ArrowLeft,
  CheckCircle2,
  CreditCard,
  Minus,
  Plus,
  ShoppingBag,
  Smartphone,
  Tag,
  Trash2,
  Truck,
  X,
} from "lucide-react";
import { CartItem, OrderRecord } from "@/types/shop";
import { PROMO_CODES } from "@/data/products";
import { DeviceIllustration } from "./DeviceIllustration";

interface CartDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQty: (key: string, delta: number) => void;
  onRemoveItem: (key: string) => void;
  onOrderSuccess: (order: OrderRecord) => void;
}

export function CartDrawer({
  isOpen,
  items,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onOrderSuccess,
}: CartDrawerProps) {
  const [step, setStep] = useState<"bag" | "checkout" | "confirmed">("bag");
  const [promoInput, setPromoInput] = useState("");
  const [appliedPromo, setAppliedPromo] = useState<string | null>(null);
  const [promoError, setPromoError] = useState<string | null>(null);

  const [customerName, setCustomerName] = useState("");
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const [postalCode, setPostalCode] = useState("");
  const [paymentMethod, setPaymentMethod] = useState<"card" | "apple-pay" | "upi">("apple-pay");

  const [submitting, setSubmitting] = useState(false);
  const [checkoutError, setCheckoutError] = useState<string | null>(null);
  const [confirmedOrder, setConfirmedOrder] = useState<OrderRecord | null>(null);

  if (!isOpen) return null;

  const subtotal = items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
  const freeShippingThreshold = 499;
  const remainingForFreeShipping = Math.max(0, freeShippingThreshold - subtotal);

  let discount = 0;
  if (appliedPromo && PROMO_CODES[appliedPromo]) {
    const rule = PROMO_CODES[appliedPromo];
    discount =
      rule.type === "percent"
        ? Math.round((subtotal * rule.value) / 100)
        : Math.min(rule.value, subtotal);
  }

  const discountedSubtotal = Math.max(0, subtotal - discount);
  const shipping = discountedSubtotal >= freeShippingThreshold || discountedSubtotal === 0 ? 0 : 15;
  const tax = Math.round(discountedSubtotal * 0.08);
  const total = discountedSubtotal + shipping + tax;

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    const code = promoInput.trim().toUpperCase();
    if (!code) return;
    if (PROMO_CODES[code]) {
      setAppliedPromo(code);
      setPromoError(null);
    } else {
      setPromoError("Try VOLT10 or WELCOME50");
    }
  };

  const handlePlaceOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    setCheckoutError(null);
    setSubmitting(true);

    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customerName,
          email,
          address,
          city,
          postalCode,
          paymentMethod,
          promoCode: appliedPromo ?? undefined,
          items,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setCheckoutError(data.error || "Unable to complete checkout.");
        setSubmitting(false);
        return;
      }

      setConfirmedOrder(data.order);
      onOrderSuccess(data.order);
      setStep("confirmed");
      setAppliedPromo(null);
      setPromoInput("");
    } catch {
      setCheckoutError("Network error while placing order. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const resetAndClose = () => {
    setStep("bag");
    setConfirmedOrder(null);
    setCheckoutError(null);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-slate-950/60 backdrop-blur-sm"
      onClick={resetAndClose}
    >
      <aside
        className="relative flex flex-col w-full max-w-md h-full bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100">
          <div className="flex items-center gap-2.5">
            {step === "checkout" && (
              <button
                type="button"
                onClick={() => setStep("bag")}
                className="p-1.5 rounded-full hover:bg-slate-100 text-slate-600"
                aria-label="Back to bag"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
            )}
            <ShoppingBag className="w-5 h-5 text-blue-600" />
            <h2 className="text-base font-bold text-slate-900">
              {step === "bag" && `Your Bag (${items.reduce((s, i) => s + i.quantity, 0)})`}
              {step === "checkout" && "Express Checkout"}
              {step === "confirmed" && "Order Confirmed"}
            </h2>
          </div>

          <button
            type="button"
            onClick={resetAndClose}
            className="p-2 rounded-full bg-slate-100 text-slate-600 hover:bg-slate-200"
            aria-label="Close bag"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-5">
          {step === "confirmed" && confirmedOrder ? (
            <div className="flex flex-col items-center text-center py-8 space-y-4">
              <div className="w-16 h-16 rounded-full bg-emerald-50 flex items-center justify-center text-emerald-600">
                <CheckCircle2 className="w-10 h-10" />
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-emerald-600">
                  Payment Successful
                </p>
                <h3 className="text-xl font-extrabold text-slate-900 mt-1">
                  Thanks, {confirmedOrder.customerName}!
                </h3>
                <p className="text-sm text-slate-500 mt-1">
                  Order <span className="font-mono font-semibold text-slate-800">{confirmedOrder.orderId}</span> is confirmed and preparing for dispatch.
                </p>
              </div>

              <div className="w-full rounded-2xl bg-slate-50 border border-slate-200 p-4 text-left text-xs space-y-2">
                <div className="flex justify-between">
                  <span className="text-slate-500">Delivering to</span>
                  <span className="font-semibold text-slate-800">{confirmedOrder.address}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Items</span>
                  <span className="font-semibold text-slate-800">
                    {confirmedOrder.items.reduce((s, i) => s + i.quantity, 0)} device(s)
                  </span>
                </div>
                <div className="flex justify-between pt-2 border-t border-slate-200 text-sm">
                  <span className="font-bold text-slate-900">Total Paid</span>
                  <span className="font-extrabold text-slate-900">
                    ${confirmedOrder.total.toLocaleString()}
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={resetAndClose}
                className="w-full rounded-full bg-slate-900 text-white font-semibold py-3 text-sm hover:bg-slate-800 cursor-pointer"
              >
                Continue Shopping
              </button>
            </div>
          ) : items.length === 0 ? (
            <div className="flex flex-col items-center justify-center text-center h-full py-12 space-y-3">
              <div className="w-16 h-16 rounded-full bg-slate-100 flex items-center justify-center text-slate-400">
                <ShoppingBag className="w-7 h-7" />
              </div>
              <h3 className="text-base font-bold text-slate-900">Your bag is empty</h3>
              <p className="text-xs text-slate-500 max-w-[240px]">
                Explore flagship phones, foldables, and MagCharge accessories to get started.
              </p>
            </div>
          ) : step === "bag" ? (
            <div className="space-y-4">
              {/* Free shipping progress */}
              <div className="rounded-2xl bg-blue-50/80 border border-blue-100 p-3.5">
                <div className="flex items-center gap-2 text-xs font-medium text-blue-900">
                  <Truck className="w-4 h-4 text-blue-600 shrink-0" />
                  {remainingForFreeShipping === 0 ? (
                    <span>You unlocked <strong>Free Express Shipping</strong>!</span>
                  ) : (
                    <span>
                      Add <strong>${remainingForFreeShipping.toLocaleString()}</strong> more for free express shipping
                    </span>
                  )}
                </div>
                <div className="mt-2 h-1.5 w-full rounded-full bg-blue-200 overflow-hidden">
                  <div
                    className="h-full bg-blue-600 transition-all duration-300"
                    style={{
                      width: `${Math.min(100, (subtotal / freeShippingThreshold) * 100)}%`,
                    }}
                  />
                </div>
              </div>

              {/* Cart Items */}
              <div className="space-y-3">
                {items.map((item) => (
                  <div
                    key={item.key}
                    className="flex gap-3 rounded-2xl border border-slate-200 p-3 bg-white"
                  >
                    <div className="w-16 h-16 rounded-xl bg-slate-50 flex items-center justify-center shrink-0">
                      <DeviceIllustration
                        shape={item.shape}
                        primaryHex={item.color.hex}
                        accentHex={item.color.accentHex}
                        className="w-14 h-14"
                      />
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <h4 className="text-sm font-bold text-slate-900 truncate">
                            {item.name}
                          </h4>
                          <p className="text-[11px] text-slate-500">
                            {item.color.name} · {item.storage}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => onRemoveItem(item.key)}
                          className="text-slate-400 hover:text-rose-600 p-1"
                          aria-label={`Remove ${item.name}`}
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>

                      <div className="flex items-center justify-between mt-2.5">
                        <div className="inline-flex items-center rounded-full border border-slate-200 bg-slate-50">
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.key, -1)}
                            className="p-1.5 text-slate-600 hover:text-slate-900"
                            aria-label="Decrease quantity"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="px-2.5 text-xs font-bold text-slate-900">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.key, 1)}
                            className="p-1.5 text-slate-600 hover:text-slate-900"
                            aria-label="Increase quantity"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>

                        <span className="text-sm font-extrabold text-slate-900">
                          ${(item.unitPrice * item.quantity).toLocaleString()}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Promo Code */}
              <form onSubmit={handleApplyPromo} className="pt-2">
                <div className="flex gap-2">
                  <div className="relative flex-1">
                    <Tag className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={promoInput}
                      onChange={(e) => setPromoInput(e.target.value)}
                      placeholder="Promo code (try VOLT10)"
                      className="w-full rounded-xl border border-slate-200 pl-8 pr-3 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-blue-600"
                    />
                  </div>
                  <button
                    type="submit"
                    className="rounded-xl bg-slate-900 text-white px-4 py-2 text-xs font-semibold hover:bg-slate-800"
                  >
                    Apply
                  </button>
                </div>
                {appliedPromo && (
                  <p className="text-[11px] text-emerald-600 font-medium mt-1.5">
                    Applied {appliedPromo}: {PROMO_CODES[appliedPromo].description}
                  </p>
                )}
                {promoError && (
                  <p className="text-[11px] text-rose-600 mt-1.5">{promoError}</p>
                )}
              </form>
            </div>
          ) : (
            <form id="checkout-form" onSubmit={handlePlaceOrder} className="space-y-4">
              {checkoutError && (
                <div className="rounded-xl bg-rose-50 border border-rose-200 p-3 text-xs text-rose-700">
                  {checkoutError}
                </div>
              )}

              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                  Contact & Delivery
                </h3>
                <div className="space-y-2.5">
                  <input
                    required
                    type="text"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="Full Name"
                    className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600"
                  />
                  <input
                    required
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Email for receipt & tracking"
                    className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600"
                  />
                  <input
                    required
                    type="text"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="Street Address & Apt"
                    className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600"
                  />
                  <div className="grid grid-cols-2 gap-2.5">
                    <input
                      required
                      type="text"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      placeholder="City"
                      className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600"
                    />
                    <input
                      required
                      type="text"
                      value={postalCode}
                      onChange={(e) => setPostalCode(e.target.value)}
                      placeholder="ZIP / Postal"
                      className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600"
                    />
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                  Payment Method
                </h3>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { id: "apple-pay" as const, label: "Apple Pay", icon: Smartphone },
                    { id: "card" as const, label: "Card", icon: CreditCard },
                    { id: "upi" as const, label: "Instant Pay", icon: Smartphone },
                  ].map((method) => {
                    const Icon = method.icon;
                    const active = paymentMethod === method.id;
                    return (
                      <button
                        key={method.id}
                        type="button"
                        onClick={() => setPaymentMethod(method.id)}
                        className={`flex flex-col items-center gap-1 rounded-xl border p-3 text-xs font-semibold transition-all ${
                          active
                            ? "border-blue-600 bg-blue-50 text-blue-900"
                            : "border-slate-200 text-slate-600 hover:border-slate-300"
                        }`}
                      >
                        <Icon className="w-4 h-4" />
                        {method.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            </form>
          )}
        </div>

        {/* Footer Totals */}
        {items.length > 0 && step !== "confirmed" && (
          <div className="border-t border-slate-200 bg-slate-50/70 p-5 space-y-3">
            <div className="space-y-1.5 text-xs">
              <div className="flex justify-between text-slate-600">
                <span>Subtotal</span>
                <span>${subtotal.toLocaleString()}</span>
              </div>
              {discount > 0 && (
                <div className="flex justify-between text-emerald-600 font-medium">
                  <span>Promo ({appliedPromo})</span>
                  <span>-${discount.toLocaleString()}</span>
                </div>
              )}
              <div className="flex justify-between text-slate-600">
                <span>Express Shipping</span>
                <span>{shipping === 0 ? "Free" : `$${shipping}`}</span>
              </div>
              <div className="flex justify-between text-slate-600">
                <span>Estimated Tax (8%)</span>
                <span>${tax.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-base font-extrabold text-slate-900 pt-2 border-t border-slate-200">
                <span>Total</span>
                <span>${total.toLocaleString()}</span>
              </div>
            </div>

            {step === "bag" ? (
              <button
                type="button"
                onClick={() => setStep("checkout")}
                className="w-full rounded-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3.5 text-sm shadow-lg shadow-blue-600/20 transition-all cursor-pointer"
              >
                Proceed to Checkout
              </button>
            ) : (
              <button
                type="submit"
                form="checkout-form"
                disabled={submitting}
                className="w-full rounded-full bg-slate-900 hover:bg-blue-600 disabled:opacity-60 text-white font-semibold py-3.5 text-sm transition-all cursor-pointer"
              >
                {submitting ? "Processing Order..." : `Pay $${total.toLocaleString()}`}
              </button>
            )}
          </div>
        )}
      </aside>
    </div>
  );
}
