import { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import FoodMenu from "./components/FoodMenu";
import FoodCart from "./components/FoodCart";
import Checkout from "./components/Checkout";
import OrderSuccess from "./components/OrderSuccess";
import Footer from "./components/Footer";
import { CheckCircle } from "lucide-react";

const foods = [
  {
    id: 1,
    name: "Classic Burger",
    price: 5.99,
    category: "Fast Food",
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800",
    description: "Juicy beef burger with fresh lettuce, tomato and cheese."
  },
  {
    id: 2,
    name: "Italian Pizza",
    price: 9.99,
    category: "Fast Food",
    image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=800",
    description: "Italian pizza with mozzarella cheese and fresh toppings."
  },
  {
    id: 3,
    name: "Fresh Salad",
    price: 4.50,
    category: "Healthy",
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=800",
    description: "Fresh vegetables, avocado and homemade dressing."
  },
  {
    id: 4,
    name: "Grilled Chicken",
    price: 7.99,
    category: "Main Food",
    image: "https://images.unsplash.com/photo-1532550907401-a500c9a57435?w=800",
    description: "Tender grilled chicken with fresh vegetables."
  },
  {
    id: 5,
    name: "Asian Noodles",
    price: 3.50,
    category: "Main Food",
    image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=800",
    description: "Asian noodles with vegetables and delicious sauce."
  },
  {
    id: 6,
    name: "Hot Coffee",
    price: 2.00,
    category: "Drinks",
    image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=800",
    description: "Freshly brewed coffee with a rich aroma."
  },
  {
    id: 7,
    name: "Strawberry Cake",
    price: 4.99,
    category: "Dessert",
    image: "https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?w=800",
    description: "Delicious cake topped with fresh strawberries."
  },
  {
    id: 8,
    name: "Fresh Juice",
    price: 2.50,
    category: "Drinks",
    image: "https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=800",
    description: "Refreshing juice made with fresh fruits."
  }
];

const readStorage = (key, fallback) => {
  try {
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) : fallback;
  } catch {
    return fallback;
  }
};

