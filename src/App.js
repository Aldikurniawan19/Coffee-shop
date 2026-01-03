import React, { useState, useEffect } from "react";
import {
  ShoppingBag,
  Star,
  Coffee,
  Menu as MenuIcon,
  X,
  ArrowRight,
  Minus,
  Plus,
  Instagram,
  Facebook,
  Twitter,
  LayoutDashboard,
  Package,
  Users,
  Calendar,
  LogOut,
  TrendingUp,
  DollarSign,
  Settings,
  Trash2,
  Edit,
  CheckCircle,
  Clock,
  Phone,
  Mail,
  User,
  Lock,
  ChevronRight,
  Search,
  Bell,
  MoreHorizontal,
} from "lucide-react";

// --- DATABASE PRODUK (PEXELS STABIL) ---
const initialProducts = [
  {
    id: 1,
    name: "Velvet Latte",
    category: "Signature",
    price: 38000,
    rating: 4.9,
    image: "https://images.pexels.com/photos/312418/pexels-photo-312418.jpeg?auto=compress&cs=tinysrgb&w=600",
    color: "bg-orange-50",
    desc: "Espresso halus dengan susu oat dan sentuhan vanilla madagascar.",
    reviews: [
      { user: "Sarah J.", text: "Best latte in town!", star: 5 },
      { user: "Mike T.", text: "Very smooth.", star: 4 },
    ],
  },
  {
    id: 2,
    name: "Kyoto Matcha",
    category: "Non-Coffee",
    price: 42000,
    rating: 4.8,
    image: "https://images.pexels.com/photos/8004565/pexels-photo-8004565.jpeg?auto=compress&cs=tinysrgb&w=600",
    color: "bg-green-50",
    desc: "Matcha Uji ceremonial grade diimpor langsung dari Jepang.",
    reviews: [{ user: "Diana", text: "Authentic taste.", star: 5 }],
  },
  {
    id: 3,
    name: "Cold Brew Tonic",
    category: "Coffee",
    price: 35000,
    rating: 4.7,
    image: "https://images.pexels.com/photos/2504911/pexels-photo-2504911.jpeg?auto=compress&cs=tinysrgb&w=600",
    color: "bg-amber-50",
    desc: "Kesegaran kopi seduh dingin dicampur air tonik artisan.",
    reviews: [],
  },
  {
    id: 4,
    name: "Almond Croissant",
    category: "Pastry",
    price: 28000,
    rating: 4.8,
    image: "https://images.pexels.com/photos/3892469/pexels-photo-3892469.jpeg?auto=compress&cs=tinysrgb&w=600",
    color: "bg-yellow-50",
    desc: "Pastry renyah berlapis mentega perancis dengan almond.",
    reviews: [{ user: "Budi", text: "Crispy and buttery.", star: 5 }],
  },
  {
    id: 5,
    name: "Berry Danish",
    category: "Pastry",
    price: 30000,
    rating: 4.6,
    image: "https://images.pexels.com/photos/884596/pexels-photo-884596.jpeg?auto=compress&cs=tinysrgb&w=600",
    color: "bg-rose-50",
    desc: "Roti manis lembut dengan topping custard vanilla dan buah beri.",
    reviews: [],
  },
  {
    id: 6,
    name: "Espresso Single",
    category: "Coffee",
    price: 25000,
    rating: 4.5,
    image: "https://images.pexels.com/photos/302899/pexels-photo-302899.jpeg?auto=compress&cs=tinysrgb&w=600",
    color: "bg-stone-100",
    desc: "Satu shot espresso murni full-bodied dari biji Arabika pilihan.",
    reviews: [{ user: "Coffee Snob", text: "Good crema.", star: 4 }],
  },
];

const mockReservations = [
  { id: 1, name: "Andi Pratama", date: "2024-12-30", time: "19:00", guests: 2, status: "Confirmed", contact: "08123456789" },
  { id: 2, name: "Siti Aminah", date: "2024-12-31", time: "14:00", guests: 4, status: "Pending", contact: "08198765432" },
  { id: 3, name: "Budi Santoso", date: "2025-01-02", time: "20:00", guests: 6, status: "Pending", contact: "08129876123" },
];

