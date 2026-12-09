import { NextRequest, NextResponse } from "next/server";
import { CartItem, OrderRecord } from "@/types/shop";
import { PROMO_CODES } from "@/data/products";

interface CheckoutPayload {
  customerName: string;
  email: string;
  address: string;
  city: string;
  postalCode: string;
  paymentMethod: "card" | "apple-pay" | "upi";
  promoCode?: string;
  items: CartItem[];
}

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as CheckoutPayload;

    if (!body.customerName?.trim() || !body.email?.trim() || !body.address?.trim()) {
      return NextResponse.json(
        { error: "Please fill in your name, email, and delivery address." },
        { status: 400 }
      );
    }

    if (!Array.isArray(body.items) || body.items.length === 0) {
      return NextResponse.json(
        { error: "Your shopping bag is empty." },
        { status: 400 }
      );
    }

    const subtotal = body.items.reduce(
      (sum, item) => sum + item.unitPrice * item.quantity,
      0
    );

    let discount = 0;
    const normalizedCode = body.promoCode?.trim().toUpperCase();
    if (normalizedCode && PROMO_CODES[normalizedCode]) {
      const rule = PROMO_CODES[normalizedCode];
      discount =
        rule.type === "percent"
          ? Math.round((subtotal * rule.value) / 100)
          : Math.min(rule.value, subtotal);
    }

    const discountedSubtotal = Math.max(0, subtotal - discount);
    const shipping = discountedSubtotal >= 499 || discountedSubtotal === 0 ? 0 : 15;
    const tax = Math.round(discountedSubtotal * 0.08);
    const total = discountedSubtotal + shipping + tax;

    const order: OrderRecord = {
      orderId: `VLT-${Math.random().toString(36).substring(2, 8).toUpperCase()}`,
      createdAt: new Date().toISOString(),
      customerName: body.customerName.trim(),
      email: body.email.trim(),
      address: body.address.trim(),
      city: body.city?.trim() || "San Francisco",
      postalCode: body.postalCode?.trim() || "94107",
      paymentMethod: body.paymentMethod || "card",
      items: body.items,
      subtotal,
      discount,
      shipping,
      tax,
      total,
      status: "Confirmed",
    };

    return NextResponse.json({ order }, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "Invalid checkout request payload." },
      { status: 400 }
    );
  }
}
