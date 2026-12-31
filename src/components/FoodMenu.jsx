import { Search, Heart, Star } from "lucide-react";

function FoodMenu({
  foods,
  categories,
  category,
  setCategory,
  search,
  setSearch,
  favorites,
  toggleFavorite,
  addToCart,
  setSelectedFood,
  getFoodRating,
  card,
  muted,
  dark,
  page
}) {
  return (
    <section id="menu" className="max-w-7xl mx-auto px-5 py-12 scroll-mt-24">

      <div className="text-center mb-10">
        <p className="text-orange-500 font-bold">
          {page === "favorites" ? "YOUR FAVORITES" : "OUR MENU"}
        </p>

        <h2 className="text-3xl md:text-4xl font-black mt-2">
          {page === "favorites" ? "My Favorite Food" : "Explore Our Delicious Food"}
        </h2>

        <p className={`${muted} mt-3`}>Find your favorite meal today.</p>
      </div>

      <div className="max-w-xl mx-auto mb-7 relative">
        <Search className={`absolute left-4 top-1/2 -translate-y-1/2 ${muted}`} />

        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search food..."
          className={`w-full border rounded-full py-3 pl-12 pr-5 outline-none ${
            dark ? "bg-slate-800 border-slate-700 text-white" : "bg-white border-gray-200"
          }`}
        />
      </div>

      {page === "home" && (
        <div className="flex flex-wrap justify-center gap-3 mb-10">
          {categories.map((item) => (
            <button
              key={item}
              onClick={() => setCategory(item)}
              className={`px-5 py-2.5 rounded-full font-semibold transition ${
                category === item
                  ? "bg-orange-500 text-white"
                  : dark
                    ? "bg-slate-800 text-slate-300"
                    : "bg-white text-gray-600"
              }`}
            >
              {item}
            </button>
          ))}
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {foods.map((food) => (
          <div
            key={food.id}
            className={`${card} border rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition`}
          >
            <div className="relative overflow-hidden">
              <button
                onClick={() => setSelectedFood(food)}
                className="block w-full"
              >
                <img
                  src={food.image}
                  alt={food.name}
                  className="w-full h-52 object-cover hover:scale-105 transition duration-300"
                />
              </button>

              <button
                onClick={() => toggleFavorite(food.id)}
                className="absolute top-3 right-3 bg-white p-2 rounded-full shadow"
              >
                <Heart
                  size={20}
                  className={
                    favorites.includes(food.id)
                      ? "fill-red-500 text-red-500"
                      : "text-gray-500"
                  }
                />
              </button>
            </div>

            <div className="p-5">
              <p className="text-xs text-orange-500 font-bold">{food.category}</p>

              <button
                onClick={() => setSelectedFood(food)}
                className="text-left"
              >
                <h3 className="font-bold text-lg mt-1 hover:text-orange-500">
                  {food.name}
                </h3>
              </button>

              <div className="flex items-center gap-1 text-yellow-500 text-sm mt-2">
                <Star size={15} fill="currentColor" />
                <span>{getFoodRating(food.id)}</span>
              </div>

              <div className="flex justify-between items-center mt-4">
                <span className="text-orange-500 text-xl font-black">
                  ${food.price.toFixed(2)}
                </span>

                <button
                  onClick={() => addToCart(food)}
                  className="bg-orange-100 text-orange-600 px-4 py-2 rounded-xl hover:bg-orange-500 hover:text-white font-semibold"
                >
                  + Add
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {foods.length === 0 && (
        <p className={`${muted} text-center py-12`}>
          {page === "favorites" ? "No favorite food yet." : "No food found."}
        </p>
      )}
    </section>
  );
}

export default FoodMenu;