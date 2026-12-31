import { useState } from "react";
import {
  ShoppingCart, Moon, Sun, User, LogOut,
  Utensils, Menu, X
} from "lucide-react";

function Navbar({
  dark,
  setDark,
  currentUser,
  logout,
  cartCount,
  setShowCart,
  setPage,
  goToMenu,
  setShowAuth,
  setAuthType
}) {
  const [mobileMenu, setMobileMenu] = useState(false);

  const linkStyle = "hover:text-orange-500 transition";

  return (
    <nav className={`sticky top-0 z-40 border-b shadow-sm ${
      dark ? "bg-slate-900 border-slate-700 text-white" : "bg-white border-orange-100"
    }`}>
      <div className="max-w-7xl mx-auto px-5 py-4 flex justify-between items-center">

        <button
          onClick={() => {
            setPage("home");
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
          className="flex items-center gap-2"
        >
          <div className="bg-orange-500 text-white p-2 rounded-xl">
            <Utensils size={24} />
          </div>
          <span className="text-2xl font-black">
            Crave<span className="text-orange-500">Food.</span>
          </span>
        </button>

        <div className="hidden md:flex items-center gap-7 font-medium">
          <button className={linkStyle} onClick={() => setPage("home")}>Home</button>
          <button className={linkStyle} onClick={goToMenu}>Menu</button>
          <button className={linkStyle} onClick={() => setPage("favorites")}>Favorites</button>
          <button className={linkStyle} onClick={() => setPage("orders")}>My Orders</button>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setDark(!dark)}
            className={`p-2 rounded-full ${dark ? "bg-slate-800" : "bg-orange-50"}`}
          >
            {dark ? <Sun size={20} /> : <Moon size={20} />}
          </button>

          <button
            onClick={() => setShowCart(true)}
            className="relative p-2 bg-orange-100 text-orange-600 rounded-full"
          >
            <ShoppingCart size={21} />
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-orange-500 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">
                {cartCount}
              </span>
            )}
          </button>

          {currentUser ? (
            <div className="hidden sm:flex items-center gap-2">
              <span className="text-sm font-semibold">{currentUser.name}</span>
              <button onClick={logout} className="p-2 hover:text-red-500">
                <LogOut size={19} />
              </button>
            </div>
          ) : (
            <button
              onClick={() => {
                setAuthType("login");
                setShowAuth(true);
              }}
              className="hidden sm:flex items-center gap-2 bg-orange-500 text-white px-5 py-2.5 rounded-full"
            >
              <User size={18} /> Login
            </button>
          )}

          <button
            className="md:hidden"
            onClick={() => setMobileMenu(!mobileMenu)}
          >
            {mobileMenu ? <X size={25} /> : <Menu size={25} />}
          </button>
        </div>
      </div>

      {mobileMenu && (
        <div className={`md:hidden px-5 pb-5 flex flex-col gap-4 ${
          dark ? "bg-slate-900" : "bg-white"
        }`}>
          <button className="text-left py-2" onClick={() => {
            setPage("home");
            setMobileMenu(false);
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}>Home</button>

          <button className="text-left py-2" onClick={() => {
            goToMenu();
            setMobileMenu(false);
          }}>Menu</button>

          <button className="text-left py-2" onClick={() => {
            setPage("favorites");
            setMobileMenu(false);
          }}>Favorites</button>

          <button className="text-left py-2" onClick={() => {
            setPage("orders");
            setMobileMenu(false);
          }}>My Orders</button>

          {!currentUser && (
            <button className="text-left py-2" onClick={() => {
              setAuthType("login");
              setShowAuth(true);
              setMobileMenu(false);
            }}>
              Login / Register
            </button>
          )}

          {currentUser && (
            <button className="text-left py-2" onClick={() => {
              logout();
              setMobileMenu(false);
            }}>
              Logout
            </button>
          )}
        </div>
      )}
    </nav>
  );
}

export default Navbar;