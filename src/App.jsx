import React, { useState, useMemo } from 'react';
import {
  Home,
  UtensilsCrossed,
  Percent,
  ClipboardList,
  User,
  MapPin,
  Search,
  ChevronRight,
  ChevronLeft,
  Plus,
  Minus,
  Star,
  Flame,
  ShoppingBag,
  Tag,
  CheckCircle2,
  Sparkles,
  X,
  Bike,
  Award
} from 'lucide-react';

const MENU_ITEMS = [
  {
    id: 'barkada-platter',
    name: "Lilia's Barkada Inasal & Wings Platter",
    description: '4pcs Chicken Inasal Pecho/Paa, 12pcs Flavored Wings, Sizzling Pork Sisig, Crispy Fries, 4 Java Rice',
    price: 649,
    rating: 4.9,
    reviews: '1.2k+',
    category: 'Combo Platters',
    badge: 'BEST SELLER',
    popular: true,
    portion: 'Good for 4-5 pax',
    image: 'https://images.unsplash.com/photo-1567620832903-9fc6debc209f?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'signature-inasal',
    name: 'Signature Chicken Inasal (Paa / Pecho)',
    description: 'Charcoal-grilled chicken marinated in lemongrass, calamansi & annatto oil with Java rice & atchara',
    price: 159,
    rating: 4.9,
    reviews: '2.4k+',
    category: 'Chicken Inasal',
    badge: 'HOUSE SPECIAL',
    popular: true,
    portion: '1 Quarter + Java Rice',
    image: 'https://images.unsplash.com/photo-1598515214211-89d3c73ae83b?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'wings-sampler',
    name: '6-Flavor Wings Sampler',
    description: 'Garlic Parmesan, Spicy Buffalo, Hickory BBQ, Honey Glazed, Soy Garlic, Salted Egg',
    price: 349,
    rating: 4.9,
    reviews: '1.5k+',
    category: 'Unli Wings',
    badge: 'FAN FAVORITE',
    popular: false,
    portion: '18pcs Wings',
    image: 'https://images.unsplash.com/photo-1608039755401-742074f0548d?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'lechon-kawali',
    name: 'Sizzling Lechon Kawali with Rice',
    description: 'Crispy pork belly chunks served on a hot plate with signature liver sauce & Java rice',
    price: 169,
    rating: 4.8,
    reviews: '980+',
    category: 'Sizzling & Meals',
    badge: null,
    popular: false,
    portion: 'Regular / Barkada',
    image: 'https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'combi-duo',
    name: "Lilia's Duo: Inasal & Sisig Meal",
    description: 'Charcoal Chicken Inasal paired with sizzling pork sisig, egg & unlimited Java rice',
    price: 199,
    rating: 4.9,
    reviews: '2.1k+',
    category: 'Combo Platters',
    badge: 'SIGNATURE',
    popular: true,
    portion: 'Solo Heavy Meal',
    image: 'https://images.unsplash.com/photo-1562967914-608f82629710?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'sizzling-sisig',
    name: 'Sizzling Pork Sisig Meal',
    description: 'Chopped crispy maskara, calamansi, chili peppers, egg & steamed garlic rice',
    price: 149,
    rating: 4.8,
    reviews: '1.1k+',
    category: 'Sizzling & Meals',
    badge: null,
    popular: true,
    portion: 'Solo Sizzling',
    image: 'https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'wintermelon-milktea',
    name: 'Classic Wintermelon Milktea',
    description: 'Brewed Assam black tea with caramelized wintermelon syrup and chewy tapioca pearls',
    price: 95,
    rating: 4.8,
    reviews: '850+',
    category: 'Shakes & Drinks',
    badge: null,
    popular: false,
    portion: '22oz Large',
    image: 'https://images.unsplash.com/photo-1558857563-b371033873b8?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'unli-wings-pass',
    name: 'Unli Wings & Rice Dine-In Voucher',
    description: 'Unlimited chicken wings across 8 signature flavors + unli rice & iced tea',
    price: 299,
    rating: 5.0,
    reviews: '3.4k+',
    category: 'Barkada Feasts',
    badge: 'UNLI DEAL',
    popular: false,
    portion: 'Per Head Pass',
    image: 'https://images.unsplash.com/photo-1569058242253-92a9c755a0ec?auto=format&fit=crop&w=600&q=80'
  }
];

const CATEGORIES = [
  'All',
  'Chicken Inasal',
  'Combo Platters',
  'Unli Wings',
  'Sizzling & Meals',
  'Barkada Feasts',
  'Shakes & Drinks'
];

const COMBO_MAINS = [
  { id: 'inasal', name: 'Charcoal Chicken Inasal (Paa)', addon: 0 },
  { id: 'wings', name: 'Garlic Parmesan Wings (4pcs)', addon: 0 },
  { id: 'sisig', name: 'Sizzling Pork Sisig', addon: 15 },
  { id: 'kawali', name: 'Lechon Kawali', addon: 20 }
];

const COMBO_SIDES = [
  { id: 'javarice', name: 'Java Rice with Chicken Oil', addon: 0 },
  { id: 'garlicrice', name: 'Garlic Rice', addon: 10 },
  { id: 'fries', name: 'French Fries', addon: 15 }
];

