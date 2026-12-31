import { CheckCircle, Package, ArrowRight } from "lucide-react";

function OrderSuccess({ order, setPage, setSuccessOrder }) {
  if (!order) return null;

  return (
    <section className="max-w-2xl mx-auto px-5 py-20">
      <div className="bg-white rounded-3xl shadow-xl p-8 md:p-12 text-center text-gray-800">

        <div className="w-20 h-20 bg-green-100 text-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
          <CheckCircle size={48} />
        </div>

        <h1 className="text-3xl font-black">Order Successful!</h1>

        <p className="text-gray-500 mt-3">
          Thank you for ordering from Crave Food.
        </p>

        <div className="bg-orange-50 rounded-2xl p-5 mt-8 text-left space-y-3">
          <div className="flex justify-between">
            <span className="text-gray-500">Order ID</span>
            <span className="font-bold">{order.id}</span>
          </div>

          <div className="flex justify-between">
            <span className="text-gray-500">Customer</span>
            <span className="font-bold">{order.customer}</span>
          </div>

          <div className="flex justify-between">
            <span className="text-gray-500">Payment</span>
            <span className="font-bold">{order.payment}</span>
          </div>

          <div className="flex justify-between border-t pt-3">
            <span className="font-bold">Total</span>
            <span className="font-black text-orange-500 text-xl">
              ${(order.total ?? 0).toFixed(2)}
            </span>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 mt-8">
          <button
            onClick={() => {
              setSuccessOrder(null);
              setPage("orders");
            }}
            className="flex-1 bg-orange-500 text-white px-5 py-3 rounded-xl font-bold flex justify-center items-center gap-2"
          >
            <Package size={19} /> View My Orders
          </button>

          <button
            onClick={() => {
              setSuccessOrder(null);
              setPage("home");
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            className="flex-1 border border-orange-500 text-orange-500 px-5 py-3 rounded-xl font-bold flex justify-center items-center gap-2"
          >
            Continue Shopping <ArrowRight size={19} />
          </button>
        </div>
      </div>
    </section>
  );
}

export default OrderSuccess;