// context/CartContext.tsx
"use client";

import React, { createContext, useContext, useState } from "react";
import { ShoppingBag, X, Plus, Minus, Trash2, CreditCard, CheckCircle2 } from "lucide-react";

declare global {
  interface Window {
    PaystackPop?: {
      setup: (options: {
        key: string;
        email: string;
        amount: number;
        currency?: string;
        ref?: string;
        metadata?: Record<string, unknown>;
        callback: (response: { reference: string }) => void;
        onClose: () => void;
      }) => { openIframe: () => void };
    };
  }
}

export interface Product {
  id: string;
  name: string;
  category: string;
  volume: string;
  price: number;
  tag?: string;
  image: string;
  description: string;
}

export interface CartItem extends Product {
  quantity: number;
}

interface CartContextType {
  cart: CartItem[];
  totalItems: number;
  subtotal: number;
  openCart: () => void;
  closeCart: () => void;
  addToCart: (product: Product) => void;
  updateQuantity: (id: string, delta: number) => void;
  removeFromCart: (id: string) => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [cartOpen, setCartOpen] = useState(false);
  const [cart, setCart] = useState<CartItem[]>([
    {
      id: "prod-niacinamide",
      name: "Rosehip & 10% Niacinamide Glow Serum",
      category: "Serums",
      volume: "30ml",
      price: 18500,
      image:
        "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=600&q=80",
      description: "Fades stubborn dark spots and brightens dull skin.",
      quantity: 1,
    },
  ]);

  const [customerEmail, setCustomerEmail] = useState("");
  const [customerName, setCustomerName] = useState("");
  const [deliveryAddress, setDeliveryAddress] = useState("");
  const [paymentSuccessRef, setPaymentSuccessRef] = useState<string | null>(null);

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const addToCart = (product: Product) => {
    setPaymentSuccessRef(null);
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
    setCartOpen(true);
  };

  const updateQuantity = (id: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.id === id ? { ...item, quantity: Math.max(0, item.quantity + delta) } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const removeFromCart = (id: string) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  const handlePaystackCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerEmail || cart.length === 0) return;

    const publicKey =
      process.env.NEXT_PUBLIC_PAYSTACK_PUBLIC_KEY ||
      "pk_test_0000000000000000000000000000000000000000";