function App() {
  const [cart, setCart] = useState(() => readStorage("crave_cart", []));
  const [orders, setOrders] = useState(() => readStorage("crave_orders", []));
  const [favorites, setFavorites] = useState(() => readStorage("crave_favorites", []));
  const [reviews, setReviews] = useState(() => readStorage("crave_reviews", []));
  const [users, setUsers] = useState(() => readStorage("crave_users", []));
  const [currentUser, setCurrentUser] = useState(() => readStorage("crave_user", null));
  const [dark, setDark] = useState(() => readStorage("crave_dark", false));

  const [page, setPage] = useState("home");
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [selectedFood, setSelectedFood] = useState(null);

  const [showCart, setShowCart] = useState(false);
  const [showCheckout, setShowCheckout] = useState(false);
  const [successOrder, setSuccessOrder] = useState(null);

  const [message, setMessage] = useState("");

  const [coupon, setCoupon] = useState("");
  const [couponApplied, setCouponApplied] = useState(false);

  const [authType, setAuthType] = useState("login");
  const [showAuth, setShowAuth] = useState(false);

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: ""
  });

  const [checkoutForm, setCheckoutForm] = useState({
    name: "",
    phone: "",
    address: "",
    payment: "Cash on Delivery",
    note: ""
  });

  const [reviewForm, setReviewForm] = useState({
    rating: 5,
    comment: ""
  });

  useEffect(() => {
    localStorage.setItem("crave_cart", JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem("crave_orders", JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    localStorage.setItem("crave_favorites", JSON.stringify(favorites));
  }, [favorites]);

  useEffect(() => {
    localStorage.setItem("crave_reviews", JSON.stringify(reviews));
  }, [reviews]);

  useEffect(() => {
    localStorage.setItem("crave_users", JSON.stringify(users));
  }, [users]);

  useEffect(() => {
    localStorage.setItem("crave_user", JSON.stringify(currentUser));
  }, [currentUser]);

  useEffect(() => {
    localStorage.setItem("crave_dark", JSON.stringify(dark));
  }, [dark]);

  const notify = (text) => {
    setMessage(text);
    setTimeout(() => setMessage(""), 2500);
  };

  const cartCount = cart.reduce((sum, item) => sum + item.qty, 0);
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const discount = couponApplied ? subtotal * 0.1 : 0;
  const total = subtotal - discount;

  const addToCart = (food) => {
    setCart((previous) => {
      const existing = previous.find((item) => item.id === food.id);

      if (existing) {
        return previous.map((item) =>
          item.id === food.id ? { ...item, qty: item.qty + 1 } : item
        );
      }

      return [...previous, { ...food, qty: 1 }];
    });

    notify(`${food.name} added to cart!`);
  };

  const changeQty = (id, amount) => {
    setCart((previous) =>
      previous
        .map((item) =>
          item.id === id ? { ...item, qty: item.qty + amount } : item
        )
        .filter((item) => item.qty > 0)
    );
  };

  const removeItem = (id) => {
    setCart((previous) => previous.filter((item) => item.id !== id));
  };

  const toggleFavorite = (id) => {
    setFavorites((previous) =>
      previous.includes(id)
        ? previous.filter((item) => item !== id)
        : [...previous, id]
    );
  };

  const handleAuth = (e) => {
    e.preventDefault();

    if (!form.email || !form.password) {
      notify("Please fill in all required fields.");
      return;
    }

    if (authType === "register") {
      if (!form.name.trim()) {
        notify("Please enter your name.");
        return;
      }

      if (users.some((user) => user.email === form.email)) {
        notify("This email is already registered.");
        return;
      }

      const newUser = {
        name: form.name,
        email: form.email,
        password: form.password
      };

      setUsers((previous) => [...previous, newUser]);
      setCurrentUser({ name: newUser.name, email: newUser.email });
      setShowAuth(false);
      setForm({ name: "", email: "", password: "" });

      notify("Account created successfully!");
    } else {
      const found = users.find(
        (user) => user.email === form.email && user.password === form.password
      );

      if (!found) {
        notify("Incorrect email or password.");
        return;
      }

      setCurrentUser({ name: found.name, email: found.email });
      setShowAuth(false);
      setForm({ name: "", email: "", password: "" });

      notify("Welcome back!");
    }
  };

  const logout = () => {
    setCurrentUser(null);
    setPage("home");
    notify("You have logged out.");
  };

  const applyCoupon = () => {
    if (coupon.trim().toUpperCase() === "CRAVE10") {
      setCouponApplied(true);
      notify("10% discount applied!");
    } else {
      setCouponApplied(false);
      notify("Invalid coupon code.");
    }
  };

  const placeOrder = (e) => {
    e.preventDefault();

    if (!cart.length) {
      notify("Your cart is empty.");
      return;
    }

    if (!checkoutForm.name || !checkoutForm.phone || !checkoutForm.address) {
      notify("Please complete your delivery information.");
      return;
    }

    const newOrder = {
      id: "CF" + Date.now(),
      customer: checkoutForm.name,
      phone: checkoutForm.phone,
      address: checkoutForm.address,
      payment: checkoutForm.payment,
      note: checkoutForm.note,
      items: [...cart],
      subtotal,
      discount,
      total,
      status: "Pending",
      date: new Date().toLocaleString()
    };

    setOrders((previous) => [newOrder, ...previous]);
    setCart([]);
    setCoupon("");
    setCouponApplied(false);
    setShowCart(false);
    setShowCheckout(false);
    setSuccessOrder(newOrder);
    setPage("success");

    notify("Your order has been placed!");
  };

  const submitReview = (e) => {
    e.preventDefault();

    if (!selectedFood || !reviewForm.comment.trim()) {
      notify("Please write your review.");
      return;
    }

    const newReview = {
      id: Date.now(),
      foodId: selectedFood.id,
      user: currentUser?.name || "Guest",
      rating: Number(reviewForm.rating),
      comment: reviewForm.comment,
      date: new Date().toLocaleDateString()
    };

    setReviews((previous) => [newReview, ...previous]);
    setReviewForm({ rating: 5, comment: "" });
    notify("Thank you for your review!");
  };

  const getFoodRating = (foodId) => {
    const list = reviews.filter((review) => review.foodId === foodId);

    if (!list.length) return "New";

    return (
      list.reduce((sum, review) => sum + review.rating, 0) / list.length
    ).toFixed(1);
  };

  const filteredFoods = foods.filter((food) => {
    const matchSearch = food.name.toLowerCase().includes(search.toLowerCase());
    const matchCategory = category === "All" || food.category === category;
    const matchFavorite = page !== "favorites" || favorites.includes(food.id);

    return matchSearch && matchCategory && matchFavorite;
  });

  const goToMenu = () => {
    setPage("home");
    setCategory("All");
    setSearch("");

    setTimeout(() => {
      document.getElementById("menu")?.scrollIntoView({
        behavior: "smooth",
        block: "start"
      });
    }, 150);
  };

  const bg = dark ? "bg-slate-950 text-white" : "bg-orange-50 text-gray-800";
  const card = dark ? "bg-slate-900 border-slate-700" : "bg-white border-orange-100";
  const muted = dark ? "text-slate-400" : "text-gray-500";

  return (
    <div className={`${bg} min-h-screen transition-colors duration-300`}>

      <Navbar
        dark={dark}
        setDark={setDark}
        currentUser={currentUser}
        logout={logout}
        cartCount={cartCount}
        setShowCart={setShowCart}
        setPage={setPage}
        goToMenu={goToMenu}
        setShowAuth={setShowAuth}
        setAuthType={setAuthType}
        card={card}
      />

      {message && (
        <div className="fixed top-24 right-5 z-70 bg-slate-900 text-white px-5 py-3 rounded-xl shadow-xl flex items-center gap-2">
          <CheckCircle size={19} className="text-green-400" />
          {message}
        </div>
      )}

      {page === "home" && (
        <>
          <Hero dark={dark} goToMenu={goToMenu} />

          <FoodMenu
            foods={filteredFoods}
            categories={["All", "Fast Food", "Main Food", "Healthy", "Drinks", "Dessert"]}
            category={category}
            setCategory={setCategory}
            search={search}
            setSearch={setSearch}
            favorites={favorites}
            toggleFavorite={toggleFavorite}
            addToCart={addToCart}
            setSelectedFood={setSelectedFood}
            getFoodRating={getFoodRating}
            card={card}
            muted={muted}
            dark={dark}
            page={page}
          />
        </>
      )}

      {page === "favorites" && (
        <FoodMenu
          foods={filteredFoods}
          categories={["All", "Fast Food", "Main Food", "Healthy", "Drinks", "Dessert"]}
          category={category}
          setCategory={setCategory}
          search={search}
          setSearch={setSearch}
          favorites={favorites}
          toggleFavorite={toggleFavorite}
          addToCart={addToCart}
          setSelectedFood={setSelectedFood}
          getFoodRating={getFoodRating}
          card={card}
          muted={muted}
          dark={dark}
          page={page}
        />
      )}

      {page === "orders" && (
        <section className="max-w-5xl mx-auto px-5 py-12">
          <h1 className="text-3xl font-black mb-8">Order History</h1>

          {orders.length === 0 ? (
            <div className={`${card} border rounded-3xl p-10 text-center`}>
              <h2 className="font-bold text-xl">No Orders Yet</h2>
              <p className={muted}>Your orders will appear here.</p>
              <button
                onClick={() => setPage("home")}
                className="mt-5 bg-orange-500 text-white px-6 py-3 rounded-xl"
              >
                Order Now
              </button>
            </div>
          ) : (
            <div className="space-y-5">
              {orders.map((order) => (
                <div key={order.id} className={`${card} border rounded-2xl p-5`}>
                  <div className="flex justify-between flex-wrap gap-3">
                    <div>
                      <p className="font-bold text-lg">Order #{order.id}</p>
                      <p className={`${muted} text-sm`}>{order.date}</p>
                    </div>
                    <span className="bg-yellow-100 text-yellow-700 px-4 py-2 rounded-full text-sm">
                      {order.status}
                    </span>
                  </div>

                  <div className="border-t border-gray-200/20 mt-4 pt-4 space-y-3">
                    {order.items.map((item) => (
                      <div key={item.id} className="flex justify-between text-sm">
                        <span>{item.name} × {item.qty}</span>
                        <span>${(item.price * item.qty).toFixed(2)}</span>
                      </div>
                    ))}
                  </div>

                  <div className="flex justify-between border-t border-gray-200/20 mt-4 pt-4 font-black">
                    <span>Total</span>
                    <span className="text-orange-500">
                      ${(order.total ?? 0).toFixed(2)}
                    </span>
                  </div>

                  <p className={`${muted} text-sm mt-3`}>Payment: {order.payment}</p>
                  <p className={`${muted} text-sm`}>Delivery: {order.address}</p>
                </div>
              ))}
            </div>
          )}
        </section>
      )}

      {page === "success" && (
        <OrderSuccess
          order={successOrder}
          setPage={setPage}
          setSuccessOrder={setSuccessOrder}
        />
      )}

      {selectedFood && (
        <div className="fixed inset-0 z-60 bg-black/60 flex items-center justify-center p-4 overflow-y-auto">
          <div className={`${card} border rounded-3xl w-full max-w-2xl overflow-hidden relative`}>
            <button
              onClick={() => setSelectedFood(null)}
              className="absolute top-4 right-4 z-10 bg-white text-gray-800 p-2 rounded-full"
            >
              ✕
            </button>

            <img
              src={selectedFood.image}
              alt={selectedFood.name}
              className="w-full h-64 object-cover"
            />

            <div className="p-6">
              <p className="text-orange-500 font-bold">{selectedFood.category}</p>
              <h2 className="text-3xl font-black mt-2">{selectedFood.name}</h2>
              <p className={`${muted} mt-3`}>{selectedFood.description}</p>
              <p className="text-orange-500 text-2xl font-black mt-4">
                ${selectedFood.price.toFixed(2)}
              </p>

              <button
                onClick={() => addToCart(selectedFood)}
                className="bg-orange-500 text-white px-6 py-3 rounded-xl font-bold mt-5 w-full"
              >
                Add to Cart
              </button>

              <div className="border-t border-gray-200/20 mt-7 pt-5">
                <h3 className="font-bold text-xl mb-4">Ratings & Reviews</h3>

                {reviews
                  .filter((r) => r.foodId === selectedFood.id)
                  .map((review) => (
                    <div key={review.id} className="border-b border-gray-200/20 py-3">
                      <div className="flex justify-between">
                        <span className="font-bold">{review.user}</span>
                        <span className="text-xs text-gray-400">{review.date}</span>
                      </div>
                      <p className="text-yellow-500 my-1">
                        {"★".repeat(review.rating)}
                      </p>
                      <p className={`${muted} text-sm`}>{review.comment}</p>
                    </div>
                  ))}

                <form onSubmit={submitReview} className="mt-5 space-y-3">
                  <label className="font-semibold block">Your Rating</label>

                  <select
                    value={reviewForm.rating}
                    onChange={(e) =>
                      setReviewForm({ ...reviewForm, rating: e.target.value })
                    }
                    className="border rounded-xl p-3 w-full text-gray-800"
                  >
                    {[5, 4, 3, 2, 1].map((rating) => (
                      <option key={rating} value={rating}>
                        {rating} Stars
                      </option>
                    ))}
                  </select>

                  <textarea
                    value={reviewForm.comment}
                    onChange={(e) =>
                      setReviewForm({ ...reviewForm, comment: e.target.value })
                    }
                    placeholder="Write your review..."
                    className="border rounded-xl p-3 w-full text-gray-800"
                    rows="3"
                  />

                  <button className="bg-orange-500 text-white px-5 py-3 rounded-xl font-bold w-full">
                    Submit Review
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      )}

      {showAuth && (
        <div className="fixed inset-0 z-60 bg-black/60 flex items-center justify-center p-4">
          <div className={`${card} border rounded-3xl p-7 w-full max-w-md relative`}>
            <button
              onClick={() => setShowAuth(false)}
              className="absolute top-4 right-4"
            >
              ✕
            </button>

            <div className="text-center mb-6">
              <h2 className="text-2xl font-black mt-3">
                {authType === "login" ? "Welcome Back" : "Create Account"}
              </h2>
              <p className={muted}>Welcome to Crave Food</p>
            </div>

            <form onSubmit={handleAuth} className="space-y-4">
              {authType === "register" && (
                <input
                  required
                  placeholder="Full Name"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full border rounded-xl p-3 text-gray-800"
                />
              )}

              <input
                required
                type="email"
                placeholder="Email Address"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="w-full border rounded-xl p-3 text-gray-800"
              />

              <input
                required
                type="password"
                placeholder="Password"
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                className="w-full border rounded-xl p-3 text-gray-800"
              />

              <button className="w-full bg-orange-500 text-white py-3 rounded-xl font-bold">
                {authType === "login" ? "Login" : "Register"}
              </button>
            </form>

            <p className={`${muted} text-center mt-5 text-sm`}>
              {authType === "login"
                ? "Don't have an account?"
                : "Already have an account?"}

              <button
                onClick={() =>
                  setAuthType(authType === "login" ? "register" : "login")
                }
                className="text-orange-500 font-bold ml-2"
              >
                {authType === "login" ? "Register" : "Login"}
              </button>
            </p>
          </div>
        </div>
      )}

      <FoodCart
        show={showCart}
        setShow={setShowCart}
        cart={cart}
        changeQty={changeQty}
        removeItem={removeItem}
        coupon={coupon}
        setCoupon={setCoupon}
        applyCoupon={applyCoupon}
        couponApplied={couponApplied}
        subtotal={subtotal}
        discount={discount}
        total={total}
        setShowCheckout={setShowCheckout}
        dark={dark}
      />

      {showCheckout && (
        <Checkout
          form={checkoutForm}
          setForm={setCheckoutForm}
          onSubmit={placeOrder}
          total={total}
          onClose={() => setShowCheckout(false)}
          dark={dark}
        />
      )}

      <Footer dark={dark} />
    </div>
  );
}

export default App;