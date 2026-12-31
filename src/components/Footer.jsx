import { Utensils, Heart } from "lucide-react";

function Footer({ dark }) {
  return (
    <footer className={`mt-16 py-10 ${
      dark ? "bg-slate-900 text-white" : "bg-white text-gray-800"
    }`}>
      <div className="max-w-7xl mx-auto px-5">

        <div className="grid md:grid-cols-3 gap-8 text-center md:text-left">
          <div>
            <h2 className="text-2xl font-black flex items-center justify-center md:justify-start gap-2">
              <Utensils className="text-orange-500" />
              Crave<span className="text-orange-500">Food.</span>
            </h2>
            <p className="text-gray-500 mt-3">
              Fresh Food. Happy Moments.
            </p>
          </div>

          <div>
            <h3 className="font-bold text-lg">Our Services</h3>
            <p className="text-gray-500 mt-3">Fresh Food</p>
            <p className="text-gray-500 mt-2">Fast Delivery</p>
            <p className="text-gray-500 mt-2">Quality Service</p>
          </div>

          <div>
            <h3 className="font-bold text-lg">Contact</h3>
            <p className="text-gray-500 mt-3">Email: support@cravefood.com</p>
            <p className="text-gray-500 mt-2">Phone: +855 12 345 678</p>
            <p className="text-gray-500 mt-2">Cambodia</p>
          </div>
        </div>

        <div className="border-t border-gray-200/30 mt-8 pt-6 text-center">
          <p className="text-gray-500 text-sm flex justify-center items-center gap-1">
            © 2026 Crave Food. Made with
            <Heart size={14} className="text-red-500 fill-red-500" />
            All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;