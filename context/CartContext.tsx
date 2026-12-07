// context/CartContext.tsx
"use client";

import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useMemo,
} from "react";
import {
  X,
  Plus,
  Minus,
  Trash2,
  ShoppingBag,
  CheckCircle2,
  Lock,
  Sparkles,
} from "lucide-react";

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

export interface CartContextType {
  items: CartItem[];
  totalItems: number;
  totalPrice: number;
  isCartOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  setIsCartOpen: React.Dispatch<React.SetStateAction<boolean>>;
  addToCart: (product: Product) => void;
  removeFromCart: (id: string) => void;
  updateQuantity: (id: string, delta: number) => void;
  clearCart: () => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

const CART_STORAGE_KEY = "lumiere_apothecary_bag_v1";

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  // Checkout customer details
  const [customerName, setCustomerName] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [deliveryAddress, setDeliveryAddress] = useState("");
  const [checkoutError, setCheckoutError] = useState<string | null>(null);
  const [isProcessingPayment, setIsProcessingPayment] = useState(false);
  const [orderSuccessRef, setOrderSuccessRef] = useState<string | null>(null);

  // Hydrate cart from localStorage
  useEffect(() => {
    try {
      const saved = localStorage.getItem(CART_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          setItems(parsed);
        }
      }
    } catch {
      // Ignore storage read errors
    } finally {
      setHydrated(true);
    }
  }, []);

  // Persist cart to localStorage
  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignore storage write errors
    }
  }, [items, hydrated]);

  const totalItems = useMemo(
    () => items.reduce((sum, item) => sum + item.quantity, 0),
    [items]
  );

  const totalPrice = useMemo(
    () => items.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [items]
  );

  const openCart = () => {
    setCheckoutError(null);
    setIsCartOpen(true);
  };

  const closeCart = () => {
    setIsCartOpen(false);
    setCheckoutError(null);
  };

  const addToCart = (product: Product) => {
    setOrderSuccessRef(null);
    setCheckoutError(null);
    setItems((prev) => {
      const existing = prev.find((i) => i.id === product.id);
      if (existing) {
        return prev.map((i) =>
          i.id === product.id ? { ...i, quantity: i.quantity + 1 } : i
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const removeFromCart = (id: string) => {
    setItems((prev) => prev.filter((i) => i.id !== id));
  };

  const updateQuantity = (id: string, delta: number) => {
    setItems((prev) =>
      prev
        .map((i) =>
          i.id === id ? { ...i, quantity: i.quantity + delta } : i
        )
        .filter((i) => i.quantity > 0)
    );
  };

  const clearCart = () => {
    setItems([]);
  };

  // Ensure Paystack inline script is loaded on demand
  const ensurePaystackScript = (): Promise<void> => {
    return new Promise((resolve, reject) => {
      if (typeof window !== "undefined" && (window as any).PaystackPop) {
        resolve();
        return;
      }

      const existing = document.querySelector(
        'script[src="https://js.paystack.co/v1/inline.js"]'
      );

      if (existing) {
        existing.addEventListener("load", () => resolve());
        existing.addEventListener("error", () =>
          reject(new Error("Could not load Paystack checkout script."))
        );
        return;
      }

      const script = document.createElement("script");
      script.src = "https://js.paystack.co/v1/inline.js";
      script.async = true;
      script.onload = () => resolve();
      script.onerror = () =>
        reject(new Error("Could not load Paystack checkout script."));
      document.body.appendChild(script);
    });
  };

  const handlePaystackCheckout = async () => {
    setCheckoutError(null);

    if (items.length === 0) {
      setCheckoutError("Your skincare bag is empty.");
      return;
    }

    if (!customerName.trim() || !customerEmail.trim() || !deliveryAddress.trim()) {
      setCheckoutError(
        "Please fill in your full name, email address, and delivery address."
      );
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(customerEmail.trim())) {
      setCheckoutError("Please enter a valid email address.");
      return;
    }

    const publicKey = process.env.NEXT_PUBLIC_PAYSTACK_PUBLIC_KEY;
    if (!publicKey) {
      setCheckoutError(
        "Paystack public key is not configured. Check NEXT_PUBLIC_PAYSTACK_PUBLIC_KEY in .env."
      );
      return;
    }

    setIsProcessingPayment(true);

    try {
      await ensurePaystackScript();

      const PaystackPop = (window as any).PaystackPop;
      if (!PaystackPop) {
        throw new Error(
          "Paystack popup was blocked or unavailable. Disable ad-blockers and try again."
        );
      }

      const reference = `LUM-${Date.now()}-${Math.floor(Math.random() * 10000)}`;
      const snapshotItems = [...items];
      const snapshotTotal = totalPrice;
      const snapshotName = customerName.trim();
      const snapshotEmail = customerEmail.trim();
      const snapshotAddress = deliveryAddress.trim();

      const handler = PaystackPop.setup({
        key: publicKey,
        email: snapshotEmail,
        amount: Math.round(snapshotTotal * 100), // Convert NGN to Kobo
        currency: "NGN",
        ref: reference,
        metadata: {
          customer_name: snapshotName,
          delivery_address: snapshotAddress,
          custom_fields: [
            {
              display_name: "Customer Name",
              variable_name: "customer_name",
              value: snapshotName,
            },
            {
              display_name: "Delivery Address",
              variable_name: "delivery_address",
              value: snapshotAddress,
            },
          ],
        },
        callback: function (response: { reference: string }) {
          fetch("/api/orders/verify", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              reference: response.reference,
              customerName: snapshotName,
              customerEmail: snapshotEmail,
              deliveryAddress: snapshotAddress,
              items: snapshotItems,
              totalAmountNaira: snapshotTotal,
            }),
          })
            .then((res) => res.json())
            .then((data) => {
              setIsProcessingPayment(false);
              if (data.success) {
                clearCart();
                setOrderSuccessRef(response.reference);
              } else {
                setCheckoutError(
                  data.error || "Payment verification failed. Contact support."
                );
              }
            })
            .catch(() => {
              setIsProcessingPayment(false);
              setCheckoutError(
                "Network error verifying your payment. Please keep your reference: " +
                  response.reference
              );
            });
        },
        onClose: function () {
          setIsProcessingPayment(false);
        },
      });

      handler.openIframe();
    } catch (err) {
      setIsProcessingPayment(false);
      setCheckoutError(
        err instanceof Error ? err.message : "Unable to start Paystack checkout."
      );
    }
  };

  return (
    <CartContext.Provider
      value={{
        items,
        totalItems,
        totalPrice,
        isCartOpen,
        openCart,
        closeCart,
        setIsCartOpen,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
      }}
    >
      {children}

      {/* Slide-Over Apothecary Bag & Paystack Checkout Drawer */}
      {isCartOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          {/* Backdrop */}
          <div
            onClick={closeCart}
            className="fixed inset-0 bg-black/45 backdrop-blur-xs transition-opacity"
          />

          {/* Drawer Panel */}
          <aside className="relative z-10 w-full max-w-md bg-white h-full shadow-2xl border-l border-[#FADADD] flex flex-col justify-between overflow-hidden">
            {/* Drawer Header */}
            <div className="px-6 py-5 bg-[#FFF5F7] border-b border-[#FADADD] flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-full bg-white border border-[#FADADD] flex items-center justify-center text-[#E85D75]">
                  <ShoppingBag className="w-4 h-4" />
                </div>
                <div>
                  <h2 className="text-base font-bold text-[#2D2426]">
                    Your Apothecary Bag
                  </h2>
                  <p className="text-[11px] text-[#6E5D61]">
                    {totalItems} {totalItems === 1 ? "formula" : "formulas"} selected
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={closeCart}
                aria-label="Close bag"
                className="w-9 h-9 rounded-full bg-white border border-[#FADADD] flex items-center justify-center text-[#2D2426] hover:text-[#E85D75] transition cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Scrollable Body */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              {orderSuccessRef ? (
                <div className="p-7 rounded-3xl bg-[#FFF5F7] border border-[#FADADD] text-center space-y-3 my-8">
                  <CheckCircle2 className="w-12 h-12 text-[#E85D75] mx-auto" />
                  <h3 className="text-xl font-bold text-[#2D2426]">
                    Order Confirmed!
                  </h3>
                  <p className="text-xs text-[#6E5D61] leading-relaxed">
                    Thank you, <span className="font-semibold">{customerName}</span>. Your
                    Paystack payment was verified and a receipt has been sent to{" "}
                    <span className="font-semibold">{customerEmail}</span>.
                  </p>
                  <p className="text-[11px] font-mono bg-white border border-[#FADADD] px-3 py-1.5 rounded-full inline-block text-[#B83B5E]">
                    Ref: {orderSuccessRef}
                  </p>
                  <div className="pt-3">
                    <button
                      type="button"
                      onClick={() => {
                        setOrderSuccessRef(null);
                        closeCart();
                      }}
                      className="px-6 py-2.5 rounded-full bg-[#E85D75] text-white text-xs font-semibold cursor-pointer"
                    >
                      Continue Shopping
                    </button>
                  </div>
                </div>
              ) : items.length === 0 ? (
                <div className="text-center py-16 space-y-3">
                  <div className="w-14 h-14 rounded-full bg-[#FFF5F7] border border-[#FADADD] flex items-center justify-center mx-auto text-[#E85D75]">
                    <Sparkles className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-bold text-[#2D2426]">
                    Your skincare bag is empty
                  </h3>
                  <p className="text-xs text-[#6E5D61] max-w-xs mx-auto">
                    Explore our dermatologist-formulated serums, cleansers, and SPF
                    essentials to start your glow routine.
                  </p>
                </div>
              ) : (
                <>
                  {/* Line Items */}
                  <div className="space-y-4">
                    {items.map((item) => (
                      <div
                        key={item.id}
                        className="flex gap-3.5 p-3.5 rounded-2xl bg-[#FFF5F7]/50 border border-[#FADADD]"
                      >
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-16 h-16 rounded-xl object-cover border border-[#FADADD] shrink-0"
                        />
                        <div className="flex-1 min-w-0">
                          <h3 className="text-xs font-bold text-[#2D2426] truncate">
                            {item.name}
                          </h3>
                          <p className="text-[11px] text-[#6E5D61] mt-0.5">
                            {item.volume} • ₦{item.price.toLocaleString()}
                          </p>

                          <div className="flex items-center justify-between mt-2.5">
                            <div className="inline-flex items-center gap-2 bg-white border border-[#FADADD] rounded-full px-2 py-0.5">
                              <button
                                type="button"
                                onClick={() => updateQuantity(item.id, -1)}
                                aria-label="Decrease quantity"
                                className="p-1 text-[#6E5D61] hover:text-[#E85D75] cursor-pointer"
                              >
                                <Minus className="w-3 h-3" />
                              </button>
                              <span className="text-xs font-bold text-[#2D2426] min-w-[16px] text-center">
                                {item.quantity}
                              </span>
                              <button
                                type="button"
                                onClick={() => updateQuantity(item.id, 1)}
                                aria-label="Increase quantity"
                                className="p-1 text-[#6E5D61] hover:text-[#E85D75] cursor-pointer"
                              >
                                <Plus className="w-3 h-3" />
                              </button>
                            </div>

                            <button
                              type="button"
                              onClick={() => removeFromCart(item.id)}
                              aria-label="Remove item"
                              className="text-[#6E5D61] hover:text-[#B83B5E] p-1 cursor-pointer"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Delivery & Customer Details */}
                  <div className="pt-4 border-t border-[#FADADD] space-y-3">
                    <p className="text-xs font-bold uppercase tracking-wider text-[#E85D75]">
                      Delivery Details
                    </p>

                    <div>
                      <label className="block text-[11px] font-semibold text-[#2D2426] mb-1">
                        Full Name
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. Tolu Adeyemi"
                        value={customerName}
                        onChange={(e) => setCustomerName(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[#FFF5F7]/60 border border-[#FADADD] text-xs text-[#2D2426] focus:outline-none focus:border-[#E85D75]"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] font-semibold text-[#2D2426] mb-1">
                        Email Address (for Receipt)
                      </label>
                      <input
                        type="email"
                        placeholder="tolu@example.com"
                        value={customerEmail}
                        onChange={(e) => setCustomerEmail(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[#FFF5F7]/60 border border-[#FADADD] text-xs text-[#2D2426] focus:outline-none focus:border-[#E85D75]"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] font-semibold text-[#2D2426] mb-1">
                        Delivery Address (Lagos / Nationwide)
                      </label>
                      <textarea
                        rows={2}
                        placeholder="House number, street, Lekki / Victoria Island / Ikeja..."
                        value={deliveryAddress}
                        onChange={(e) => setDeliveryAddress(e.target.value)}
                        className="w-full px-3.5 py-2 rounded-xl bg-[#FFF5F7]/60 border border-[#FADADD] text-xs text-[#2D2426] focus:outline-none focus:border-[#E85D75]"
                      />
                    </div>
                  </div>
                </>
              )}
            </div>

            {/* Sticky Checkout Footer */}
            {items.length > 0 && !orderSuccessRef && (
              <div className="p-6 bg-[#FFF5F7] border-t border-[#FADADD] space-y-3">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-[#6E5D61] font-medium">Order Subtotal</span>
                  <span className="text-lg font-bold text-[#B83B5E]">
                    ₦{totalPrice.toLocaleString()}
                  </span>
                </div>

                {checkoutError && (
                  <p className="text-xs font-medium text-[#B83B5E] bg-white border border-[#FADADD] px-3.5 py-2.5 rounded-xl">
                    {checkoutError}
                  </p>
                )}

                <button
                  type="button"
                  disabled={isProcessingPayment}
                  onClick={handlePaystackCheckout}
                  className="w-full py-3.5 rounded-full bg-[#E85D75] hover:bg-[#B83B5E] disabled:opacity-60 text-white font-semibold text-sm transition shadow-sm flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Lock className="w-4 h-4" />
                  {isProcessingPayment
                    ? "Connecting to Paystack..."
                    : `Pay ₦${totalPrice.toLocaleString()} with Paystack`}
                </button>
              </div>
            )}
          </aside>
        </div>
      )}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error("useCart must be used inside CartProvider");
  }
  return ctx;
}