import { X, ShoppingBag } from "lucide-react";

function Checkout({ form, setForm, onSubmit, total, onClose, dark }) {
  const field = dark
    ? "bg-slate-800 border-slate-700 text-white"
    : "bg-white border-gray-200 text-gray-800";

  return (
    <div className="fixed inset-0 z-60 bg-black/60 flex items-center justify-center p-4">
      <div className={`w-full max-w-xl max-h-[90vh] overflow-y-auto rounded-3xl p-7 ${
        dark ? "bg-slate-900 text-white" : "bg-white text-gray-800"
      }`}>
        <div className="flex justify-between items-center mb-6">
          <div>
            <h2 className="text-2xl font-black">Checkout</h2>
            <p className="text-orange-500 text-sm">Complete your order</p>
          </div>

          <button onClick={onClose}>
            <X size={24} />
          </button>
        </div>

        <div className="bg-orange-50 text-gray-800 p-4 rounded-xl mb-6 flex justify-between items-center">
          <span className="flex items-center gap-2 font-semibold">
            <ShoppingBag size={20} /> Order Total
          </span>
          <span className="font-black text-xl text-orange-500">
            ${total.toFixed(2)}
          </span>
        </div>

        <form onSubmit={onSubmit} className="space-y-4">
          <h3 className="font-bold text-lg">Delivery Information</h3>

          <input
            required
            placeholder="Customer Name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className={`w-full border rounded-xl p-3 ${field}`}
          />

          <input
            required
            type="tel"
            placeholder="Phone Number"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            className={`w-full border rounded-xl p-3 ${field}`}
          />

          <textarea
            required
            placeholder="Delivery Address"
            value={form.address}
            onChange={(e) => setForm({ ...form, address: e.target.value })}
            className={`w-full border rounded-xl p-3 ${field}`}
            rows="3"
          />

          <label className="font-semibold block">Payment Method</label>

          <select
            value={form.payment}
            onChange={(e) => setForm({ ...form, payment: e.target.value })}
            className={`w-full border rounded-xl p-3 ${field}`}
          >
            <option>Cash on Delivery</option>
            <option>Bank Transfer</option>
          </select>

          <textarea
            placeholder="Order note (optional)"
            value={form.note}
            onChange={(e) => setForm({ ...form, note: e.target.value })}
            className={`w-full border rounded-xl p-3 ${field}`}
            rows="2"
          />

          <button
            type="submit"
            className="w-full bg-orange-500 text-white py-4 rounded-xl font-black hover:bg-orange-600"
          >
            Place Order - ${total.toFixed(2)}
          </button>
        </form>
      </div>
    </div>
  );
}

export default Checkout;