export default function App() {
  const [products, setProducts] = useState(initialProducts);
  const [reservations, setReservations] = useState(mockReservations);
  const [activePage, setActivePage] = useState("home");
  const [cart, setCart] = useState([]);
  const [scrolled, setScrolled] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [mobileMenu, setMobileMenu] = useState(false);

  // Login States
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [adminView, setAdminView] = useState("Dashboard");

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const addToCart = (product) => {
    const existing = cart.find((item) => item.id === product.id);
    if (existing) setCart(cart.map((item) => (item.id === product.id ? { ...item, qty: item.qty + 1 } : item)));
    else setCart([...cart, { ...product, qty: 1 }]);
  };

  const updateQty = (id, delta) => {
    setCart(cart.map((item) => (item.id === id ? { ...item, qty: Math.max(1, item.qty + delta) } : item)));
  };

  const deleteProduct = (id) => {
    if (window.confirm("Hapus produk ini?")) setProducts(products.filter((p) => p.id !== id));
  };

  const totalCart = cart.reduce((acc, item) => acc + item.price * item.qty, 0);

  // --- COMPONENT: LOGIN MODAL ---
  const LoginModal = () => {
    if (!showLoginModal) return null;
    return (
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
        <div className="absolute inset-0 bg-stone-900/60 backdrop-blur-sm" onClick={() => setShowLoginModal(false)}></div>
        <div className="bg-white rounded-3xl w-full max-w-md p-8 relative z-10 animate-fade-in-up shadow-2xl">
          <button onClick={() => setShowLoginModal(false)} className="absolute top-6 right-6 text-stone-400 hover:text-stone-900">
            <X size={24} />
          </button>

          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-stone-900 text-white rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-serif">L.</div>
            <h2 className="text-2xl font-bold text-stone-900">Welcome Back</h2>
            <p className="text-stone-500 text-sm">Sign in to save your favorite orders.</p>
          </div>

          <div className="space-y-4 mb-8">
            <button
              onClick={() => {
                setIsLoggedIn(true);
                setShowLoginModal(false);
              }}
              className="w-full border border-stone-200 py-3 rounded-xl flex items-center justify-center gap-3 hover:bg-stone-50 transition font-medium text-stone-700"
            >
              <img src="https://img.icons8.com/color/48/google-logo.png" className="w-5 h-5" alt="G" /> Continue with Google
            </button>
            <button
              onClick={() => {
                setIsLoggedIn(true);
                setShowLoginModal(false);
              }}
              className="w-full border border-stone-200 py-3 rounded-xl flex items-center justify-center gap-3 hover:bg-stone-50 transition font-medium text-stone-700"
            >
              <img src="https://img.icons8.com/color/48/facebook-new.png" className="w-5 h-5" alt="F" /> Continue with Facebook
            </button>
          </div>

          <div className="relative mb-8">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-stone-200"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-2 bg-white text-stone-400">Or continue with email</span>
            </div>
          </div>

          <form className="space-y-4">
            <div className="relative">
              <User className="absolute left-4 top-3.5 text-stone-400" size={18} />
              <input type="email" placeholder="Email Address" className="w-full bg-stone-50 p-3 pl-12 rounded-xl border border-transparent focus:bg-white focus:border-stone-900 outline-none transition" />
            </div>
            <div className="relative">
              <Lock className="absolute left-4 top-3.5 text-stone-400" size={18} />
              <input type="password" placeholder="Password" className="w-full bg-stone-50 p-3 pl-12 rounded-xl border border-transparent focus:bg-white focus:border-stone-900 outline-none transition" />
            </div>
            <button
              type="button"
              onClick={() => {
                setIsLoggedIn(true);
                setShowLoginModal(false);
              }}
              className="w-full bg-stone-900 text-white py-3 rounded-xl font-bold hover:bg-stone-800 transition shadow-lg"
            >
              Sign In
            </button>
          </form>

          <div className="mt-6 text-center border-t border-stone-100 pt-6">
            <p className="text-xs text-stone-400 mb-2">Are you an owner?</p>
            <button
              onClick={() => {
                setIsAdmin(true);
                setShowLoginModal(false);
              }}
              className="text-sm font-bold text-orange-600 hover:underline"
            >
              Access Admin Dashboard
            </button>
          </div>
        </div>
      </div>
    );
  };

  // --- MODERN ADMIN COMPONENTS ---

  // 1. HEADER ADMIN
  const AdminHeader = ({ title }) => (
    <div className="flex justify-between items-center mb-10">
      <div>
        <h1 className="text-4xl font-serif font-bold text-stone-900">{title}</h1>
        <p className="text-stone-500 mt-1">Welcome back, here's what's happening today.</p>
      </div>
      <div className="flex items-center gap-4">
        <div className="relative bg-white p-3 rounded-full shadow-sm hover:shadow-md transition cursor-pointer text-stone-500 hover:text-stone-900">
          <Bell size={20} />
          <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full"></span>
        </div>
        <div className="flex items-center gap-3 bg-white p-2 pr-4 rounded-full shadow-sm hover:shadow-md transition cursor-pointer">
          <div className="w-10 h-10 bg-stone-900 text-white rounded-full flex items-center justify-center font-bold">AD</div>
          <div className="hidden md:block">
            <p className="text-sm font-bold text-stone-900 leading-none">Admin</p>
            <p className="text-xs text-stone-400">Owner</p>
          </div>
          <ChevronRight size={16} className="text-stone-400" />
        </div>
      </div>
    </div>
  );

  // 2. STATS CARDS
  const AdminStats = () => (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
      <div className="bg-stone-900 p-8 rounded-[2.5rem] text-white shadow-2xl relative overflow-hidden group">
        <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full blur-3xl -mr-10 -mt-10 transition group-hover:bg-white/10"></div>
        <div className="flex justify-between items-start mb-8">
          <div className="p-3 bg-white/10 rounded-2xl">
            <DollarSign size={24} />
          </div>
          <div className="flex items-center gap-1 bg-green-500/20 text-green-300 px-3 py-1 rounded-full text-xs font-bold">
            <TrendingUp size={12} /> +12.5%
          </div>
        </div>
        <p className="text-stone-400 text-sm mb-1">Total Revenue</p>
        <h3 className="text-4xl font-sans font-bold">Rp 12.5M</h3>
      </div>

      <div className="bg-white p-8 rounded-[2.5rem] shadow-xl border border-stone-100 group hover:border-orange-200 transition">
        <div className="flex justify-between items-start mb-8">
          <div className="p-3 bg-orange-50 text-orange-600 rounded-2xl">
            <Calendar size={24} />
          </div>
          <div className="bg-stone-100 px-3 py-1 rounded-full text-xs font-bold text-stone-500">Today</div>
        </div>
        <p className="text-stone-500 text-sm mb-1">Pending Reservations</p>
        <h3 className="text-4xl font-sans font-bold text-stone-900">{reservations.filter((r) => r.status === "Pending").length}</h3>
      </div>

      <div className="bg-white p-8 rounded-[2.5rem] shadow-xl border border-stone-100 group hover:border-blue-200 transition">
        <div className="flex justify-between items-start mb-8">
          <div className="p-3 bg-blue-50 text-blue-600 rounded-2xl">
            <Users size={24} />
          </div>
          <div className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-bold">Online</div>
        </div>
        <p className="text-stone-500 text-sm mb-1">Active Visitors</p>
        <h3 className="text-4xl font-sans font-bold text-stone-900">342</h3>
      </div>
    </div>
  );

  // 3. TABLE COMPONENT (Reusable)
  const AdminReservationsView = () => (
    <div className="bg-white rounded-[2.5rem] p-8 shadow-xl border border-stone-100 animate-fade-in-up">
      <div className="flex justify-between items-center mb-8">
        <h3 className="font-serif font-bold text-2xl text-stone-900">Recent Reservations</h3>
        <button className="text-sm font-bold text-stone-500 hover:text-stone-900">View All</button>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="text-stone-400 text-xs uppercase tracking-wider border-b border-stone-100">
              <th className="pb-4 pl-4 font-medium">Customer</th>
              <th className="pb-4 font-medium">Date & Time</th>
              <th className="pb-4 font-medium">Guests</th>
              <th className="pb-4 font-medium">Contact</th>
              <th className="pb-4 font-medium">Status</th>
              <th className="pb-4 pr-4 font-medium text-right">Action</th>
            </tr>
          </thead>
          <tbody className="text-sm">
            {reservations.map((r) => (
              <tr key={r.id} className="group hover:bg-stone-50 transition-colors">
                <td className="py-5 pl-4 border-b border-stone-50 font-bold text-stone-900 flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-stone-200 flex items-center justify-center text-xs text-stone-600">{r.name.charAt(0)}</div>
                  {r.name}
                </td>
                <td className="py-5 border-b border-stone-50 text-stone-500">
                  {r.date}, {r.time}
                </td>
                <td className="py-5 border-b border-stone-50 font-medium">{r.guests} Pax</td>
                <td className="py-5 border-b border-stone-50 text-stone-500">{r.contact}</td>
                <td className="py-5 border-b border-stone-50">
                  <span className={`px-3 py-1.5 rounded-full text-xs font-bold ${r.status === "Confirmed" ? "bg-green-100 text-green-700" : "bg-yellow-100 text-yellow-700"}`}>{r.status}</span>
                </td>
                <td className="py-5 pr-4 border-b border-stone-50 text-right">
                  <button className="text-stone-400 hover:text-stone-900">
                    <MoreHorizontal size={18} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );

  const AdminProductsView = () => (
    <div className="bg-white rounded-[2.5rem] p-8 shadow-xl border border-stone-100">
      <div className="flex justify-between items-center mb-8">
        <h3 className="font-serif font-bold text-2xl">Menu Management</h3>
        <button className="bg-stone-900 text-white px-6 py-3 rounded-xl text-sm font-bold hover:bg-stone-800 transition flex items-center gap-2">
          <Plus size={16} /> Add Product
        </button>
      </div>

      <div className="flex gap-4 mb-6">
        <div className="relative flex-1">
          <Search className="absolute left-4 top-3.5 text-stone-400" size={18} />
          <input type="text" placeholder="Search menu..." className="w-full bg-stone-50 border border-stone-200 rounded-xl py-3 pl-12 text-sm focus:outline-none focus:border-stone-400 transition" />
        </div>
        <button className="px-4 py-3 border border-stone-200 rounded-xl hover:bg-stone-50">
          <Settings size={18} className="text-stone-600" />
        </button>
      </div>

      <div className="space-y-3">
        {products.map((p) => (
          <div key={p.id} className="flex items-center justify-between p-4 rounded-2xl hover:bg-stone-50 border border-stone-100 transition group bg-white">
            <div className="flex items-center gap-4">
              <img src={p.image} alt={p.name} className="w-16 h-16 rounded-xl object-cover shadow-sm group-hover:scale-105 transition" />
              <div>
                <h4 className="font-bold text-stone-900 text-lg">{p.name}</h4>
                <p className="text-stone-500 text-sm">
                  Rp {p.price.toLocaleString()} • {p.category}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-1 text-yellow-500 text-sm font-bold bg-yellow-50 px-2 py-1 rounded-lg">
                <Star size={14} fill="currentColor" /> {p.rating}
              </div>
              <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition">
                <button className="p-2 bg-white border border-stone-200 rounded-lg hover:bg-stone-100 text-stone-600">
                  <Edit size={16} />
                </button>
                <button onClick={() => deleteProduct(p.id)} className="p-2 bg-white border border-red-200 rounded-lg hover:bg-red-50 text-red-500">
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const AdminDashboard = () => (
    <div className="flex min-h-screen bg-[#FDFBF7] font-sans text-stone-800">
      {/* SIDEBAR ADMIN */}
      <aside className="w-72 bg-stone-900 text-stone-400 flex flex-col fixed h-full z-20 shadow-2xl transition-all">
        <div className="p-10">
          <div className="flex items-center gap-3 font-serif text-3xl font-bold text-white tracking-tighter mb-1">
            <div className="w-8 h-8 bg-white text-stone-900 rounded-full flex items-center justify-center text-lg">L.</div>
            LUNAR.
          </div>
          <p className="text-[10px] uppercase tracking-[0.2em] font-bold text-stone-600 ml-1">Admin Space</p>
        </div>

        <nav className="flex-1 px-6 space-y-2">
          {["Dashboard", "Products", "Reservations", "Customers", "Settings"].map((item) => (
            <button
              key={item}
              onClick={() => setAdminView(item)}
              className={`flex items-center gap-4 w-full p-4 rounded-2xl transition-all duration-300 group ${adminView === item ? "bg-white text-stone-900 shadow-lg font-bold" : "hover:bg-white/5 hover:text-white"}`}
            >
              {item === "Dashboard" && <LayoutDashboard size={20} className={adminView === item ? "text-orange-600" : ""} />}
              {item === "Products" && <Package size={20} className={adminView === item ? "text-orange-600" : ""} />}
              {item === "Reservations" && <Calendar size={20} className={adminView === item ? "text-orange-600" : ""} />}
              {item === "Customers" && <Users size={20} className={adminView === item ? "text-orange-600" : ""} />}
              {item === "Settings" && <Settings size={20} className={adminView === item ? "text-orange-600" : ""} />}
              <span>{item}</span>
              {adminView === item && <ChevronRight size={16} className="ml-auto text-stone-300" />}
            </button>
          ))}
        </nav>

        <div className="p-6">
          <div className="bg-stone-800 rounded-2xl p-5 mb-4 relative overflow-hidden">
            <div className="relative z-10">
              <h4 className="text-white font-bold mb-1">Need Help?</h4>
              <p className="text-xs text-stone-400 mb-3">Check documentation</p>
              <button className="bg-white text-stone-900 text-xs font-bold px-3 py-2 rounded-lg">Docs</button>
            </div>
            <div className="absolute top-0 right-0 w-20 h-20 bg-orange-500/20 rounded-full blur-xl -mr-5 -mt-5"></div>
          </div>
          <button onClick={() => setIsAdmin(false)} className="flex items-center gap-3 text-red-400 w-full p-4 rounded-2xl hover:bg-red-500/10 transition font-medium">
            <LogOut size={20} /> Exit Admin
          </button>
        </div>
      </aside>

      {/* MAIN CONTENT ADMIN */}
      <main className="flex-1 ml-72 p-12 overflow-y-auto">
        <AdminHeader title={adminView} />

        {adminView === "Dashboard" && (
          <>
            <AdminStats />
            <AdminReservationsView />
          </>
        )}
        {adminView === "Products" && <AdminProductsView />}
        {adminView === "Reservations" && <AdminReservationsView />}
        {adminView === "Settings" && <div className="text-stone-500 bg-white p-10 rounded-[2.5rem] shadow-xl">Settings Page Demo</div>}
        {adminView === "Customers" && <div className="text-stone-500 bg-white p-10 rounded-[2.5rem] shadow-xl">Customers Data Demo</div>}
      </main>
    </div>
  );

  // --- CUSTOMER UI ---
  const Navbar = () => (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? "bg-white/80 backdrop-blur-md shadow-md py-4" : "bg-transparent py-6"}`}>
      <div className="container mx-auto px-6 flex justify-between items-center">
        <div onClick={() => setActivePage("home")} className="flex items-center gap-2 cursor-pointer font-serif text-2xl font-bold text-stone-900 tracking-tighter">
          <div className="w-8 h-8 bg-stone-900 text-white flex items-center justify-center rounded-full shadow-md">
            <Coffee size={18} />
          </div>{" "}
          LUNAR.
        </div>
        <div className="hidden md:flex items-center gap-8 font-medium text-stone-600 text-sm tracking-wide">
          {["home", "menu", "reservation", "about"].map((item) => (
            <button key={item} onClick={() => setActivePage(item)} className={`hover:text-stone-900 transition relative group capitalize ${activePage === item ? "text-stone-900 font-bold" : ""}`}>
              {item}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-6">
          <button className="relative hover:scale-110 transition" onClick={() => setActivePage("cart")}>
            <ShoppingBag size={22} />
            {cart.length > 0 && <span className="absolute -top-1 -right-1 bg-orange-500 text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center shadow-sm">{cart.length}</span>}
          </button>

          {/* USER LOGIN BUTTON */}
          {isLoggedIn ? (
            <div className="w-9 h-9 bg-stone-900 text-white rounded-full flex items-center justify-center font-bold cursor-pointer">S</div>
          ) : (
            <button
              onClick={() => setShowLoginModal(true)}
              className="hidden md:flex items-center gap-2 bg-stone-900 text-white px-5 py-2 rounded-full text-sm font-medium shadow-xl hover:bg-stone-800 hover:shadow-2xl transition transform hover:-translate-y-0.5"
            >
              <User size={16} /> Sign In
            </button>
          )}

          <button className="md:hidden" onClick={() => setMobileMenu(!mobileMenu)}>
            <MenuIcon />
          </button>
        </div>
      </div>
      {mobileMenu && (
        <div className="absolute top-full left-0 w-full bg-white shadow-2xl p-6 flex flex-col gap-4 md:hidden">
          {["home", "menu", "reservation", "about"].map((item) => (
            <button
              key={item}
              onClick={() => {
                setActivePage(item);
                setMobileMenu(false);
              }}
              className="text-left capitalize font-medium"
            >
              {item}
            </button>
          ))}
          <button onClick={() => setShowLoginModal(true)} className="text-left font-bold">
            Sign In
          </button>
        </div>
      )}
    </nav>
  );

  const ReservationPage = () => {
    const [submitted, setSubmitted] = useState(false);
    const handleSubmit = (e) => {
      e.preventDefault();
      const newRes = { id: Date.now(), name: e.target.name.value, date: e.target.date.value, time: e.target.time.value, guests: e.target.guests.value, status: "Pending", contact: "081xxxx" };
      setReservations([...reservations, newRes]);
      setSubmitted(true);
    };
    if (submitted)
      return (
        <div className="min-h-screen flex items-center justify-center bg-[#FDFBF7] px-4">
          <div className="bg-white p-10 rounded-[2rem] shadow-2xl text-center max-w-md animate-fade-in-up">
            <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6 shadow-sm">
              <CheckCircle size={40} />
            </div>
            <h2 className="text-3xl font-serif font-bold text-stone-900 mb-2">Booking Confirmed!</h2>
            <p className="text-stone-500 mb-8">Terima kasih. Detail konfirmasi telah dikirim ke email Anda.</p>
            <button
              onClick={() => {
                setSubmitted(false);
                setActivePage("home");
              }}
              className="bg-stone-900 text-white px-8 py-3 rounded-xl font-bold hover:bg-stone-800 transition shadow-lg"
            >
              Back to Home
            </button>
          </div>
        </div>
      );
    return (
      <div className="min-h-screen bg-[#FDFBF7] pt-28 pb-20">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
            <div className="space-y-8 animate-fade-in-up">
              <div>
                <span className="text-orange-600 font-bold tracking-widest text-xs uppercase mb-2 block">Table Booking</span>
                <h1 className="text-5xl font-serif font-bold text-stone-900 leading-tight">
                  Reserve Your Spot at <br />
                  <span className="italic text-stone-500">The Lunar.</span>
                </h1>
              </div>
              <p className="text-stone-500 text-lg leading-relaxed">Nikmati suasana tenang untuk bekerja atau berkumpul bersama kerabat. Kami menyarankan booking H-1 untuk grup lebih dari 4 orang.</p>
              <div className="grid grid-cols-2 gap-6">
                <div className="bg-white p-6 rounded-2xl shadow-lg border border-stone-100 transform hover:-translate-y-1 transition duration-300">
                  <Clock className="text-orange-500 mb-2" />
                  <h4 className="font-bold text-stone-900">Open Hours</h4>
                  <p className="text-sm text-stone-500">Daily: 08:00 - 22:00</p>
                </div>
                <div className="bg-white p-6 rounded-2xl shadow-lg border border-stone-100 transform hover:-translate-y-1 transition duration-300">
                  <Phone className="text-orange-500 mb-2" />
                  <h4 className="font-bold text-stone-900">Contact</h4>
                  <p className="text-sm text-stone-500">021 - 555 7890</p>
                </div>
              </div>
            </div>
            <div className="bg-white p-8 md:p-10 rounded-[2.5rem] shadow-2xl shadow-stone-300/50 animate-fade-in-up delay-100">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-sm font-bold text-stone-700 mb-2">Full Name</label>
                  <input name="name" type="text" placeholder="John Doe" required className="w-full bg-stone-50 border border-stone-100 p-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-stone-900 transition shadow-sm" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-bold text-stone-700 mb-2">Date</label>
                    <input name="date" type="date" required className="w-full bg-stone-50 border border-stone-100 p-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-stone-900 transition shadow-sm text-stone-500" />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-stone-700 mb-2">Time</label>
                    <input name="time" type="time" required className="w-full bg-stone-50 border border-stone-100 p-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-stone-900 transition shadow-sm text-stone-500" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-bold text-stone-700 mb-2">Number of Guests</label>
                  <select name="guests" className="w-full bg-stone-50 border border-stone-100 p-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-stone-900 transition shadow-sm text-stone-500">
                    <option value="2">2 People</option>
                    <option value="4">3-4 People</option>
                    <option value="6">5-8 People</option>
                    <option value="10">More than 8</option>
                  </select>
                </div>
                <button type="submit" className="w-full bg-stone-900 text-white py-4 rounded-xl font-bold text-lg hover:bg-stone-800 hover:shadow-xl transition shadow-lg">
                  Confirm Booking
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const Home = () => (
    <>
      <section className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-[#FDFBF7]">
        <div className="container mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
          <div className="order-2 md:order-1 space-y-8 z-10 animate-fade-in-up">
            <span className="inline-block px-4 py-1 rounded-full border border-stone-300 text-xs tracking-widest font-bold text-stone-500 uppercase">Est. 2024 • Jakarta</span>
            <h1 className="text-5xl md:text-7xl font-serif font-bold text-stone-900 leading-[1.1]">
              Sip the <br />
              <span className="italic text-orange-600">Extraordinary</span> Moment.
            </h1>
            <p className="text-stone-500 text-lg max-w-md leading-relaxed">Kami menyajikan kopi artisan dengan biji pilihan terbaik.</p>
            <div className="flex gap-4 pt-4">
              <button
                onClick={() => setActivePage("menu")}
                className="bg-stone-900 text-white px-8 py-4 rounded-full font-medium flex items-center gap-2 hover:bg-stone-800 transition shadow-xl hover:shadow-2xl transform hover:-translate-y-1"
              >
                Order Now <ArrowRight size={18} />
              </button>
              <button onClick={() => setActivePage("reservation")} className="px-8 py-4 rounded-full font-medium text-stone-900 border border-stone-200 hover:border-stone-900 bg-white transition shadow-md hover:shadow-lg">
                Book Table
              </button>
            </div>
          </div>
          <div className="order-1 md:order-2 relative h-[400px] md:h-[600px]">
            <div className="absolute top-10 right-0 w-3/4 h-full bg-stone-200 rounded-t-[100px] rounded-b-[40px] overflow-hidden shadow-2xl">
              <img src="https://images.pexels.com/photos/683039/pexels-photo-683039.jpeg?auto=compress&cs=tinysrgb&w=800" alt="Coffee Shop Interior" className="w-full h-full object-cover hover:scale-105 transition duration-700" />
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl font-serif font-bold text-stone-900 mb-2">Weekly Favorites</h2>
              <p className="text-stone-500">Rotating hot products loved by our customers.</p>
            </div>
            <button onClick={() => setActivePage("menu")} className="hidden md:flex items-center gap-2 text-stone-900 font-bold hover:underline">
              See Full Menu <ChevronRight size={16} />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {products.slice(0, 3).map((item) => (
              <div key={item.id} onClick={() => setSelectedProduct(item)} className="group cursor-pointer">
                <div className={`h-[280px] ${item.color} rounded-[2rem] overflow-hidden relative shadow-lg group-hover:shadow-2xl transition duration-500 transform group-hover:-translate-y-2`}>
                  <img src={item.image} alt={item.name} className="w-full h-full object-cover group-hover:scale-110 transition duration-500" />
                  <button className="absolute bottom-4 right-4 bg-white p-3 rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition translate-y-2 group-hover:translate-y-0">
                    <Plus size={20} />
                  </button>
                  <div className="absolute top-4 left-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-xs font-bold shadow-sm">🔥 Hot Product</div>
                </div>
                <h3 className="text-xl font-bold mt-4 px-2">{item.name}</h3>
                <p className="text-stone-500 text-sm px-2">Rp {item.price.toLocaleString()}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );

  const Menu = () => {
    const categories = ["All", "Signature", "Coffee", "Non-Coffee", "Pastry"];
    const [filter, setFilter] = useState("All");
    const filtered = filter === "All" ? products : products.filter((p) => p.category === filter);
    return (
      <div className="pt-32 pb-20 min-h-screen bg-[#FDFBF7]">
        <div className="container mx-auto px-6">
          <h2 className="text-4xl font-serif font-bold text-center mb-12">Our Menu</h2>
          <div className="flex justify-center flex-wrap gap-3 mb-12">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${filter === cat ? "bg-stone-900 text-white shadow-lg transform -translate-y-0.5" : "bg-white text-stone-500 border border-stone-200 hover:shadow-md"}`}
              >
                {cat}
              </button>
            ))}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {filtered.map((item) => (
              <div key={item.id} className="bg-white p-4 rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-300 border border-stone-100 group transform hover:-translate-y-2" onClick={() => setSelectedProduct(item)}>
                <div className={`h-48 ${item.color} rounded-2xl overflow-hidden mb-4 shadow-inner`}>
                  <img src={item.image} alt={item.name} className="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
                </div>
                <h3 className="font-bold text-lg text-stone-900">{item.name}</h3>
                <div className="flex justify-between items-center mt-4">
                  <span className="font-serif font-bold text-xl text-stone-800">Rp {item.price.toLocaleString()}</span>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      addToCart(item);
                    }}
                    className="bg-stone-900 text-white w-10 h-10 rounded-full flex items-center justify-center hover:bg-orange-600 transition shadow-lg hover:shadow-orange-200"
                  >
                    <Plus size={18} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  };

  const Cart = () => (
    <div className="pt-32 pb-20 min-h-screen bg-stone-50">
      <div className="container mx-auto px-6 max-w-4xl">
        <h2 className="text-3xl font-serif font-bold mb-8">Your Order</h2>
        {cart.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-3xl border border-dashed border-stone-300 shadow-sm">Keranjang Kosong</div>
        ) : (
          <div className="grid md:grid-cols-3 gap-8">
            <div className="md:col-span-2 space-y-4">
              {cart.map((item) => (
                <div key={item.id} className="flex gap-4 bg-white p-4 rounded-2xl shadow-md hover:shadow-lg transition border items-center">
                  <div className={`w-20 h-20 ${item.color} rounded-xl overflow-hidden shadow-sm`}>
                    <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-bold">{item.name}</h4>
                    <p className="text-sm">Rp {item.price.toLocaleString()}</p>
                  </div>
                  <div className="flex items-center gap-2 bg-stone-100 rounded-full px-2 py-1">
                    <button onClick={() => updateQty(item.id, -1)} className="p-1">
                      <Minus size={14} />
                    </button>
                    <span className="font-bold w-4 text-center">{item.qty}</span>
                    <button onClick={() => updateQty(item.id, 1)} className="p-1">
                      <Plus size={14} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
            <div className="h-fit bg-white p-6 rounded-3xl shadow-xl border border-stone-100">
              <div className="flex justify-between font-bold text-xl mb-6">
                <span>Total</span>
                <span>Rp {totalCart.toLocaleString()}</span>
              </div>
              <button className="w-full bg-stone-900 text-white py-3 rounded-xl font-bold shadow-lg hover:shadow-xl transition">Checkout</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );

  const ProductModal = () => {
    if (!selectedProduct) return null;
    return (
      <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
        <div className="absolute inset-0 bg-stone-900/40 backdrop-blur-sm" onClick={() => setSelectedProduct(null)}></div>
        <div className="bg-white rounded-[2rem] max-w-4xl w-full p-8 relative z-10 grid md:grid-cols-2 gap-8 animate-fade-in-up overflow-hidden shadow-2xl max-h-[90vh] overflow-y-auto">
          <div className={`${selectedProduct.color} rounded-2xl h-[300px] md:h-full overflow-hidden shadow-lg sticky top-0`}>
            <img src={selectedProduct.image} alt={selectedProduct.name} className="w-full h-full object-cover" />
          </div>
          <div className="flex flex-col">
            <button onClick={() => setSelectedProduct(null)} className="absolute top-6 right-6 p-2 bg-stone-100 rounded-full hover:bg-stone-200 transition">
              <X size={20} />
            </button>
            <span className="text-orange-600 font-bold tracking-widest text-xs uppercase mb-2">{selectedProduct.category}</span>
            <h2 className="text-3xl font-serif font-bold mb-2 text-stone-900">{selectedProduct.name}</h2>
            <div className="flex items-center gap-2 mb-4 text-yellow-500 text-sm font-bold">
              <Star fill="currentColor" size={16} /> {selectedProduct.rating} <span className="text-stone-400 font-normal ml-1">({selectedProduct.reviews?.length || 0} reviews)</span>
            </div>
            <p className="text-stone-500 mb-6 leading-relaxed">{selectedProduct.desc}</p>
            <div className="border-t border-stone-100 pt-6 mb-6">
              <h4 className="font-bold text-sm mb-4">Customer Reviews</h4>
              {selectedProduct.reviews && selectedProduct.reviews.length > 0 ? (
                <div className="space-y-3">
                  {selectedProduct.reviews.map((r, i) => (
                    <div key={i} className="bg-stone-50 p-3 rounded-xl">
                      <div className="flex justify-between text-xs mb-1">
                        <span className="font-bold">{r.user}</span>
                        <span className="text-yellow-500 flex items-center gap-1">
                          {r.star} <Star size={10} fill="currentColor" />
                        </span>
                      </div>
                      <p className="text-xs text-stone-500">"{r.text}"</p>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-xs text-stone-400 italic">No reviews yet. Be the first!</p>
              )}
            </div>
            <div className="flex items-center gap-4 mt-auto border-t border-stone-100 pt-6">
              <h3 className="text-2xl font-bold text-stone-900">Rp {selectedProduct.price.toLocaleString()}</h3>
              <button
                onClick={() => {
                  addToCart(selectedProduct);
                  setSelectedProduct(null);
                }}
                className="flex-1 bg-stone-900 text-white py-3 rounded-xl font-bold hover:bg-stone-800 transition shadow-lg"
              >
                Add to Bag
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const About = () => (
    <div className="pt-32 pb-20 min-h-screen bg-[#FDFBF7]">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16 animate-fade-in-up">
          <span className="text-orange-600 font-bold tracking-widest text-xs uppercase mb-2 block">Our Story</span>
          <h1 className="text-5xl md:text-6xl font-serif font-bold text-stone-900 mb-6">
            Brewing Stories, <br />
            <span className="italic text-stone-500">One Cup at a Time.</span>
          </h1>
          <p className="text-stone-500 text-lg leading-relaxed">
            LUNAR lahir dari keinginan sederhana: menciptakan ruang di mana waktu berjalan sedikit lebih lambat. Di tengah hiruk pikuk Jakarta Selatan, kami hadir sebagai tempat bernafas bagi mereka yang mencari ketenangan.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-20">
          <div className="h-[400px] rounded-[2.5rem] overflow-hidden shadow-xl group">
            <img src="https://images.pexels.com/photos/2564283/pexels-photo-2564283.jpeg?auto=compress&cs=tinysrgb&w=800" className="w-full h-full object-cover group-hover:scale-105 transition duration-700" alt="Barista brewing" />
          </div>
          <div className="h-[400px] rounded-[2.5rem] overflow-hidden shadow-xl mt-8 md:mt-0 group">
            <img src="https://images.pexels.com/photos/4916562/pexels-photo-4916562.jpeg?auto=compress&cs=tinysrgb&w=800" className="w-full h-full object-cover group-hover:scale-105 transition duration-700" alt="Coffee shop interior" />
          </div>
        </div>

        <div className="bg-stone-900 text-white rounded-[3rem] p-12 text-center shadow-2xl relative overflow-hidden">
          <div className="relative z-10 max-w-2xl mx-auto">
            <Star className="text-orange-500 mx-auto mb-6" fill="currentColor" size={32} />
            <h3 className="text-2xl md:text-3xl font-serif italic mb-6">"Kami percaya bahwa kopi yang enak bisa mengawali percakapan hebat. LUNAR adalah tentang koneksi antar manusia."</h3>
            <p className="font-bold text-orange-200 tracking-widest uppercase text-sm">— Founder of LUNAR.</p>
          </div>
        </div>
      </div>
    </div>
  );

  const Footer = () => (
    <footer className="bg-stone-900 text-white py-16 rounded-t-[3rem] mt-auto shadow-2xl shadow-stone-900/50">
      <div className="container mx-auto px-6 grid md:grid-cols-4 gap-12">
        <div className="md:col-span-2 space-y-4">
          <div className="flex items-center gap-2 font-serif text-2xl font-bold">
            <Coffee size={18} /> LUNAR.
          </div>
          <p className="text-stone-400 text-sm leading-relaxed max-w-xs">Crafting exceptional coffee experiences in the heart of Jakarta. Join us for a cup of tranquility.</p>
          <div className="flex gap-4 text-stone-400 pt-4">
            <Instagram className="hover:text-white transition" />
            <Twitter className="hover:text-white transition" />
            <Facebook className="hover:text-white transition" />
          </div>
        </div>
        <div className="md:col-span-2 bg-stone-800 p-8 rounded-3xl">
          <h4 className="font-bold text-lg mb-2">Stay in the loop</h4>
          <p className="text-stone-400 text-sm mb-4">Get the latest news and special offers directly to your inbox.</p>
          <div className="flex gap-2">
            <div className="relative flex-1">
              <Mail className="absolute left-4 top-3.5 text-stone-500" size={18} />
              <input
                type="email"
                placeholder="Your email address"
                className="w-full bg-stone-900 border border-stone-700 rounded-xl py-3 pl-12 text-sm focus:outline-none focus:border-stone-500 transition text-white placeholder-stone-600"
              />
            </div>
            <button className="bg-white text-stone-900 px-6 py-3 rounded-xl font-bold text-sm hover:bg-stone-200 transition">Subscribe</button>
          </div>
        </div>
      </div>
      <div className="container mx-auto px-6 mt-12 pt-8 border-t border-stone-800 text-center text-stone-500 text-xs">&copy; 2024 LUNAR Coffee Company. All rights reserved.</div>
    </footer>
  );

  if (isAdmin) return <AdminDashboard />;

  return (
    <div className="font-sans text-stone-900 bg-stone-50 min-h-screen flex flex-col selection:bg-orange-200 selection:text-orange-900">
      <style>{`@import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600&family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400&display=swap'); .font-serif { font-family: 'Playfair Display', serif; } .font-sans { font-family: 'Inter', sans-serif; }`}</style>
      <Navbar />
      <main className="flex-grow">
        {activePage === "home" && <Home />}
        {activePage === "menu" && <Menu />}
        {activePage === "reservation" && <ReservationPage />}
        {activePage === "cart" && <Cart />}
        {activePage === "about" && <About />}
      </main>
      <ProductModal />
      <LoginModal />
      <Footer />
    </div>
  );
}
