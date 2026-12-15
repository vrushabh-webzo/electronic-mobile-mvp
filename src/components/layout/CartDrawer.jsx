import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { useAppDispatch, useAppSelector } from '@/app/hooks';
import { setCartDrawerOpen } from '@/features/ui/uiSlice';
import {
  removeFromCart,
  selectCartItems,
  selectCartSummary,
  updateQuantity,
} from '@/features/cart/cartSlice';
import { formatINR } from '@/utils/formatters';

export default function CartDrawer() {
  const dispatch = useAppDispatch();
  const isOpen = useAppSelector((s) => s.ui.cartDrawerOpen);
  const items = useAppSelector(selectCartItems);
  const summary = useAppSelector(selectCartSummary);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 bg-charcoal/40 backdrop-blur-sm"
          onClick={() => dispatch(setCartDrawerOpen(false))}
        >
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-label="Shopping Bag"
            className="ml-auto flex h-full w-full max-w-md flex-col bg-ivory shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-paleGray px-6 py-5">
              <div>
                <p className="label-micro">Your Selection</p>
                <h2 className="font-serif text-2xl text-charcoal">Shopping Bag</h2>
              </div>
              <button
                type="button"
                onClick={() => dispatch(setCartDrawerOpen(false))}
                aria-label="Close bag"
                className="rounded-full p-2 text-charcoal transition hover:bg-paleGray"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto px-6 py-5">
              {items.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full border border-paleGray bg-white text-muted">
                    <ShoppingBag className="h-6 w-6 stroke-[1.5]" />
                  </div>
                  <p className="mt-5 font-serif text-xl text-charcoal">Your bag is empty</p>
                  <p className="mt-2 max-w-xs text-xs text-muted">
                    Explore our curated flagship smartphones and precision-crafted accessories.
                  </p>
                  <Link
                    to="/shop"
                    onClick={() => dispatch(setCartDrawerOpen(false))}
                    className="btn-pill mt-6"
                  >
                    Explore Phones <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              ) : (
                <ul className="space-y-4">
                  {items.map((item) => (
                    <li
                      key={item.key}
                      className="flex gap-4 rounded-[20px] border border-paleGray bg-white p-3.5"
                    >
                      <img
                        src={item.image}
                        alt={item.name}
                        className="h-20 w-20 shrink-0 rounded-xl object-cover"
                      />
                      <div className="flex min-w-0 flex-1 flex-col justify-between">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <p className="label-micro text-[10px]">{item.brand}</p>
                            <p className="truncate font-serif text-base text-charcoal">
                              {item.name}
                            </p>
                            {(item.color || item.storage) && (
                              <p className="mt-0.5 text-[11px] text-muted">
                                {[item.color, item.storage].filter(Boolean).join(' · ')}
                              </p>
                            )}
                          </div>
                          <button
                            type="button"
                            onClick={() => dispatch(removeFromCart(item.key))}
                            aria-label={`Remove ${item.name}`}
                            className="text-muted transition hover:text-charcoal"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>

                        <div className="mt-3 flex items-center justify-between">
                          <div className="flex items-center gap-2 rounded-full border border-paleGray px-2 py-1">
                            <button
                              type="button"
                              onClick={() =>
                                dispatch(
                                  updateQuantity({ key: item.key, quantity: item.quantity - 1 })
                                )
                              }
                              aria-label="Decrease quantity"
                              className="p-0.5 text-charcoal hover:opacity-70"
                            >
                              <Minus className="h-3 w-3" />
                            </button>
                            <span className="w-5 text-center text-xs font-medium tabular-nums">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() =>
                                dispatch(
                                  updateQuantity({ key: item.key, quantity: item.quantity + 1 })
                                )
                              }
                              aria-label="Increase quantity"
                              className="p-0.5 text-charcoal hover:opacity-70"
                            >
                              <Plus className="h-3 w-3" />
                            </button>
                          </div>
                          <span className="text-sm font-medium text-charcoal">
                            {formatINR(item.price * item.quantity)}
                          </span>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div className="border-t border-paleGray bg-white px-6 py-5">
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between text-muted">
                    <span>Subtotal</span>
                    <span>{formatINR(summary.subtotal)}</span>
                  </div>
                  {summary.exchangeCredit > 0 && (
                    <div className="flex justify-between text-emerald-700">
                      <span>Exchange Credit</span>
                      <span>− {formatINR(summary.exchangeCredit)}</span>
                    </div>
                  )}
                  <div className="flex justify-between border-t border-paleGray pt-2 font-medium text-charcoal">
                    <span>Estimated Total</span>
                    <span>{formatINR(summary.total)}</span>
                  </div>
                </div>
                <Link
                  to="/cart"
                  onClick={() => dispatch(setCartDrawerOpen(false))}
                  className="btn-pill mt-4 w-full"
                >
                  Proceed to Checkout <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            )}
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
