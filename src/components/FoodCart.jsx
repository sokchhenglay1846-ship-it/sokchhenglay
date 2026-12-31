import {
  ShoppingCart, X, Plus, Minus, Trash2, Tag
} from "lucide-react";

function FoodCart({
  show,
  setShow,
  cart,
  changeQty,
  removeItem,
  coupon,
  setCoupon,
  applyCoupon,
  couponApplied,
  subtotal,
  discount,
  total,
  setShowCheckout,
  dark
}) {
  if (!show) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/50 flex justify-end">
      <div className={`w-full max-w-lg h-full overflow-y-auto p-6 ${
        dark ? "bg-slate-900 text-white" : "bg-white text-gray-800"
      }`}>

        <div className="flex justify-between items-center mb-7">
          <h2 className="text-2xl font-black">Shopping Cart</h2>
          <button onClick={() => setShow(false)}>
            <X size={25} />
          </button>
        </div>

        {cart.length === 0 ? (
          <div className="text-center py-16">
            <ShoppingCart size={55} className="mx-auto text-orange-400 mb-4" />
            <h3 className="font-bold text-xl">Your cart is empty</h3>
            <button
              onClick={() => setShow(false)}
              className="mt-5 bg-orange-500 text-white px-6 py-3 rounded-xl"
            >
              Continue Shopping
            </button>
          </div>
        ) : (
          <>
            <div className="space-y-5">
              {cart.map((item) => (
                <div
                  key={item.id}
                  className="flex gap-4 border-b border-gray-200/20 pb-5"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-20 h-20 rounded-xl object-cover"
                  />

                  <div className="flex-1">
                    <h3 className="font-bold">{item.name}</h3>
                    <p className="text-orange-500 font-bold">
                      ${item.price.toFixed(2)}
                    </p>

                    <div className="flex items-center gap-3 mt-3">
                      <button
                        onClick={() => changeQty(item.id, -1)}
                        className="p-1 bg-gray-200 text-gray-800 rounded"
                      >
                        <Minus size={15} />
                      </button>

                      <span>{item.qty}</span>

                      <button
                        onClick={() => changeQty(item.id, 1)}
                        className="p-1 bg-gray-200 text-gray-800 rounded"
                      >
                        <Plus size={15} />
                      </button>

                      <button
                        onClick={() => removeItem(item.id)}
                        className="ml-auto text-red-500"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6">
              <label className="font-bold flex items-center gap-2 mb-2">
                <Tag size={18} /> Coupon Code
              </label>

              <div className="flex gap-2">
                <input
                  value={coupon}
                  onChange={(e) => setCoupon(e.target.value)}
                  placeholder="Enter CRAVE10"
                  className="border rounded-xl p-3 flex-1 min-w-0 text-gray-800"
                />

                <button
                  onClick={applyCoupon}
                  className="bg-orange-500 text-white px-4 rounded-xl font-bold"
                >
                  Apply
                </button>
              </div>

              {couponApplied && (
                <p className="text-green-500 text-sm mt-2">
                  10% discount applied!
                </p>
              )}
            </div>

            <div className="border-t border-gray-200/20 mt-6 pt-5">
              <div className="flex justify-between mb-2">
                <span>Subtotal</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>

              <div className="flex justify-between mb-2 text-green-500">
                <span>Discount</span>
                <span>-${discount.toFixed(2)}</span>
              </div>

              <div className="flex justify-between text-xl font-black mt-4">
                <span>Total</span>
                <span className="text-orange-500">${total.toFixed(2)}</span>
              </div>

              <button
                onClick={() => setShowCheckout(true)}
                className="w-full bg-orange-500 text-white py-4 rounded-xl font-black mt-6 hover:bg-orange-600"
              >
                Proceed to Checkout
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default FoodCart;