    if (typeof window !== "undefined" && window.PaystackPop) {
      const handler = window.PaystackPop.setup({
        key: publicKey,
        email: customerEmail,
        amount: subtotal * 100,
        currency: "NGN",
        ref: `LUM-${Date.now()}`,
        metadata: {
          customer_name: customerName,
          delivery_address: deliveryAddress,
          items: cart.map((i) => `${i.name} (x${i.quantity})`).join(", "),
        },
        callback: async (response) => {
          try {
            const res = await fetch("/api/orders/verify", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                reference: response.reference,
                customerName,
                customerEmail,
                deliveryAddress,
                items: cart,
              }),
            });

            if (res.ok) {
              setPaymentSuccessRef(response.reference);
              setCart([]);
            } else {
              alert("Payment received, but order verification failed. Please contact support with ref: " + response.reference);
            }
          } catch {
            alert("Network error verifying payment. Reference: " + response.reference);
          }
        },
        onClose: () => {},
      });
      handler.openIframe();
    } else {
      alert("Paystack SDK is loading. Verify NEXT_PUBLIC_PAYSTACK_PUBLIC_KEY in .env.local.");
    }
  };

  return (
    <CartContext.Provider
      value={{
        cart,
        totalItems,
        subtotal,
        openCart: () => setCartOpen(true),
        closeCart: () => setCartOpen(false),
        addToCart,
        updateQuantity,
        removeFromCart,
      }}
    >
      {children}

      {/* Persistent Slide-Out Shopping Cart Drawer */}
      {cartOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <div
            onClick={() => setCartOpen(false)}
            className="fixed inset-0 bg-[#2D2426]/40 backdrop-blur-xs"
          />

          <div className="relative z-10 w-full max-w-md bg-white h-full shadow-2xl border-l border-[#FADADD] flex flex-col justify-between">
            <div className="p-6 border-b border-[#FADADD] flex items-center justify-between bg-[#FFF5F7]">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="w-5 h-5 text-[#E85D75]" />
                <h3 className="text-lg font-bold text-[#2D2426]">
                  Your Skincare Bag ({totalItems})
                </h3>
              </div>
              <button
                onClick={() => setCartOpen(false)}
                aria-label="Close bag"
                className="p-1.5 rounded-full hover:bg-white text-[#6E5D61] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-5">
              {paymentSuccessRef ? (
                <div className="p-6 rounded-2xl bg-[#FFF5F7] border border-[#FADADD] text-center space-y-3">
                  <CheckCircle2 className="w-12 h-12 text-[#E85D75] mx-auto" />
                  <h4 className="text-lg font-bold text-[#2D2426]">Order Confirmed!</h4>
                  <p className="text-xs text-[#6E5D61] leading-relaxed">
                    Your Paystack payment was successful. Reference:{" "}
                    <span className="font-mono font-semibold text-[#2D2426]">
                      {paymentSuccessRef}
                    </span>
                  </p>
                  <button
                    onClick={() => {
                      setPaymentSuccessRef(null);
                      setCartOpen(false);
                    }}
                    className="mt-2 px-5 py-2 rounded-full bg-[#E85D75] text-white text-xs font-semibold cursor-pointer"
                  >
                    Continue Shopping
                  </button>
                </div>
              ) : cart.length === 0 ? (
                <div className="text-center py-16 space-y-3">
                  <ShoppingBag className="w-12 h-12 text-[#FADADD] mx-auto" />
                  <p className="text-sm font-medium text-[#6E5D61]">
                    Your skincare bag is currently empty.
                  </p>
                </div>
              ) : (
                <>
                  <div className="space-y-4">
                    {cart.map((item) => (
                      <div
                        key={item.id}
                        className="flex gap-4 p-3.5 rounded-2xl bg-[#FFF5F7]/50 border border-[#FADADD]"
                      >
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-16 h-16 rounded-xl object-cover shrink-0"
                        />
                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between gap-2">
                            <h4 className="text-sm font-bold text-[#2D2426] truncate">
                              {item.name}
                            </h4>
                            <button
                              onClick={() => removeFromCart(item.id)}
                              aria-label="Remove item"
                              className="text-[#6E5D61] hover:text-[#B83B5E] cursor-pointer"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                          <p className="text-xs font-semibold text-[#B83B5E] mt-0.5">
                            ₦{(item.price * item.quantity).toLocaleString()}
                          </p>
                          <div className="flex items-center gap-2.5 mt-2">
                            <button
                              onClick={() => updateQuantity(item.id, -1)}
                              className="w-6 h-6 rounded-full bg-white border border-[#FADADD] flex items-center justify-center text-[#2D2426] cursor-pointer"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="text-xs font-bold">{item.quantity}</span>
                            <button
                              onClick={() => updateQuantity(item.id, 1)}
                              className="w-6 h-6 rounded-full bg-white border border-[#FADADD] flex items-center justify-center text-[#2D2426] cursor-pointer"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  <form
                    id="paystack-checkout-form"
                    onSubmit={handlePaystackCheckout}
                    className="pt-4 border-t border-[#FADADD] space-y-3"
                  >
                    <p className="text-xs font-bold uppercase tracking-wider text-[#2D2426]">
                      Delivery & Receipt Details
                    </p>
                    <input
                      type="text"
                      required
                      placeholder="Full Name"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#FFF5F7]/60 border border-[#FADADD] text-xs text-[#2D2426] focus:outline-none focus:border-[#E85D75]"
                    />
                    <input
                      type="email"
                      required
                      placeholder="Email Address (for Paystack receipt)"
                      value={customerEmail}
                      onChange={(e) => setCustomerEmail(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#FFF5F7]/60 border border-[#FADADD] text-xs text-[#2D2426] focus:outline-none focus:border-[#E85D75]"
                    />
                    <input
                      type="text"
                      required
                      placeholder="Delivery Address (e.g. Lekki Phase 1, Lagos)"
                      value={deliveryAddress}
                      onChange={(e) => setDeliveryAddress(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#FFF5F7]/60 border border-[#FADADD] text-xs text-[#2D2426] focus:outline-none focus:border-[#E85D75]"
                    />
                  </form>
                </>
              )}
            </div>

            {cart.length > 0 && !paymentSuccessRef && (
              <div className="p-6 border-t border-[#FADADD] bg-[#FFF5F7] space-y-4">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-[#6E5D61]">Subtotal</span>
                  <span className="text-lg font-bold text-[#2D2426]">
                    ₦{subtotal.toLocaleString()}
                  </span>
                </div>
                <button
                  type="submit"
                  form="paystack-checkout-form"
                  className="w-full py-3.5 rounded-full bg-[#E85D75] hover:bg-[#B83B5E] text-white font-semibold text-sm transition shadow-sm flex items-center justify-center gap-2 cursor-pointer"
                >
                  <CreditCard className="w-4 h-4" />
                  Pay ₦{subtotal.toLocaleString()} with Paystack
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside CartProvider");
  return ctx;
}