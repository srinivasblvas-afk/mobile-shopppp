"use client";

import React, { useEffect, useMemo, useState } from "react";
import {
  ArrowUpDown,
  Check,
  Heart,
  Home,
  Package,
  Scale,
  Search,
  ShoppingBag,
  Smartphone,
  Sparkles,
  Zap,
} from "lucide-react";
import { CATEGORIES, PRODUCTS } from "@/data/products";
import { CartItem, ColorVariant, OrderRecord, Product, ProductCategory } from "@/types/shop";
import { ProductCard } from "./ProductCard";
import { ProductDetailModal } from "./ProductDetailModal";
import { CartDrawer } from "./CartDrawer";
import { CompareModal } from "./CompareModal";
import { DeviceIllustration } from "./DeviceIllustration";

type ActiveTab = "shop" | "saved" | "orders";
type SortOption = "featured" | "price-asc" | "price-desc" | "rating";

export function MobileShopApp() {
  const [activeTab, setActiveTab] = useState<ActiveTab>("shop");
  const [category, setCategory] = useState<ProductCategory>("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState<SortOption>("featured");

  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [orders, setOrders] = useState<OrderRecord[]>([]);
  const [compareIds, setCompareIds] = useState<string[]>([]);
  const [hydrated, setHydrated] = useState(false);

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCompareOpen, setIsCompareOpen] = useState(false);
  const [detailState, setDetailState] = useState<{ product: Product; colorIdx: number } | null>(
    null
  );
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Hydrate persisted state
  useEffect(() => {
    try {
      const savedCart = localStorage.getItem("volt_cart");
      const savedWishlist = localStorage.getItem("volt_wishlist");
      const savedOrders = localStorage.getItem("volt_orders");
      if (savedCart) setCart(JSON.parse(savedCart));
      if (savedWishlist) setWishlist(JSON.parse(savedWishlist));
      if (savedOrders) setOrders(JSON.parse(savedOrders));
    } catch {
      // Ignore malformed storage
    } finally {
      setHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    localStorage.setItem("volt_cart", JSON.stringify(cart));
  }, [cart, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    localStorage.setItem("volt_wishlist", JSON.stringify(wishlist));
  }, [wishlist, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    localStorage.setItem("volt_orders", JSON.stringify(orders));
  }, [orders, hydrated]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 2200);
  };

  const addToCart = (
    product: Product,
    color: ColorVariant,
    storage: string,
    unitPrice: number
  ) => {
    const key = `${product.id}::${color.name}::${storage}`;
    setCart((prev) => {
      const existing = prev.find((item) => item.key === key);
      if (existing) {
        return prev.map((item) =>
          item.key === key ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [
        ...prev,
        {
          key,
          productId: product.id,
          name: product.name,
          brand: product.brand,
          shape: product.shape,
          color,
          storage,
          unitPrice,
          quantity: 1,
        },
      ];
    });
    showToast(`Added ${product.name} to bag`);
  };

  const updateCartQty = (key: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.key === key ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const removeCartItem = (key: string) => {
    setCart((prev) => prev.filter((item) => item.key !== key));
  };

  const toggleWishlist = (id: string) => {
    setWishlist((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const toggleCompare = (id: string) => {
    setCompareIds((prev) => {
      if (prev.includes(id)) return prev.filter((item) => item !== id);
      if (prev.length >= 2) {
        showToast("Comparing latest 2 selected devices");
        return [prev[1], id];
      }
      return [...prev, id];
    });
  };

  const handleOrderSuccess = (order: OrderRecord) => {
    setOrders((prev) => [order, ...prev]);
    setCart([]);
  };

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = PRODUCTS.filter((p) => {
      const matchesCat = category === "All" || p.category === category;
      const matchesQuery =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q) ||
        p.tagline.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });

    switch (sortBy) {
      case "price-asc":
        return [...list].sort((a, b) => a.basePrice - b.basePrice);
      case "price-desc":
        return [...list].sort((a, b) => b.basePrice - a.basePrice);
      case "rating":
        return [...list].sort((a, b) => b.rating - a.rating);
      default:
        return list;
    }
  }, [category, searchQuery, sortBy]);

  const savedProducts = useMemo(
    () => PRODUCTS.filter((p) => wishlist.includes(p.id)),
    [wishlist]
  );

  const comparedProducts = useMemo(
    () => PRODUCTS.filter((p) => compareIds.includes(p.id)),
    [compareIds]
  );

  const totalBagCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const heroProduct = PRODUCTS[0];

  return (
    <div className="min-h-screen flex flex-col pb-24 md:pb-12">
      {/* Top Sticky Header */}
      <header className="sticky top-0 z-40 bg-white/85 backdrop-blur-xl border-b border-slate-200/80">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
          {/* Brand */}
          <button
            type="button"
            onClick={() => {
              setActiveTab("shop");
              setCategory("All");
              setSearchQuery("");
            }}
            className="flex items-center gap-2 shrink-0 cursor-pointer"
          >
            <div className="w-9 h-9 rounded-2xl bg-slate-900 text-white flex items-center justify-center shadow-sm">
              <Zap className="w-4 h-4 fill-blue-400 text-blue-400" />
            </div>
            <div className="text-left">
              <span className="text-base font-black tracking-tight text-slate-900 block leading-none">
                VOLT<span className="text-blue-600">.</span>
              </span>
              <span className="text-[10px] font-medium text-slate-400 tracking-wide uppercase">
                Mobile Store
              </span>
            </div>
          </button>

          {/* Search Input (Desktop & Mobile expandable) */}
          <div className="flex-1 max-w-md relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                if (activeTab !== "shop") setActiveTab("shop");
              }}
              placeholder="Search phones, foldables, earbuds..."
              className="w-full rounded-full bg-slate-100 border border-transparent focus:border-blue-600 focus:bg-white pl-10 pr-4 py-2 text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none transition-all"
            />
          </div>

          {/* Desktop Navigation & Actions */}
          <div className="flex items-center gap-2">
            <nav className="hidden md:flex items-center gap-1 mr-2">
              <button
                type="button"
                onClick={() => setActiveTab("shop")}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors ${
                  activeTab === "shop"
                    ? "bg-slate-900 text-white"
                    : "text-slate-600 hover:bg-slate-100"
                }`}
              >
                Catalog
              </button>
              <button
                type="button"
                onClick={() => setActiveTab("saved")}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors ${
                  activeTab === "saved"
                    ? "bg-slate-900 text-white"
                    : "text-slate-600 hover:bg-slate-100"
                }`}
              >
                Saved ({wishlist.length})
              </button>
              <button
                type="button"
                onClick={() => setActiveTab("orders")}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors ${
                  activeTab === "orders"
                    ? "bg-slate-900 text-white"
                    : "text-slate-600 hover:bg-slate-100"
                }`}
              >
                Orders ({orders.length})
              </button>
            </nav>

            {compareIds.length > 0 && (
              <button
                type="button"
                onClick={() => setIsCompareOpen(true)}
                className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 text-blue-700 border border-blue-200 px-3 py-2 text-xs font-semibold hover:bg-blue-100 transition-colors"
              >
                <Scale className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Compare</span> ({compareIds.length})
              </button>
            )}

            <button
              type="button"
              onClick={() => setIsCartOpen(true)}
              className="relative inline-flex items-center gap-2 rounded-full bg-slate-900 hover:bg-blue-600 text-white px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer"
              aria-label="Open shopping bag"
            >
              <ShoppingBag className="w-4 h-4" />
              <span className="hidden sm:inline">Bag</span>
              {totalBagCount > 0 && (
                <span className="inline-flex items-center justify-center min-w-[18px] h-[18px] px-1 rounded-full bg-blue-500 text-[10px] font-bold text-white">
                  {totalBagCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 pt-5 space-y-6">
        {activeTab === "shop" && (
          <>
            {/* Hero Spotlight */}
            {!searchQuery && category === "All" && (
              <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-950 via-slate-900 to-blue-950 text-white p-6 sm:p-8 shadow-xl">
                <div className="relative z-10 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                  <div className="md:col-span-7 space-y-3.5">
                    <div className="inline-flex items-center gap-1.5 rounded-full bg-white/10 border border-white/15 px-3 py-1 text-[11px] font-semibold text-blue-200">
                      <Sparkles className="w-3.5 h-3.5 text-blue-400" />
                      2026 Flagship Drop · Use code VOLT10 for 10% off
                    </div>
                    <h1 className="text-2xl sm:text-4xl font-black tracking-tight leading-tight">
                      {heroProduct.name}.
                      <span className="block text-blue-400">Titanium. Reinvented.</span>
                    </h1>
                    <p className="text-xs sm:text-sm text-slate-300 max-w-lg leading-relaxed">
                      {heroProduct.tagline} Free express shipping on orders over $499 with instant trade-in ready checkout.
                    </p>
                    <div className="flex flex-wrap items-center gap-3 pt-1">
                      <button
                        type="button"
                        onClick={() => setDetailState({ product: heroProduct, colorIdx: 0 })}
                        className="rounded-full bg-blue-600 hover:bg-blue-500 text-white px-5 py-2.5 text-xs sm:text-sm font-semibold shadow-lg shadow-blue-600/30 transition-all cursor-pointer"
                      >
                        Configure & Buy · ${heroProduct.basePrice}
                      </button>
                      <button
                        type="button"
                        onClick={() => setCategory("Foldables")}
                        className="rounded-full bg-white/10 hover:bg-white/20 text-white px-5 py-2.5 text-xs sm:text-sm font-semibold transition-all cursor-pointer"
                      >
                        Explore Foldables
                      </button>
                    </div>
                  </div>

                  <div className="md:col-span-5 flex items-center justify-center">
                    <div className="relative flex items-center justify-center">
                      <div className="absolute w-44 h-44 rounded-full bg-blue-500/20 blur-2xl" />
                      <DeviceIllustration
                        shape="pro-phone"
                        primaryHex={heroProduct.colors[0].hex}
                        accentHex={heroProduct.colors[0].accentHex}
                        className="relative w-36 h-36 sm:w-44 sm:h-44 drop-shadow-2xl"
                      />
                    </div>
                  </div>
                </div>
              </section>
            )}

            {/* Category Filter Pills & Sort */}
            <section className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
                {CATEGORIES.map((cat) => {
                  const active = category === cat.label;
                  return (
                    <button
                      key={cat.label}
                      type="button"
                      onClick={() => setCategory(cat.label)}
                      className={`shrink-0 rounded-full px-4 py-2 text-xs font-semibold transition-all cursor-pointer ${
                        active
                          ? "bg-slate-900 text-white shadow-sm"
                          : "bg-white text-slate-600 border border-slate-200 hover:border-slate-300"
                      }`}
                    >
                      {cat.label}
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center justify-between sm:justify-end gap-2">
                <span className="text-xs text-slate-500">
                  {filteredProducts.length} {filteredProducts.length === 1 ? "device" : "devices"}
                </span>
                <div className="inline-flex items-center gap-1.5 rounded-full bg-white border border-slate-200 px-3 py-1.5 text-xs">
                  <ArrowUpDown className="w-3.5 h-3.5 text-slate-400" />
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value as SortOption)}
                    aria-label="Sort products"
                    className="bg-transparent font-medium text-slate-700 focus:outline-none cursor-pointer"
                  >
                    <option value="featured">Featured</option>
                    <option value="price-asc">Price: Low to High</option>
                    <option value="price-desc">Price: High to Low</option>
                    <option value="rating">Top Rated</option>
                  </select>
                </div>
              </div>
            </section>

            {/* Product Grid */}
            {filteredProducts.length === 0 ? (
              <div className="rounded-3xl bg-white border border-slate-200 p-12 text-center space-y-3">
                <Smartphone className="w-10 h-10 text-slate-300 mx-auto" />
                <h3 className="text-base font-bold text-slate-900">No matching devices found</h3>
                <p className="text-xs text-slate-500">
                  Try clearing your search or switching back to all categories.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setCategory("All");
                    setSearchQuery("");
                  }}
                  className="rounded-full bg-slate-900 text-white px-5 py-2 text-xs font-semibold"
                >
                  Reset Filters
                </button>
              </div>
            ) : (
              <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
                {filteredProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    isWishlisted={wishlist.includes(product.id)}
                    isCompared={compareIds.includes(product.id)}
                    onToggleWishlist={toggleWishlist}
                    onToggleCompare={toggleCompare}
                    onOpenDetail={(prod, idx) =>
                      setDetailState({ product: prod, colorIdx: idx })
                    }
                    onQuickAdd={addToCart}
                  />
                ))}
              </section>
            )}
          </>
        )}

        {/* Saved / Wishlist Tab */}
        {activeTab === "saved" && (
          <section className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-xl font-extrabold text-slate-900">Saved Devices</h1>
                <p className="text-xs text-slate-500">
                  Your curated shortlist ready whenever you want to upgrade
                </p>
              </div>
            </div>

            {savedProducts.length === 0 ? (
              <div className="rounded-3xl bg-white border border-slate-200 p-12 text-center space-y-3">
                <Heart className="w-10 h-10 text-slate-300 mx-auto" />
                <h3 className="text-base font-bold text-slate-900">No saved items yet</h3>
                <p className="text-xs text-slate-500">
                  Tap the heart icon on any phone or accessory to bookmark it here.
                </p>
                <button
                  type="button"
                  onClick={() => setActiveTab("shop")}
                  className="rounded-full bg-slate-900 text-white px-5 py-2 text-xs font-semibold"
                >
                  Browse Catalog
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {savedProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    isWishlisted={true}
                    isCompared={compareIds.includes(product.id)}
                    onToggleWishlist={toggleWishlist}
                    onToggleCompare={toggleCompare}
                    onOpenDetail={(prod, idx) =>
                      setDetailState({ product: prod, colorIdx: idx })
                    }
                    onQuickAdd={addToCart}
                  />
                ))}
              </div>
            )}
          </section>
        )}

        {/* Orders History Tab */}
        {activeTab === "orders" && (
          <section className="space-y-4">
            <div>
              <h1 className="text-xl font-extrabold text-slate-900">Order History</h1>
              <p className="text-xs text-slate-500">
                Track recent device orders placed from this device
              </p>
            </div>

            {orders.length === 0 ? (
              <div className="rounded-3xl bg-white border border-slate-200 p-12 text-center space-y-3">
                <Package className="w-10 h-10 text-slate-300 mx-auto" />
                <h3 className="text-base font-bold text-slate-900">No orders placed yet</h3>
                <p className="text-xs text-slate-500">
                  Complete checkout in your bag to see live order confirmations here.
                </p>
                <button
                  type="button"
                  onClick={() => setActiveTab("shop")}
                  className="rounded-full bg-slate-900 text-white px-5 py-2 text-xs font-semibold"
                >
                  Start Shopping
                </button>
              </div>
            ) : (
              <div className="space-y-3">
                {orders.map((order) => (
                  <div
                    key={order.orderId}
                    className="rounded-2xl bg-white border border-slate-200 p-4 sm:p-5 space-y-3"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-100">
                      <div>
                        <span className="font-mono text-xs font-bold text-slate-900">
                          {order.orderId}
                        </span>
                        <p className="text-[11px] text-slate-400">
                          {new Date(order.createdAt).toLocaleString()}
                        </p>
                      </div>
                      <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 text-emerald-700 px-3 py-1 text-xs font-semibold">
                        <Check className="w-3.5 h-3.5" />
                        {order.status}
                      </span>
                    </div>

                    <div className="space-y-2">
                      {order.items.map((item) => (
                        <div key={item.key} className="flex justify-between text-xs">
                          <span className="text-slate-700">
                            {item.quantity}x <strong>{item.name}</strong> ({item.color.name},{" "}
                            {item.storage})
                          </span>
                          <span className="font-semibold text-slate-900">
                            ${(item.unitPrice * item.quantity).toLocaleString()}
                          </span>
                        </div>
                      ))}
                    </div>

                    <div className="flex items-center justify-between pt-2 border-t border-slate-100 text-sm">
                      <span className="text-xs text-slate-500">
                        Ship to {order.address}, {order.city}
                      </span>
                      <span className="font-extrabold text-slate-900">
                        Total: ${order.total.toLocaleString()}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>
        )}
      </main>

      {/* Mobile Bottom Tab Bar */}
      <nav
        aria-label="Mobile bottom navigation"
        className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-white/95 backdrop-blur-lg border-t border-slate-200 px-4 py-2 flex items-center justify-around"
      >
        <button
          type="button"
          onClick={() => setActiveTab("shop")}
          className={`flex flex-col items-center gap-0.5 text-[11px] font-semibold ${
            activeTab === "shop" ? "text-blue-600" : "text-slate-500"
          }`}
        >
          <Home className="w-5 h-5" />
          Shop
        </button>

        <button
          type="button"
          onClick={() => setActiveTab("saved")}
          className={`relative flex flex-col items-center gap-0.5 text-[11px] font-semibold ${
            activeTab === "saved" ? "text-blue-600" : "text-slate-500"
          }`}
        >
          <Heart className="w-5 h-5" />
          Saved
          {wishlist.length > 0 && (
            <span className="absolute -top-1 -right-2 min-w-[16px] h-4 px-1 rounded-full bg-rose-500 text-white text-[10px] flex items-center justify-center">
              {wishlist.length}
            </span>
          )}
        </button>

        <button
          type="button"
          onClick={() => setIsCartOpen(true)}
          className="relative flex flex-col items-center gap-0.5 text-[11px] font-semibold text-slate-500"
        >
          <ShoppingBag className="w-5 h-5" />
          Bag
          {totalBagCount > 0 && (
            <span className="absolute -top-1 -right-2 min-w-[16px] h-4 px-1 rounded-full bg-blue-600 text-white text-[10px] flex items-center justify-center">
              {totalBagCount}
            </span>
          )}
        </button>

        <button
          type="button"
          onClick={() => setActiveTab("orders")}
          className={`flex flex-col items-center gap-0.5 text-[11px] font-semibold ${
            activeTab === "orders" ? "text-blue-600" : "text-slate-500"
          }`}
        >
          <Package className="w-5 h-5" />
          Orders
        </button>
      </nav>

      {/* Toast Feedback */}
      {toastMessage && (
        <div className="fixed bottom-20 md:bottom-6 left-1/2 -translate-x-1/2 z-50 rounded-full bg-slate-900 text-white px-4 py-2 text-xs font-semibold shadow-xl flex items-center gap-2">
          <Check className="w-3.5 h-3.5 text-emerald-400" />
          {toastMessage}
        </div>
      )}

      {/* Modals & Drawers */}
      {detailState && (
        <ProductDetailModal
          product={detailState.product}
          initialColorIdx={detailState.colorIdx}
          isWishlisted={wishlist.includes(detailState.product.id)}
          onToggleWishlist={toggleWishlist}
          onClose={() => setDetailState(null)}
          onAddToCart={addToCart}
        />
      )}

      {isCompareOpen && (
        <CompareModal
          products={comparedProducts}
          onClose={() => setIsCompareOpen(false)}
          onRemove={(id) => {
            const next = compareIds.filter((item) => item !== id);
            setCompareIds(next);
            if (next.length === 0) setIsCompareOpen(false);
          }}
        />
      )}

      <CartDrawer
        isOpen={isCartOpen}
        items={cart}
        onClose={() => setIsCartOpen(false)}
        onUpdateQty={updateCartQty}
        onRemoveItem={removeCartItem}
        onOrderSuccess={handleOrderSuccess}
      />
    </div>
  );
}