const COMBO_SAUCES = [
  'Spiced Sinamak & Toyomansi',
  'Spicy Buffalo',
  'Hickory BBQ',
  'Garlic Aioli'
];

const COMBO_DRINKS = [
  { id: 'icedtea', name: 'House Blend Iced Tea', addon: 0 },
  { id: 'mangoshake', name: 'Ripe Mango Shake', addon: 25 },
  { id: 'milktea', name: 'Classic Wintermelon Milktea', addon: 25 }
];

const PROMO_CODES = {
  LILIAS50: { discount: 50, label: "₱50 OFF Lilia's Welcome Voucher" },
  INASAL20: { discount: 100, label: '₱100 OFF Barkada Feast' },
  UNLIWINGS: { discount: 40, label: '₱40 OFF Wings Craving' }
};

export default function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [address, setAddress] = useState('Lapu-Lapu City, Cebu');
  const [showAddressModal, setShowAddressModal] = useState(false);
  const [points, setPoints] = useState(420);

  // Combo Builder State
  const [selectedMain, setSelectedMain] = useState(COMBO_MAINS[0]);
  const [selectedSide, setSelectedSide] = useState(COMBO_SIDES[0]);
  const [selectedSauce, setSelectedSauce] = useState(COMBO_SAUCES[0]);
  const [selectedDrink, setSelectedDrink] = useState(COMBO_DRINKS[0]);

  // Basket & Checkout State
  const [basket, setBasket] = useState([
    {
      id: 'barkada-platter',
      name: "Lilia's Barkada Inasal & Wings Platter",
      subtitle: 'Chicken Inasal, Garlic Parmesan Wings, Sisig',
      price: 649,
      qty: 1,
      image: 'https://images.unsplash.com/photo-1567620832903-9fc6debc209f?auto=format&fit=crop&w=600&q=80'
    },
    {
      id: 'wintermelon-milktea',
      name: 'Classic Wintermelon Milktea',
      subtitle: '22oz Large • With Pearls',
      price: 95,
      qty: 1,
      image: 'https://images.unsplash.com/photo-1558857563-b371033873b8?auto=format&fit=crop&w=600&q=80'
    }
  ]);
  const [showBasket, setShowBasket] = useState(false);
  const [promoInput, setPromoInput] = useState('LILIAS50');
  const [appliedPromo, setAppliedPromo] = useState('LILIAS50');
  const [paymentMethod, setPaymentMethod] = useState('GCash');
  const [toastMessage, setToastMessage] = useState(null);

  // Orders State
  const [orders, setOrders] = useState([
    {
      id: 'LIL-2026-884',
      date: 'Today, 12:15 PM',
      items: "1x Lilia's Duo: Inasal & Sisig Meal, 1x Wintermelon Milktea",
      total: 343,
      status: 'Delivered',
      eta: 'Completed'
    }
  ]);

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 2400);
  };

  const comboTotal = useMemo(() => {
    return 189 + selectedMain.addon + selectedSide.addon + selectedDrink.addon;
  }, [selectedMain, selectedSide, selectedDrink]);

  const filteredMenu = useMemo(() => {
    return MENU_ITEMS.filter((item) => {
      const matchesCat =
        selectedCategory === 'All' || item.category === selectedCategory;
      const matchesSearch =
        item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.description.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCat && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  const addToBasket = (item) => {
    setBasket((prev) => {
      const existing = prev.find((i) => i.id === item.id);
      if (existing) {
        return prev.map((i) =>
          i.id === item.id ? { ...i, qty: i.qty + 1 } : i
        );
      }
      return [
        ...prev,
        {
          id: item.id,
          name: item.name,
          subtitle: item.portion || item.subtitle || 'Standard Serving',
          price: item.price,
          qty: 1,
          image: item.image
        }
      ];
    });
    showToast(`Added ${item.name} to basket`);
  };

  const addCustomCombo = () => {
    const comboId = `custom-${selectedMain.id}-${selectedSide.id}-${selectedSauce}-${selectedDrink.id}`;
    const subtitle = `${selectedMain.name} + ${selectedSide.name} (${selectedSauce}) + ${selectedDrink.name}`;
    setBasket((prev) => {
      const existing = prev.find((i) => i.id === comboId);
      if (existing) {
        return prev.map((i) =>
          i.id === comboId ? { ...i, qty: i.qty + 1 } : i
        );
      }
      return [
        ...prev,
        {
          id: comboId,
          name: "Lilia's Custom Duo Combo",
          subtitle,
          price: comboTotal,
          qty: 1,
          image: 'https://images.unsplash.com/photo-1562967914-608f82629710?auto=format&fit=crop&w=600&q=80'
        }
      ];
    });
    showToast(`Custom Combo (₱${comboTotal}) added!`);
    setShowBasket(true);
  };

  const updateQty = (id, delta) => {
    setBasket((prev) =>
      prev
        .map((item) =>
          item.id === id ? { ...item, qty: Math.max(0, item.qty + delta) } : item
        )
        .filter((item) => item.qty > 0)
    );
  };

  const basketCount = basket.reduce((sum, item) => sum + item.qty, 0);
  const subtotal = basket.reduce((sum, item) => sum + item.price * item.qty, 0);
  const deliveryFee = subtotal > 0 ? 49 : 0;
  const promoDiscount =
    appliedPromo && PROMO_CODES[appliedPromo] && subtotal > 0
      ? PROMO_CODES[appliedPromo].discount
      : 0;
  const grandTotal = Math.max(0, subtotal + deliveryFee - promoDiscount);

  const handleApplyPromo = () => {
    const code = promoInput.trim().toUpperCase();
    if (PROMO_CODES[code]) {
      setAppliedPromo(code);
      showToast(`Promo ${code} applied!`);
    } else {
      showToast('Invalid promo code. Try LILIAS50 or INASAL20');
    }
  };

  const handlePlaceOrder = () => {
    if (basket.length === 0) return;
    const summaryText = basket.map((i) => `${i.qty}x ${i.name}`).join(', ');
    const newOrder = {
      id: `LIL-2026-${Math.floor(100 + Math.random() * 900)}`,
      date: 'Just now',
      items: summaryText,
      total: grandTotal,
      status: 'Grilling Your Inasal',
      eta: '30-40 mins'
    };
    setOrders([newOrder, ...orders]);
    setPoints((p) => p + Math.floor(grandTotal / 10));
    setBasket([]);
    setShowBasket(false);
    setActiveTab('orders');
    showToast("Order placed! Lilia's grill is firing up your meal.");
  };

  return (
    <div className="min-h-screen bg-[#F9F6F2] text-[#2C1810] flex flex-col max-w-md mx-auto relative shadow-2xl border-x border-[#E8DFD5]">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed top-4 left-1/2 -translate-x-1/2 z-50 bg-[#2C1810] text-white px-4 py-2.5 rounded-full shadow-xl flex items-center gap-2 text-xs font-semibold animate-bounce">
          <Flame className="w-4 h-4 text-[#E85A2A]" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Top Header */}
      <header className="sticky top-0 z-30 bg-[#F9F6F2]/95 backdrop-blur-md px-4 pt-safe pb-3 border-b border-[#EFE7DE]">
        <div className="flex items-center justify-between pt-2">
          <button
            onClick={() => setShowAddressModal(true)}
            className="flex items-center gap-2 text-left active:opacity-75"
          >
            <div className="w-9 h-9 rounded-full bg-[#E85A2A]/10 flex items-center justify-center text-[#E85A2A]">
              <MapPin className="w-5 h-5" />
            </div>
            <div>
              <p className="text-[11px] font-medium text-[#8C7365]">Deliver to:</p>
              <p className="text-xs font-bold text-[#2C1810] flex items-center gap-1">
                {address}
                <ChevronRight className="w-3.5 h-3.5 text-[#E85A2A]" />
              </p>
            </div>
          </button>

          <div className="flex items-center gap-2.5">
            <div className="text-right">
              <p className="text-[11px] font-semibold text-[#5D473A]">Hi, Foodie!</p>
              <p className="text-xs font-extrabold text-[#E85A2A]">{points} pts</p>
            </div>
            <button
              onClick={() => setShowBasket(true)}
              className="relative w-10 h-10 rounded-full bg-[#2C1810] text-white flex items-center justify-center shadow-md active:scale-95 transition"
              aria-label="Open Basket"
            >
              <ShoppingBag className="w-4 h-4" />
              {basketCount > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-[#E85A2A] text-white text-[10px] font-bold flex items-center justify-center border-2 border-[#F9F6F2]">
                  {basketCount}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Search Input */}
        {(activeTab === 'home' || activeTab === 'menu') && (
          <div className="mt-3 relative">
            <Search className="w-4 h-4 text-[#9B8579] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                if (activeTab === 'home' && e.target.value.trim()) {
                  setActiveTab('menu');
                }
              }}
              placeholder="Search chicken inasal, wings, sizzling..."
              className="w-full bg-white border border-[#E6DDD3] rounded-xl pl-10 pr-8 py-2.5 text-xs font-medium placeholder-[#9B8579] focus:outline-none focus:border-[#E85A2A]"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#9B8579]"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        )}
      </header>

      {/* Main Scrollable Viewport */}
      <main className="flex-1 overflow-y-auto pb-28 px-4 pt-3 space-y-5">
        {/* HOME TAB */}
        {activeTab === 'home' && (
          <>
            {/* Brand Strip */}
            <div className="flex items-center justify-between bg-white px-3.5 py-2.5 rounded-2xl border border-[#EFE7DE] shadow-sm">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#E85A2A] to-[#B83912] flex items-center justify-center text-white shadow">
                  <Flame className="w-5 h-5 fill-current" />
                </div>
                <div>
                  <h1 className="text-sm font-extrabold tracking-tight text-[#2C1810]">
                    Lilia's - House of Inasal
                  </h1>
                  <p className="text-[11px] text-[#7D6557] font-medium">
                    Authentic Charcoal Inasal, Wings & Sizzling
                  </p>
                </div>
              </div>
              <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                Open Now
              </span>
            </div>

            {/* Hero Promo Banner */}
            <div className="relative rounded-2xl overflow-hidden bg-[#2C1810] text-white shadow-lg">
              <img
                src="https://images.unsplash.com/photo-1598515214211-89d3c73ae83b?auto=format&fit=crop&w=800&q=80"
                alt="Lilia's Barkada Inasal Feast"
                className="absolute inset-0 w-full h-full object-cover opacity-45"
              />
              <div className="relative z-10 p-5 bg-gradient-to-r from-[#2C1810]/95 via-[#2C1810]/75 to-transparent">
                <span className="inline-block text-[10px] font-extrabold uppercase tracking-wider bg-[#E85A2A] text-white px-2.5 py-0.5 rounded-full mb-2">
                  Limited Promo
                </span>
                <h2 className="text-lg font-extrabold leading-tight">
                  LILIA'S BARKADA
                  <br />
                  INASAL FEAST
                </h2>
                <p className="text-2xl font-black text-[#FFB03A] mt-0.5">
                  20% OFF
                </p>
                <p className="text-[11px] text-[#E6D9CE] mt-1">
                  Charcoal Inasal, Wings & Platters from ₱499
                </p>
                <button
                  onClick={() => {
                    setSelectedCategory('Barkada Feasts');
                    setActiveTab('menu');
                  }}
                  className="mt-3 bg-[#E85A2A] hover:bg-[#D1491B] text-white text-xs font-bold px-4 py-2 rounded-xl shadow active:scale-95 transition"
                >
                  Order Feast Now
                </button>
              </div>
            </div>

            {/* Category Chips */}
            <div>
              <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => {
                      setSelectedCategory(cat);
                      if (cat !== 'All') setActiveTab('menu');
                    }}
                    className={`whitespace-nowrap px-3.5 py-1.5 rounded-full text-xs font-bold transition ${
                      selectedCategory === cat
                        ? 'bg-[#E85A2A] text-white shadow-sm'
                        : 'bg-white text-[#5D473A] border border-[#E6DDD3]'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* Quick Mix & Match Card */}
            <button
              onClick={() => setActiveTab('combo')}
              className="w-full bg-[#FFF5EB] border border-[#F5D3B3] rounded-2xl p-4 flex items-center justify-between text-left shadow-sm active:scale-[0.99] transition"
            >
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-xl bg-[#E85A2A] text-white flex items-center justify-center shadow">
                  <Sparkles className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#E85A2A]">
                    Quick Mix & Match • ₱189 Base
                  </span>
                  <h3 className="text-sm font-extrabold text-[#2C1810]">
                    Build Your Own Inasal Meal!
                  </h3>
                  <p className="text-xs text-[#7D6557]">
                    Choose Inasal/Main + Java Rice + Sauce + Drink
                  </p>
                </div>
              </div>
              <ChevronRight className="w-5 h-5 text-[#E85A2A]" />
            </button>

            {/* Popular Today Grid */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-base font-extrabold text-[#2C1810]">
                  Popular Today
                </h3>
                <button
                  onClick={() => setActiveTab('menu')}
                  className="text-xs font-bold text-[#E85A2A]"
                >
                  See Full Menu
                </button>
              </div>
              <div className="grid grid-cols-2 gap-3">
                {MENU_ITEMS.filter((i) => i.popular).map((item) => (
                  <div
                    key={item.id}
                    className="bg-white rounded-2xl p-2.5 border border-[#EFE7DE] shadow-sm flex flex-col justify-between"
                  >
                    <div>
                      <div className="relative h-28 rounded-xl overflow-hidden mb-2.5">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-full h-full object-cover"
                        />
                        {item.badge && (
                          <span className="absolute top-2 left-2 bg-[#E85A2A] text-white text-[9px] font-extrabold px-2 py-0.5 rounded-md shadow">
                            {item.badge}
                          </span>
                        )}
                      </div>
                      <h4 className="text-xs font-extrabold text-[#2C1810] line-clamp-2 leading-snug">
                        {item.name}
                      </h4>
                      <p className="text-[10px] text-[#8C7365] mt-0.5 line-clamp-1">
                        {item.portion}
                      </p>
                    </div>
                    <div className="flex items-center justify-between mt-3 pt-2 border-t border-[#F4ECE3]">
                      <span className="text-sm font-extrabold text-[#E85A2A]">
                        ₱{item.price}
                      </span>
                      <button
                        onClick={() => addToBasket(item)}
                        className="w-7 h-7 rounded-lg bg-[#E85A2A] text-white flex items-center justify-center shadow active:scale-90 transition"
                        aria-label={`Add ${item.name}`}
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </>
        )}

        {/* MENU TAB */}
        {activeTab === 'menu' && (
          <div className="space-y-4">
            {/* Category Tabs */}
            <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`whitespace-nowrap px-3.5 py-1.5 rounded-full text-xs font-bold transition ${
                    selectedCategory === cat
                      ? 'bg-[#E85A2A] text-white shadow-sm'
                      : 'bg-white text-[#5D473A] border border-[#E6DDD3]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Create Your Combo Banner */}
            <div
              onClick={() => setActiveTab('combo')}
              className="cursor-pointer bg-gradient-to-r from-[#2C1810] to-[#4A281A] text-white rounded-2xl p-4 flex items-center justify-between shadow-md"
            >
              <div>
                <p className="text-[10px] font-extrabold text-[#FFB03A] uppercase tracking-wider">
                  CREATE YOUR INASAL COMBO
                </p>
                <p className="text-xs text-[#F3E9E0] mt-0.5">
                  Mix Chicken Inasal with Java rice & drink for only{' '}
                  <span className="font-extrabold text-white">₱189!</span>
                </p>
              </div>
              <span className="bg-[#E85A2A] text-white text-[11px] font-bold px-3 py-1.5 rounded-xl shrink-0">
                Customize
              </span>
            </div>

            {/* Menu List */}
            <div className="space-y-3">
              {filteredMenu.length === 0 ? (
                <div className="text-center py-12 bg-white rounded-2xl border border-[#EFE7DE]">
                  <p className="text-sm font-bold text-[#5D473A]">
                    No dishes matched "{searchQuery}"
                  </p>
                  <button
                    onClick={() => {
                      setSearchQuery('');
                      setSelectedCategory('All');
                    }}
                    className="mt-2 text-xs font-bold text-[#E85A2A]"
                  >
                    Reset Filters
                  </button>
                </div>
              ) : (
                filteredMenu.map((item) => (
                  <div
                    key={item.id}
                    className="bg-white rounded-2xl p-3 border border-[#EFE7DE] shadow-sm flex gap-3"
                  >
                    <div className="relative w-24 h-24 rounded-xl overflow-hidden shrink-0">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover"
                      />
                      {item.badge && (
                        <span className="absolute bottom-1 left-1 right-1 text-center bg-[#E85A2A] text-white text-[8px] font-extrabold py-0.5 rounded">
                          {item.badge}
                        </span>
                      )}
                    </div>
                    <div className="flex-1 flex flex-col justify-between">
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <h4 className="text-xs font-extrabold text-[#2C1810] leading-snug">
                            {item.name}
                          </h4>
                          <span className="text-xs font-extrabold text-[#2C1810] shrink-0">
                            ₱{item.price}
                          </span>
                        </div>
                        <p className="text-[11px] text-[#7D6557] line-clamp-2 mt-0.5">
                          {item.description}
                        </p>
                      </div>

                      <div className="flex items-center justify-between mt-2">
                        <div className="flex items-center gap-1 text-[11px] font-bold text-[#5D473A]">
                          <Star className="w-3.5 h-3.5 text-[#FFB03A] fill-current" />
                          <span>{item.rating}</span>
                          <span className="text-[#9B8579] font-normal">
                            ({item.reviews})
                          </span>
                        </div>
                        <button
                          onClick={() => addToBasket(item)}
                          className="w-7 h-7 rounded-lg bg-[#E85A2A] text-white flex items-center justify-center shadow active:scale-90 transition"
                        >
                          <Plus className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {/* BUILD COMBO TAB */}
        {activeTab === 'combo' && (
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <button
                onClick={() => setActiveTab('home')}
                className="w-8 h-8 rounded-full bg-white border border-[#E6DDD3] flex items-center justify-center"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <div>
                <h2 className="text-base font-extrabold text-[#2C1810]">
                  Build Your Duo Combo
                </h2>
                <p className="text-[11px] text-[#7D6557]">
                  4-Step Custom Lilia's Inasal Meal
                </p>
              </div>
            </div>

            <div className="relative h-40 rounded-2xl overflow-hidden shadow-md">
              <img
                src="https://images.unsplash.com/photo-1598515214211-89d3c73ae83b?auto=format&fit=crop&w=800&q=80"
                alt="Custom Duo Combo"
                className="w-full h-full object-cover"
              />
              <div className="absolute bottom-3 left-3 bg-[#2C1810]/90 text-white px-3 py-1 rounded-xl text-xs font-extrabold">
                ₱189 Base Price • Live Total: ₱{comboTotal}
              </div>
            </div>

            {/* Step 1: Main */}
            <div className="bg-white rounded-2xl p-4 border border-[#EFE7DE] space-y-2.5">
              <h3 className="text-xs font-extrabold text-[#2C1810] uppercase tracking-wider">
                1. Choose Main (Select 1)
              </h3>
              {COMBO_MAINS.map((main) => (
                <button
                  key={main.id}
                  onClick={() => setSelectedMain(main)}
                  className={`w-full flex items-center justify-between p-2.5 rounded-xl border text-left text-xs transition ${
                    selectedMain.id === main.id
                      ? 'border-[#E85A2A] bg-[#FFF5EB] font-bold'
                      : 'border-[#EFE7DE] text-[#5D473A]'
                  }`}
                >
                  <span>{main.name}</span>
                  <span className="text-[#E85A2A] font-bold">
                    {main.addon > 0 ? `+₱${main.addon}` : 'Included'}
                  </span>
                </button>
              ))}
            </div>

            {/* Step 2: Side */}
            <div className="bg-white rounded-2xl p-4 border border-[#EFE7DE] space-y-2.5">
              <h3 className="text-xs font-extrabold text-[#2C1810] uppercase tracking-wider">
                2. Choose Side (Select 1)
              </h3>
              {COMBO_SIDES.map((side) => (
                <button
                  key={side.id}
                  onClick={() => setSelectedSide(side)}
                  className={`w-full flex items-center justify-between p-2.5 rounded-xl border text-left text-xs transition ${
                    selectedSide.id === side.id
                      ? 'border-[#E85A2A] bg-[#FFF5EB] font-bold'
                      : 'border-[#EFE7DE] text-[#5D473A]'
                  }`}
                >
                  <span>{side.name}</span>
                  <span className="text-[#E85A2A] font-bold">
                    {side.addon > 0 ? `+₱${side.addon}` : 'Included'}
                  </span>
                </button>
              ))}
            </div>

            {/* Step 3: Flavor / Sauce */}
            <div className="bg-white rounded-2xl p-4 border border-[#EFE7DE] space-y-2.5">
              <h3 className="text-xs font-extrabold text-[#2C1810] uppercase tracking-wider">
                3. Choose Sauce / Dip
              </h3>
              <div className="grid grid-cols-2 gap-2">
                {COMBO_SAUCES.map((sauce) => (
                  <button
                    key={sauce}
                    onClick={() => setSelectedSauce(sauce)}
                    className={`p-2.5 rounded-xl border text-xs font-bold transition ${
                      selectedSauce === sauce
                        ? 'border-[#E85A2A] bg-[#E85A2A] text-white'
                        : 'border-[#EFE7DE] text-[#5D473A]'
                    }`}
                  >
                    {sauce}
                  </button>
                ))}
              </div>
            </div>

            {/* Step 4: Drink */}
            <div className="bg-white rounded-2xl p-4 border border-[#EFE7DE] space-y-2.5">
              <h3 className="text-xs font-extrabold text-[#2C1810] uppercase tracking-wider">
                4. Choose Drink
              </h3>
              {COMBO_DRINKS.map((drink) => (
                <button
                  key={drink.id}
                  onClick={() => setSelectedDrink(drink)}
                  className={`w-full flex items-center justify-between p-2.5 rounded-xl border text-left text-xs transition ${
                    selectedDrink.id === drink.id
                      ? 'border-[#E85A2A] bg-[#FFF5EB] font-bold'
                      : 'border-[#EFE7DE] text-[#5D473A]'
                  }`}
                >
                  <span>{drink.name}</span>
                  <span className="text-[#E85A2A] font-bold">
                    {drink.addon > 0 ? `+₱${drink.addon}` : 'Included'}
                  </span>
                </button>
              ))}
            </div>

            <button
              onClick={addCustomCombo}
              className="w-full bg-[#E85A2A] hover:bg-[#D1491B] text-white font-extrabold text-sm py-3.5 rounded-2xl shadow-lg active:scale-[0.99] transition"
            >
              Add to Basket — ₱{comboTotal}
            </button>
          </div>
        )}

        {/* ORDERS TAB */}
        {activeTab === 'orders' && (
          <div className="space-y-4">
            <h2 className="text-base font-extrabold text-[#2C1810]">
              Your Lilia's Orders
            </h2>
            {orders.map((order, idx) => (
              <div
                key={order.id}
                className="bg-white rounded-2xl p-4 border border-[#EFE7DE] shadow-sm space-y-3"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-xs font-extrabold text-[#2C1810]">
                      {order.id}
                    </span>
                    <p className="text-[11px] text-[#8C7365]">{order.date}</p>
                  </div>
                  <span
                    className={`text-[10px] font-extrabold px-2.5 py-1 rounded-full ${
                      idx === 0 && order.status !== 'Delivered'
                        ? 'bg-[#FFF5EB] text-[#E85A2A] border border-[#F5D3B3]'
                        : 'bg-emerald-50 text-emerald-700'
                    }`}
                  >
                    {order.status}
                  </span>
                </div>

                {idx === 0 && order.status !== 'Delivered' && (
                  <div className="bg-[#F9F6F2] p-3 rounded-xl space-y-2">
                    <div className="flex items-center justify-between text-xs font-bold">
                      <span className="flex items-center gap-1.5 text-[#E85A2A]">
                        <Bike className="w-4 h-4 animate-pulse" />
                        Kitchen Grilling Your Chicken Inasal
                      </span>
                      <span>ETA: {order.eta}</span>
                    </div>
                    <div className="w-full bg-[#E6DDD3] h-2 rounded-full overflow-hidden">
                      <div className="bg-[#E85A2A] h-full w-2/3 rounded-full animate-pulse" />
                    </div>
                  </div>
                )}

                <p className="text-xs text-[#5D473A] leading-relaxed">
                  {order.items}
                </p>

                <div className="flex items-center justify-between pt-2 border-t border-[#F4ECE3]">
                  <span className="text-xs font-bold text-[#7D6557]">
                    Total Paid
                  </span>
                  <span className="text-sm font-extrabold text-[#2C1810]">
                    ₱{order.total.toFixed(2)}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* PROFILE TAB */}
        {activeTab === 'profile' && (
          <div className="space-y-4">
            <div className="bg-[#2C1810] text-white rounded-2xl p-5 shadow-lg">
              <div className="flex items-center gap-3.5">
                <div className="w-14 h-14 rounded-2xl bg-[#E85A2A] flex items-center justify-center text-xl font-black">
                  LI
                </div>
                <div>
                  <h2 className="text-base font-extrabold">Lilia's VIP Foodie</h2>
                  <p className="text-xs text-[#D8C7BA]">+63 917 ••• 8291</p>
                  <div className="mt-1.5 inline-flex items-center gap-1.5 bg-white/10 px-2.5 py-0.5 rounded-full text-[11px] font-bold text-[#FFB03A]">
                    <Award className="w-3.5 h-3.5" />
                    <span>{points} Inasal Points</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-4 border border-[#EFE7DE] space-y-3 text-xs">
              <h3 className="font-extrabold text-[#2C1810] uppercase tracking-wider text-[11px]">
                Lilia's - House of Inasal Info
              </h3>
              <div className="flex items-center justify-between py-1.5 border-b border-[#F4ECE3]">
                <span className="text-[#7D6557]">Brand</span>
                <span className="font-bold text-[#E85A2A]">
                  Lilia's - House of Inasal
                </span>
              </div>
              <div className="flex items-center justify-between py-1.5 border-b border-[#F4ECE3]">
                <span className="text-[#7D6557]">Dine-In & Delivery Hours</span>
                <span className="font-bold">10:00 AM – 11:00 PM Daily</span>
              </div>
              <div className="flex items-center justify-between py-1.5">
                <span className="text-[#7D6557]">Active Vouchers</span>
                <span className="font-bold text-emerald-700">
                  LILIAS50 • INASAL20
                </span>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Bottom Navigation Bar */}
      <nav className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-md bg-white/95 backdrop-blur-md border-t border-[#EFE7DE] px-2 pt-2 pb-safe z-30">
        <div className="grid grid-cols-5 items-center">
          {[
            { id: 'home', label: 'Home', icon: Home },
            { id: 'menu', label: 'Menu', icon: UtensilsCrossed },
            { id: 'combo', label: 'Build Combo', icon: Percent },
            { id: 'orders', label: 'Orders', icon: ClipboardList },
            { id: 'profile', label: 'Profile', icon: User }
          ].map((nav) => {
            const Icon = nav.icon;
            const isActive = activeTab === nav.id;
            return (
              <button
                key={nav.id}
                onClick={() => setActiveTab(nav.id)}
                className={`flex flex-col items-center justify-center py-1 gap-1 transition ${
                  isActive ? 'text-[#E85A2A]' : 'text-[#8C7365]'
                }`}
              >
                <Icon className={`w-5 h-5 ${isActive ? 'stroke-[2.5]' : ''}`} />
                <span className="text-[10px] font-bold">{nav.label}</span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* Basket Drawer Modal */}
      {showBasket && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-end justify-center">
          <div className="bg-[#F9F6F2] w-full max-w-md rounded-t-3xl max-h-[90vh] flex flex-col overflow-hidden shadow-2xl">
            <div className="px-5 py-4 bg-white border-b border-[#EFE7DE] flex items-center justify-between">
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setShowBasket(false)}
                  className="w-8 h-8 rounded-full bg-[#F9F6F2] flex items-center justify-center"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <h3 className="text-sm font-extrabold text-[#2C1810]">
                  My Basket ({basketCount} {basketCount === 1 ? 'Item' : 'Items'})
                </h3>
              </div>
              <button
                onClick={() => setShowBasket(false)}
                className="text-xs font-bold text-[#8C7365]"
              >
                Close
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {/* Delivery Summary */}
              <div className="bg-white p-3.5 rounded-2xl border border-[#EFE7DE] flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <MapPin className="w-5 h-5 text-[#E85A2A]" />
                  <div>
                    <p className="text-[11px] text-[#8C7365]">Deliver to:</p>
                    <p className="text-xs font-extrabold">{address}</p>
                    <p className="text-[10px] text-emerald-700 font-semibold">
                      35–45 mins • Standard Delivery
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => setShowAddressModal(true)}
                  className="text-xs font-bold text-[#E85A2A]"
                >
                  Edit
                </button>
              </div>

              {/* Basket Items */}
              {basket.length === 0 ? (
                <div className="text-center py-10 bg-white rounded-2xl border border-[#EFE7DE]">
                  <p className="text-sm font-bold text-[#5D473A]">
                    Your basket is empty
                  </p>
                  <button
                    onClick={() => {
                      setShowBasket(false);
                      setActiveTab('menu');
                    }}
                    className="mt-3 bg-[#E85A2A] text-white text-xs font-bold px-4 py-2 rounded-xl"
                  >
                    Browse Chicken Inasal & Platters
                  </button>
                </div>
              ) : (
                <div className="space-y-2.5">
                  {basket.map((item) => (
                    <div
                      key={item.id}
                      className="bg-white p-3 rounded-2xl border border-[#EFE7DE] flex items-center gap-3"
                    >
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-14 h-14 rounded-xl object-cover shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <h4 className="text-xs font-extrabold text-[#2C1810] truncate">
                          {item.name}
                        </h4>
                        <p className="text-[10px] text-[#8C7365] truncate">
                          {item.subtitle}
                        </p>
                        <p className="text-xs font-extrabold text-[#E85A2A] mt-1">
                          ₱{(item.price * item.qty).toFixed(2)}
                        </p>
                      </div>
                      <div className="flex items-center gap-2 bg-[#F9F6F2] px-2 py-1 rounded-xl border border-[#E6DDD3]">
                        <button
                          onClick={() => updateQty(item.id, -1)}
                          className="w-5 h-5 flex items-center justify-center text-[#2C1810]"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="text-xs font-extrabold w-4 text-center">
                          {item.qty}
                        </span>
                        <button
                          onClick={() => updateQty(item.id, 1)}
                          className="w-5 h-5 flex items-center justify-center text-[#E85A2A]"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Promo Code */}
              {basket.length > 0 && (
                <>
                  <div className="bg-white p-3.5 rounded-2xl border border-[#EFE7DE] space-y-2">
                    <div className="flex items-center gap-2">
                      <Tag className="w-4 h-4 text-[#E85A2A]" />
                      <span className="text-xs font-extrabold">Promo Code</span>
                    </div>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={promoInput}
                        onChange={(e) => setPromoInput(e.target.value)}
                        placeholder="Enter LILIAS50"
                        className="flex-1 bg-[#F9F6F2] border border-[#E6DDD3] rounded-xl px-3 py-2 text-xs font-bold uppercase"
                      />
                      <button
                        onClick={handleApplyPromo}
                        className="bg-[#2C1810] text-white text-xs font-bold px-4 rounded-xl"
                      >
                        Apply
                      </button>
                    </div>
                    {appliedPromo && PROMO_CODES[appliedPromo] && (
                      <p className="text-[11px] font-bold text-emerald-700 flex items-center gap-1">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        {appliedPromo} applied (-₱
                        {PROMO_CODES[appliedPromo].discount})
                      </p>
                    )}
                  </div>

                  {/* Payment Summary */}
                  <div className="bg-white p-4 rounded-2xl border border-[#EFE7DE] space-y-2 text-xs">
                    <h4 className="font-extrabold text-[#2C1810] mb-1">
                      Payment Summary
                    </h4>
                    <div className="flex justify-between text-[#7D6557]">
                      <span>Subtotal</span>
                      <span className="font-bold text-[#2C1810]">
                        ₱{subtotal.toFixed(2)}
                      </span>
                    </div>
                    <div className="flex justify-between text-[#7D6557]">
                      <span>Delivery Fee</span>
                      <span className="font-bold text-[#2C1810]">
                        ₱{deliveryFee.toFixed(2)}
                      </span>
                    </div>
                    {promoDiscount > 0 && (
                      <div className="flex justify-between text-emerald-700 font-bold">
                        <span>Promo Discount</span>
                        <span>-₱{promoDiscount.toFixed(2)}</span>
                      </div>
                    )}
                    <div className="flex justify-between text-sm font-extrabold text-[#2C1810] pt-2 border-t border-[#F4ECE3]">
                      <span>Total</span>
                      <span className="text-[#E85A2A]">
                        ₱{grandTotal.toFixed(2)}
                      </span>
                    </div>
                  </div>

                  {/* Payment Method */}
                  <div className="bg-white p-3.5 rounded-2xl border border-[#EFE7DE] space-y-2">
                    <p className="text-xs font-extrabold">Payment Method</p>
                    <div className="grid grid-cols-3 gap-2">
                      {['GCash', 'Maya', 'COD'].map((method) => (
                        <button
                          key={method}
                          onClick={() => setPaymentMethod(method)}
                          className={`py-2 rounded-xl border text-xs font-extrabold transition ${
                            paymentMethod === method
                              ? 'border-[#E85A2A] bg-[#FFF5EB] text-[#E85A2A]'
                              : 'border-[#EFE7DE] text-[#5D473A]'
                          }`}
                        >
                          {method}
                        </button>
                      ))}
                    </div>
                  </div>
                </>
              )}
            </div>

            {basket.length > 0 && (
              <div className="p-4 bg-white border-t border-[#EFE7DE] pb-safe">
                <button
                  onClick={handlePlaceOrder}
                  className="w-full bg-[#E85A2A] hover:bg-[#D1491B] text-white font-extrabold text-sm py-3.5 rounded-2xl shadow-lg active:scale-[0.99] transition"
                >
                  Place Order • ₱{grandTotal.toFixed(2)}
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Address Modal */}
      {showAddressModal && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-sm rounded-3xl p-5 space-y-4 shadow-2xl">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-extrabold text-[#2C1810]">
                Delivery Address
              </h3>
              <button onClick={() => setShowAddressModal(false)}>
                <X className="w-4 h-4 text-[#8C7365]" />
              </button>
            </div>
            <input
              type="text"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              className="w-full bg-[#F9F6F2] border border-[#E6DDD3] rounded-xl px-3.5 py-2.5 text-xs font-bold"
            />
            <div className="space-y-1.5">
              {[
                'Lapu-Lapu City, Cebu',
                'Mactan Newtown, Lapu-Lapu City',
                'Poblacion, Lapu-Lapu City'
              ].map((preset) => (
                <button
                  key={preset}
                  onClick={() => {
                    setAddress(preset);
                    setShowAddressModal(false);
                  }}
                  className="w-full text-left text-xs font-medium p-2.5 rounded-xl hover:bg-[#FFF5EB] text-[#5D473A]"
                >
                  {preset}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
