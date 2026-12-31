import { ChevronRight } from "lucide-react";

function Hero({ dark, goToMenu }) {
  return (
    <section className="max-w-7xl mx-auto px-5 py-12 md:py-20 grid md:grid-cols-2 gap-10 items-center">
      <div>
        <span className="inline-block bg-orange-100 text-orange-600 px-4 py-2 rounded-full text-sm font-bold mb-5">
          Delicious Food, Delivered Fresh
        </span>

        <h1 className="text-4xl md:text-6xl font-black leading-tight">
          Enjoy Your Favorite
          <span className="text-orange-500"> Food</span> Every Day.
        </h1>

        <p className={`mt-6 text-lg leading-8 ${
          dark ? "text-slate-400" : "text-gray-500"
        }`}>
          Discover delicious meals made with fresh ingredients.
          Order your favorite food and enjoy every bite.
        </p>

        <button
          onClick={goToMenu}
          className="mt-8 bg-orange-500 text-white px-8 py-4 rounded-full font-bold hover:bg-orange-600"
        >
          Explore Menu <ChevronRight className="inline" size={20} />
        </button>
      </div>

      <div className="relative">
        <img
          src="https://images.unsplash.com/photo-1547592180-85f173990554?w=1000"
          alt="Delicious food"
          className="w-full h-80 md:h-112.5 object-cover rounded-[35px] shadow-xl"
        />

        <div className={`absolute bottom-5 left-5 ${
          dark ? "bg-slate-900 text-white" : "bg-white text-gray-800"
        } border rounded-2xl p-4 shadow-lg`}>
          <p className="font-bold">Fresh & Delicious</p>
          <p className="text-orange-500 text-sm">Made with love</p>
        </div>
      </div>
    </section>
  );
}

export default Hero;