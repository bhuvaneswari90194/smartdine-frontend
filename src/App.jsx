import { useEffect, useMemo, useRef, useState } from 'react'
import './App.css'
import { Link, NavLink, Route, Routes, useNavigate, useParams, useSearchParams } from 'react-router-dom'
import {
  ArrowDownRight, ArrowLeft, ArrowRight, BadgeCheck, Bell, Bike, Check, ChefHat,
  ChevronDown, CircleHelp, Clock3, Coffee, CreditCard, Flame, Heart, Leaf, LogIn,
  Minus, Package, Plus, QrCode, Search, ShieldCheck, ShoppingBag, ShoppingCart,
  SlidersHorizontal, Sparkles, Star, Trash2, TrendingUp, Utensils, Wallet, X,
  LayoutDashboard, ClipboardList, Boxes, ChartNoAxesCombined, Settings, LogOut,
  CircleUserRound, Salad, ScanLine, Smartphone, ReceiptText, RefreshCw, Sun, Moon, Camera, CameraOff
} from 'lucide-react'

const STORE = {
  menu: 'smartdine_menu_v1',
  cart: 'smartdine_cart_v1',
  session: 'smartdine_session_v1',
  orders: 'smartdine_orders_v1',
  staff: 'smartdine_staff_v1',
  inventory: 'smartdine_inventory_v1',
  preferences: 'smartdine_preferences_v1',
  favorites: 'smartdine_favorites_v1',
  reviews: 'smartdine_reviews_v1',
  theme: 'smartdine_theme_v1',
  serviceRequests: 'smartdine_service_requests_v1',
}
const seedMenu = [
  { id: 'dish-1', name: 'Burrata Garden Toast', category: 'Starters', type: 'Veg', price: 249, calories: 320, protein: 11, carbs: 29, fat: 17, time: 12, rating: 4.8, tag: 'Chef’s pick', image: 'https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=900&q=85', description: 'Creamy burrata, heirloom tomatoes, basil oil and toasted sourdough.', ingredients: ['Sourdough', 'Burrata', 'Tomato', 'Basil', 'Olive oil'], allergens: ['Milk', 'Gluten'], available: true },
  { id: 'dish-2', name: 'Smoky Paneer Bowl', category: 'Mains', type: 'Veg', price: 329, calories: 485, protein: 24, carbs: 52, fat: 18, time: 18, rating: 4.9, tag: 'Popular', image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=900&q=85', description: 'Tandoor-spiced paneer, herbed rice, greens and a cooling mint dressing.', ingredients: ['Paneer', 'Rice', 'Cucumber', 'Mint', 'Yogurt'], allergens: ['Milk'], available: true },
  { id: 'dish-3', name: 'Crispy Chicken Bao', category: 'Starters', type: 'Non-Veg', price: 289, calories: 410, protein: 27, carbs: 43, fat: 14, time: 15, rating: 4.7, tag: 'New', image: 'https://images.unsplash.com/photo-1563245372-f21724e3856d?auto=format&fit=crop&w=900&q=85', description: 'Crispy chicken, pickled cucumber and sesame chilli glaze in soft bao buns.', ingredients: ['Chicken', 'Bao bun', 'Cucumber', 'Sesame', 'Soy'], allergens: ['Gluten', 'Soy', 'Sesame'], available: true },
  { id: 'dish-4', name: 'Wild Mushroom Pasta', category: 'Mains', type: 'Veg', price: 359, calories: 560, protein: 18, carbs: 68, fat: 23, time: 20, rating: 4.8, tag: 'Comfort food', image: 'https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&w=900&q=85', description: 'Silky parmesan cream, roasted mushrooms, cracked pepper and parsley.', ingredients: ['Pasta', 'Mushroom', 'Cream', 'Parmesan', 'Garlic'], allergens: ['Gluten', 'Milk'], available: true },
  { id: 'dish-5', name: 'Coastal Fish Tacos', category: 'Mains', type: 'Non-Veg', price: 379, calories: 440, protein: 31, carbs: 38, fat: 16, time: 17, rating: 4.6, tag: 'Fresh', image: 'https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?auto=format&fit=crop&w=900&q=85', description: 'Seared fish, cabbage slaw, lime crema and coriander in warm tortillas.', ingredients: ['Fish', 'Tortilla', 'Cabbage', 'Lime', 'Yogurt'], allergens: ['Fish', 'Gluten', 'Milk'], available: true },
  { id: 'dish-6', name: 'Truffle Parmesan Fries', category: 'Sides', type: 'Veg', price: 189, calories: 365, protein: 7, carbs: 42, fat: 19, time: 10, rating: 4.5, tag: 'Side favourite', image: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=900&q=85', description: 'Golden fries tossed with parmesan, truffle oil and fresh herbs.', ingredients: ['Potato', 'Parmesan', 'Truffle oil', 'Parsley'], allergens: ['Milk'], available: true },
  { id: 'dish-7', name: 'Chilli Garlic Egg Rice', category: 'Mains', type: 'Egg', price: 269, calories: 430, protein: 16, carbs: 59, fat: 13, time: 14, rating: 4.6, tag: 'Quick bite', image: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?auto=format&fit=crop&w=900&q=85', description: 'Wok-tossed rice, soft egg, spring onion and house chilli garlic sauce.', ingredients: ['Rice', 'Egg', 'Garlic', 'Spring onion', 'Soy'], allergens: ['Egg', 'Soy'], available: true },
  { id: 'dish-8', name: 'Mango Cheesecake', category: 'Desserts', type: 'Veg', price: 199, calories: 330, protein: 6, carbs: 38, fat: 17, time: 5, rating: 4.9, tag: 'Sweet finish', image: 'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&w=900&q=85', description: 'Velvety cheesecake, ripe mango compote and a buttery biscuit base.', ingredients: ['Cream cheese', 'Mango', 'Biscuit', 'Butter'], allergens: ['Milk', 'Gluten'], available: true },
]
const seedOrders = [
  { id: 'SD-1042', table: '04', customer: 'Ananya Rao', phone: '••••• 8214', items: [{ name: 'Smoky Paneer Bowl', quantity: 2, price: 329 }, { name: 'Mango Cheesecake', quantity: 1, price: 199 }], total: 899.4, status: 'PREPARING', createdAt: Date.now() - 11 * 60000 },
  { id: 'SD-1041', table: '02', customer: 'Rahul K', phone: '••••• 0921', items: [{ name: 'Wild Mushroom Pasta', quantity: 1, price: 359 }], total: 376.95, status: 'READY', createdAt: Date.now() - 19 * 60000 },
  { id: 'SD-1040', table: '07', customer: 'Meera S', phone: '••••• 4402', items: [{ name: 'Crispy Chicken Bao', quantity: 2, price: 289 }], total: 606.9, status: 'PLACED', createdAt: Date.now() - 4 * 60000 },
]
const seedInventory = [
  { id: 'inv-1', name: 'Paneer', unit: 'kg', stock: 4.5, threshold: 2.0 },
  { id: 'inv-2', name: 'Chicken breast', unit: 'kg', stock: 1.2, threshold: 2.0 },
  { id: 'inv-3', name: 'Mushrooms', unit: 'kg', stock: 3.8, threshold: 1.5 },
  { id: 'inv-4', name: 'Basmati rice', unit: 'kg', stock: 8.4, threshold: 3.0 },
  { id: 'inv-5', name: 'Cream cheese', unit: 'kg', stock: 0.7, threshold: 1.0 },
]
function read(key, fallback) {
  try { const raw = localStorage.getItem(key); return raw ? JSON.parse(raw) : fallback } catch { return fallback }
}
function write(key, value) { localStorage.setItem(key, JSON.stringify(value)); return value }
function money(value) { return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 2 }).format(value || 0) }
function useStoredState(key, initial) {
  const [value, setValue] = useState(() => read(key, initial))
  useEffect(() => { write(key, value) }, [key, value])
  return [value, setValue]
}
function App() {
  const [menu, setMenu] = useStoredState(STORE.menu, seedMenu)
  

useEffect(() => {
  const loadMenu = async () => {
    try {
      const response = await fetch('http://localhost:8080/api/dishes')

      if (!response.ok) {
        throw new Error('Failed to load dishes')
      }

      const data = await response.json()

      const backendMenu = data.map(dish => ({
        ...dish,
        id: dish.id,
        image: dish.imageUrl || '',
        type: dish.foodType || 'Veg',
        time: dish.preparationTime ?? 15,
        rating: 4.5,
        tag: 'New',
        ingredients: dish.ingredients || [],
        allergens: dish.allergens || [],
        available: dish.available ?? true
      }))

      setMenu(backendMenu)
    } catch (error) {
      console.error('Menu loading failed:', error)
      setToast('Could not load menu from backend.')
    }
  }

  loadMenu()
}, [])

  const [cart, setCart] = useStoredState(STORE.cart, [])
  const [session, setSession] = useStoredState(STORE.session, null)
  const [orders, setOrders] = useStoredState(STORE.orders, seedOrders)
  
const [serviceRequests, setServiceRequests] = useStoredState(
  STORE.serviceRequests,
  []
)

  const [staff, setStaff] = useStoredState(STORE.staff, null)
  const [inventory, setInventory] = useStoredState(STORE.inventory, seedInventory)
  const [preferences, setPreferences] = useStoredState(STORE.preferences, { types: [], maxCalories: 650, budget: 500 })
  const [favorites, setFavorites] = useStoredState(STORE.favorites, [])
  const [reviews, setReviews] = useStoredState(STORE.reviews, [])
  const [theme, setTheme] = useStoredState(STORE.theme, 'light')
  const [coupon, setCoupon] = useStoredState('smartdine_coupon_v1', null)
  const [toast, setToast] = useState('')
  const navigate = useNavigate()
  useEffect(() => { if (!toast) return; const t = setTimeout(() => setToast(''), 2600); return () => clearTimeout(t) }, [toast])
  
useEffect(() => {
  const loadBackendOrders = async () => {
    try {
      const response = await fetch('http://localhost:8080/api/orders')

      if (!response.ok) {
        throw new Error(`Orders API error: ${response.status}`)
      }

      const data = await response.json()

      const formattedOrders = data.map(order => ({
        id: order.id,
        table: order.tableNumber,
        customer: order.customerName,
        phone: order.phoneNumber,
        total: Number(order.totalAmount),
        status: order.status,
        createdAt: new Date(order.createdAt).getTime(),
        items: (order.items || []).map(item => ({
          name: item.dish?.name || 'Unknown dish',
          quantity: item.quantity,
          price: Number(item.unitPrice),
          options: [],
          note: ''
        }))
      }))

      setOrders(formattedOrders)
    } catch (error) {
      console.error('Owner orders loading failed:', error)
    }
  }

  loadBackendOrders()

  const timer = setInterval(loadBackendOrders, 10000)

  return () => clearInterval(timer)
}, [])
const cartCount = cart.reduce((n, item) => n + item.quantity, 0)
  const addToCart = (dish, options = [], note = '') => {
    if (!dish.available) { setToast('This dish is currently unavailable.'); return }
    const extra = options.reduce((n, o) => n + o.price, 0)
    const key = `${dish.id}:${options.map(o => o.name).sort().join(',')}:${note.trim()}`
    setCart(old => {
      const found = old.find(i => i.key === key)
      return found ? old.map(i => i.key === key ? { ...i, quantity: i.quantity + 1 } : i) : [...old, { key, id: dish.id, name: dish.name, image: dish.image, price: dish.price + extra, basePrice: dish.price, quantity: 1, options: options.map(o => o.name), note: note.trim() }]
    })
    setToast(`${dish.name} added to your cart`)
  }
  const updateQty = (key, delta) => setCart(old => old.map(i => i.key === key ? { ...i, quantity: i.quantity + delta } : i).filter(i => i.quantity > 0))
  const removeCartItem = key => setCart(old => old.filter(i => i.key !== key))
  const toggleFavorite = id => setFavorites(old => old.includes(id) ? old.filter(x => x !== id) : [...old, id])
  const applyCoupon = code => {
    const normalized = code.trim().toUpperCase()
    const subtotal = cart.reduce((n, i) => n + i.price * i.quantity, 0)
    if (normalized === 'SMART10') { setCoupon({ code: normalized, kind: 'percent', value: 10 }); setToast('SMART10 applied — 10% off your subtotal.'); return true }
    if (normalized === 'WELCOME50' && subtotal >= 300) { setCoupon({ code: normalized, kind: 'flat', value: 50 }); setToast('WELCOME50 applied — ₹50 off your subtotal.'); return true }
    setToast(normalized === 'WELCOME50' ? 'WELCOME50 requires a subtotal of at least ₹300.' : 'Invalid coupon. Try SMART10 or WELCOME50.'); return false
  }
  const getDiscount = subtotal => !coupon ? 0 : Math.min(subtotal, coupon.kind === 'percent' ? Math.min(subtotal * coupon.value / 100, 150) : coupon.value)
  
const submitOrder = async () => {
  if (!session) {
    setToast('Enter your table and details first.')
    navigate('/start')
    return
  }

  if (!cart.length) {
    setToast('Your cart is empty.')
    navigate('/menu')
    return
  }

  try {
    const invalidDish = cart.some(
      item => !Number.isInteger(Number(item.id)) || Number(item.id) <= 0
    )

    if (invalidDish) {
      setToast('Menu items must be loaded from the database before ordering.')
      return
    }

    const requestData = {
      customerName: session.name,
      phoneNumber: session.phone,
      tableNumber: String(session.table),
      items: cart.map(item => ({
        dishId: Number(item.id),
        quantity: item.quantity
      }))
    }

    const response = await fetch('http://localhost:8080/api/orders', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(requestData)
    })

    if (!response.ok) {
      throw new Error('Order could not be saved')
    }

    const saved = await response.json()

    const order = {
      id: saved.id,
      table: saved.tableNumber,
      customer: saved.customerName,
      phone: saved.phoneNumber,
      items: (saved.items || []).map(item => ({
        name: item.dish?.name || 'Food item',
        quantity: item.quantity,
        price: Number(item.unitPrice),
        options: [],
        note: ''
      })),
      subtotal: Number(saved.totalAmount),
      discount: 0,
      couponCode: '',
      tax: 0,
      total: Number(saved.totalAmount),
      status: saved.status,
      createdAt: new Date(saved.createdAt).getTime()
    }

    setOrders(old => [order, ...old])
    setCart([])
    setCoupon(null)
    setToast('Order placed successfully!')

    navigate(`/orders/${order.id}`)

  } catch (error) {
    console.error('Order submission failed:', error)
    setToast('Unable to place order. Please try again.')
  }
}

  const app = { menu, setMenu, cart, setCart, session, setSession, orders, setOrders, staff, setStaff, inventory, setInventory, preferences, setPreferences, favorites, toggleFavorite, reviews, setReviews, theme, setTheme, coupon, setCoupon, applyCoupon, getDiscount, addToCart, updateQty, removeCartItem, submitOrder, toast, setToast, cartCount }
  return <div className={`app-shell ${theme === 'dark' ? 'dark-theme' : ''}`}>
    <Routes>
      <Route path="/" element={<Home app={app} />} />
      <Route path="/story" element={<OurStoryPage />} />
      <Route path="/scan" element={<ScanPage app={app} />} />
      <Route path="/r/:restaurantSlug/table/:tableToken" element={<QrEntry app={app} />} />
      <Route path="/start" element={<StartPage app={app} />} />
      <Route path="/menu" element={<MenuPage app={app} />} />
      <Route path="/menu/:itemId" element={<DishPage app={app} />} />
      <Route path="/recommendations" element={<RecommendationsPage app={app} />} />
      <Route path="/cart" element={<CartPage app={app} />} />
      <Route path="/checkout" element={<CheckoutPage app={app} />} />
      <Route path="/orders" element={<OrderHistoryPage app={app} />} />
      <Route path="/orders/:orderId" element={<OrderPage app={app} />} />
      <Route path="/favorites" element={<FavoritesPage app={app} />} />
      <Route path="/owner/login" element={<StaffLogin app={app} role="owner" mode="login" />} />
      <Route path="/owner/register" element={<StaffLogin app={app} role="owner" mode="register" />} />
      <Route path="/owner" element={<OwnerGate app={app} />} />
      <Route path="/owner/*" element={<OwnerGate app={app} />} />
      <Route path="/chef/login" element={<StaffLogin app={app} role="kitchen" mode="login" />} />
      <Route path="/chef/register" element={<StaffLogin app={app} role="kitchen" mode="register" />} />
      <Route path="/kitchen/login" element={<StaffLogin app={app} role="kitchen" mode="login" />} />
      <Route path="/kitchen/*" element={<KitchenGate app={app} />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
    {toast && <div className="toast" role="status"><Check size={18}/>{toast}<button className="icon-btn toast-close" onClick={() => setToast('')} aria-label="Dismiss"><X size={16}/></button></div>}
  </div>
}

function Header({ app, staff = false }) {
  return <header className="site-header">
    <Link className="brand" to="/"><span className="brand-mark"><Utensils size={19}/></span><span>smart<span className="brand-accent">dine</span><small>GOOD FOOD. GOOD MOOD.</small></span></Link>
    <nav className="desktop-nav">
      <NavLink to="/menu">Menu</NavLink>
      <NavLink to="/recommendations">For you <Sparkles size={14}/></NavLink>
      <NavLink to="/story">Our story</NavLink>
    </nav>
    <div className="header-actions">
      <Link className="header-owner" to="/orders"><ReceiptText size={16}/> Orders</Link>
      <Link className="header-owner" to="/favorites"><Heart size={16}/> Saved</Link>
      <button className="icon-btn theme-toggle" onClick={() => app.setTheme(app.theme === 'dark' ? 'light' : 'dark')} aria-label={app.theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'} title={app.theme === 'dark' ? 'Light mode' : 'Dark mode'}>{app.theme === 'dark' ? <Sun size={18}/> : <Moon size={18}/>}</button>
      <Link className="header-owner" to="/owner/login"><CircleUserRound size={17}/> Restaurant</Link>
      <Link className="cart-icon" to="/cart" aria-label={`Cart, ${app.cartCount} items`}><ShoppingBag size={20}/>{app.cartCount > 0 && <span>{app.cartCount}</span>}</Link>
    </div>
  </header>
}
function Footer() {
  return <footer className="site-footer"><Link className="brand footer-brand" to="/"><span className="brand-mark"><Utensils size={18}/></span><span>smart<span className="brand-accent">dine</span><small>GOOD FOOD. GOOD MOOD.</small></span></Link><span>Thoughtful food, effortless ordering.</span><span>© 2026 SmartDine · Demo experience</span></footer>
}
function CustomerShell({ app, children, showFooter = true }) {
  return <><Header app={app}/>{children}{showFooter && <Footer/>}</>
}
function Home({ app }) {
  const featured = app.menu.filter(d => d.available).slice(0, 4)
  return <CustomerShell app={app}>
    <main>
      <section className="hero">
        <div className="hero-copy">
          <span className="eyebrow"><span className="eyebrow-dot"/> YOUR TABLE. YOUR TASTE.</span>
          <h1>A little more<br/>love on <em>your plate.</em></h1>
          <p>Discover food made with care. Explore our menu, find your next favourite, and order at your own pace.</p>
<div className="hero-actions">
  <Link className="btn btn-primary" to="/scan">
    <QrCode size={18} /> Scan QR
  </Link>
  <Link className="btn btn-light" to="/start">
    Order at your table <ArrowRight size={18} />
  </Link>
  <Link className="btn btn-light" to="/menu">
    Explore the menu
  </Link>
</div>

          <div className="hero-social"><div className="avatar-stack"><span>A</span><span>R</span><span>M</span></div><div><div className="stars"><Star size={13} fill="currentColor"/> <b>4.8/5</b></div><small>Loved by food people</small></div></div>
        </div>
        <div className="hero-visual">
          <img src="https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=1300&q=90" alt="Fresh colourful restaurant bowl"/>
          <div className="floating-note note-top"><span className="note-icon"><Leaf size={18}/></span><span><b>Made with care</b><small>Fresh ingredients, always</small></span></div>
          <div className="floating-note note-bottom"><span className="note-icon orange"><Clock3 size={18}/></span><span><b>Order at your pace</b><small>No waiting for the menu</small></span></div>
          <div className="hero-stamp"><span>GOOD</span><span>FOOD</span><span>↑ GOOD</span><span>MOOD</span></div>
        </div>
        <div className="hero-bottom-label"><span>01 / 04</span><span>MADE FOR THE MOMENT</span><span>SCROLL TO TASTE ↓</span></div>
      </section>
      <section className="feature-strip">
        <div><span className="feature-icon"><QrCode/></span><span><b>Scan & savour</b><small>Order right from your table</small></span></div>
        <div><span className="feature-icon"><Salad/></span><span><b>Know your food</b><small>Ingredients, calories & more</small></span></div>
        <div><span className="feature-icon"><Sparkles/></span><span><b>Made for you</b><small>Recommendations that fit</small></span></div>
      </section>
      <section className="section menu-preview">
        <div className="section-heading"><div><span className="eyebrow">A FEW CROWD FAVOURITES</span><h2>Good things, <em>cooked fresh.</em></h2><p>A little something for every kind of craving.</p></div><Link className="text-link" to="/menu">View full menu <ArrowRight size={17}/></Link></div>
        <div className="dish-grid">{featured.map(d => <DishCard key={d.id} dish={d} app={app}/>)}</div>
      </section>
      <section className="recommend-banner" id="story"><div className="banner-art"><img src="https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=900&q=85" alt="Fresh salad bowl"/><span className="banner-orbit"><Sparkles size={20}/></span></div><div className="banner-copy"><span className="eyebrow">A LITTLE FOOD INTUITION</span><h2>Your cravings.<br/><em>Our recommendations.</em></h2><p>Tell us what you love, what you avoid, and what you’re in the mood for. We’ll help you find a dish that fits.</p><Link className="btn btn-primary" to="/recommendations">Find my next favourite <ArrowRight size={18}/></Link></div></section>
      <section className="closing-cta"><span className="eyebrow">YOUR TABLE IS WAITING</span><h2>Hungry yet?</h2><p>Good food is just a few taps away.</p><Link className="btn btn-dark" to="/menu">Let’s find something delicious <ArrowRight size={18}/></Link></section>
    </main>
  </CustomerShell>
}
function DishCard({ dish, app }) {
  const saved = app.favorites.includes(dish.id)
  return <article className="dish-card">
    <Link to={`/menu/${dish.id}`} className="dish-image-wrap"><img className="dish-image" src={dish.image} alt={dish.name} loading="lazy"/>{dish.tag && <span className="dish-tag">{dish.tag}</span>}<span className={`food-dot ${dish.type.toLowerCase().replace('-','')}`} title={dish.type}/></Link>
    <button className={`favorite-float ${saved ? 'saved' : ''}`} onClick={() => app.toggleFavorite(dish.id)} aria-label={saved ? `Remove ${dish.name} from favorites` : `Save ${dish.name} to favorites`} title={saved ? 'Remove from favorites' : 'Save to favorites'}><Heart size={17} fill={saved ? 'currentColor' : 'none'}/></button>
    <div className="dish-info"><div className="dish-meta"><span>{dish.category}</span><span className="rating"><Star size={13} fill="currentColor"/>{dish.rating}</span></div><Link to={`/menu/${dish.id}`} className="dish-title">{dish.name}</Link><p>{dish.description}</p><div className="dish-bottom"><b>{money(dish.price)}</b><button className="add-button" onClick={() => app.addToCart(dish)} aria-label={`Add ${dish.name} to cart`} disabled={!dish.available}><Plus size={18}/></button></div></div>
  </article>
}
function PageHeading({ eyebrow, title, description, back = '/menu' }) {
  return <div className="page-heading"><Link to={back} className="back-link"><ArrowLeft size={16}/> Back</Link><span className="eyebrow">{eyebrow}</span><h1>{title}</h1>{description && <p>{description}</p>}</div>
}
function ScanPage({ app }) {
  const [token, setToken] = useState('04')
  const [message, setMessage] = useState('')
  const [cameraOn, setCameraOn] = useState(false)
  const [cameraError, setCameraError] = useState('')
  const videoRef = useRef(null)
  const streamRef = useRef(null)
  const navigate = useNavigate()
  const continueToTable = value => {
    const raw = String(value || '').trim()
    if (!raw) { setMessage('Enter a table number or QR token to continue.'); return }
    let table = raw
    try { const url = new URL(raw); const match = url.pathname.match(/\/table\/([^/]+)/i); if (match) table = decodeURIComponent(match[1]) } catch {}
    table = table.replace(/^table[- ]?/i, '').replace(/[?#].*$/, '')
    if (!table) { setMessage('That QR code did not contain a table number. Please enter it manually.'); return }
    app.setSession({ ...(app.session || {}), table, name: app.session?.name || '', phone: app.session?.phone || '' })
    navigate('/start')
  }
  useEffect(() => {
    if (!cameraOn) return undefined
    let cancelled = false
    let scanTimer
    const stopStream = () => { if (streamRef.current) streamRef.current.getTracks().forEach(track => track.stop()); streamRef.current = null }
    const startCamera = async () => {
      try {
        if (!navigator.mediaDevices?.getUserMedia) throw new Error('Camera access is not available in this browser. Use the manual table field below.')
        const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: { ideal: 'environment' } }, audio: false })
        if (cancelled) { stream.getTracks().forEach(track => track.stop()); return }
        streamRef.current = stream
        if (videoRef.current) { videoRef.current.srcObject = stream; await videoRef.current.play() }
        if (!('BarcodeDetector' in window)) {
          setCameraError('Your browser can show the camera preview but does not support built-in QR decoding. Enter the table number manually, or try a current Chrome/Edge browser.')
          return
        }
        const detector = new window.BarcodeDetector({ formats: ['qr_code'] })
        scanTimer = window.setInterval(async () => {
          if (!videoRef.current || videoRef.current.readyState < 2) return
          try {
            const codes = await detector.detect(videoRef.current)
            if (codes[0]?.rawValue && !cancelled) {
              window.clearInterval(scanTimer)
              setCameraOn(false)
              setCameraError('')
              continueToTable(codes[0].rawValue)
            }
          } catch { /* Camera frame may not be ready yet. */ }
        }, 500)
      } catch (error) { if (!cancelled) setCameraError(error?.message || 'Could not start the camera. Check browser permissions and use manual entry if needed.') }
    }
    startCamera()
    return () => { cancelled = true; if (scanTimer) window.clearInterval(scanTimer); stopStream() }
  }, [cameraOn])
  return <CustomerShell app={app}><main className="narrow-page"><PageHeading eyebrow="WELCOME TO SMARTDINE" title={<>Your table,<br/><em>your experience.</em></>} description="Scan your table QR code or enter your table number to get started." back="/"/><div className="scan-card"><div className={`scanner-visual ${cameraOn ? 'camera-active' : ''}`}>{cameraOn ? <video ref={videoRef} className="scanner-video" muted playsInline aria-label="Live QR scanning camera"/> : <><div className="scan-corner top-left"/><div className="scan-corner top-right"/><div className="scan-corner bottom-left"/><div className="scan-corner bottom-right"/><QrCode size={90} strokeWidth={1.1}/><span className="scan-line"/></>}</div><h3>{cameraOn ? 'Point your camera at the table QR' : 'Scan your table QR'}</h3><p>Camera scanning uses your browser's QR detector when supported. You can always enter the printed table number manually.</p><button className="btn btn-light btn-full camera-toggle" onClick={() => { setCameraError(''); setCameraOn(v => !v) }}>{cameraOn ? <CameraOff size={17}/> : <Camera size={17}/>} {cameraOn ? 'Stop camera' : 'Use camera to scan QR'}</button>{cameraError&&<p className="field-error">{cameraError}</p>}<label className="field-label" htmlFor="table-token">Table number / QR link</label><input id="table-token" className="input" value={token} onChange={e => setToken(e.target.value)} placeholder="e.g. 04"/>{message && <p className="field-error">{message}</p>}<button className="btn btn-primary btn-full" onClick={() => continueToTable(token)}>Continue to your table <ArrowRight size={17}/></button><div className="scan-help"><ShieldCheck size={15}/> Your table session stays on this device.</div></div></main><Footer/></CustomerShell>
}
function QrEntry({ app }) {
  const { restaurantSlug, tableToken } = useParams()
  const navigate = useNavigate()
  useEffect(() => {
    const table = decodeURIComponent(tableToken || '').replace(/^table[- ]?/i, '')
    if (!table.trim()) {
      app.setToast('That table QR link is invalid. Please scan again or enter the table number.')
      navigate('/scan', { replace: true })
      return
    }
    app.setSession({ ...(app.session || {}), restaurantSlug, table, name: app.session?.name || '', phone: app.session?.phone || '' })
    navigate('/start', { replace: true })
  }, [restaurantSlug, tableToken])
  return <div className="route-loading">Verifying your table QR…</div>
}

function StartPage({ app }) {
  const [name, setName] = useState(app.session?.name || '')
  const [phone, setPhone] = useState(app.session?.phone || '')
  const [table, setTable] = useState(app.session?.table || '04')
  const [error, setError] = useState('')
  const navigate = useNavigate()
  const submit = e => { e.preventDefault(); if (!name.trim()) return setError('Please enter your name.'); if (!/^[6-9]\d{9}$/.test(phone.trim())) return setError('Enter a valid 10-digit Indian mobile number.'); if (!table.trim()) return setError('Enter your table number.'); app.setSession({ name: name.trim(), phone: phone.trim(), table: table.trim(), startedAt: Date.now() }); app.setToast(`Welcome, ${name.trim()}!`); navigate('/menu') }
  return <CustomerShell app={app}><main className="narrow-page"><PageHeading eyebrow="BEFORE THE FIRST BITE" title={<>Let’s make this<br/><em>table yours.</em></>} description="A few quick details help us keep your order connected to the right table." back="/scan"/><form className="form-card" onSubmit={submit}><div className="table-pill"><QrCode size={18}/> TABLE SESSION <b>#{table || '—'}</b></div><label className="field-label" htmlFor="customer-name">Your name</label><input id="customer-name" className="input" value={name} onChange={e => setName(e.target.value)} placeholder="What should we call you?" autoComplete="name"/><label className="field-label" htmlFor="customer-phone">Mobile number</label><input id="customer-phone" className="input" value={phone} onChange={e => setPhone(e.target.value.replace(/\D/g,'').slice(0,10))} placeholder="10-digit mobile number" inputMode="numeric" autoComplete="tel"/><label className="field-label" htmlFor="customer-table">Table number</label><input id="customer-table" className="input" value={table} onChange={e => setTable(e.target.value)} placeholder="e.g. 04"/>{error && <p className="field-error">{error}</p>}<button className="btn btn-primary btn-full" type="submit">Explore the menu <ArrowRight size={17}/></button><p className="fine-print"><ShieldCheck size={14}/> Demo only: details are saved in your browser, not sent to a server.</p></form></main><Footer/></CustomerShell>
}
function MenuPage({ app }) {
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('All')
  const [type, setType] = useState('All')
  const [sort, setSort] = useState('featured')
  const [onlyAvailable, setOnlyAvailable] = useState(true)
  const categories = ['All', ...new Set(app.menu.map(d => d.category))]
  const filtered = useMemo(() => app.menu.filter(d => (category === 'All' || d.category === category) && (type === 'All' || d.type === type) && (!onlyAvailable || d.available) && `${d.name} ${d.description} ${d.ingredients.join(' ')}`.toLowerCase().includes(search.toLowerCase())).sort((a,b) => sort === 'price-low' ? a.price-b.price : sort === 'price-high' ? b.price-a.price : sort === 'calories' ? a.calories-b.calories : 0), [app.menu, category, type, search, sort, onlyAvailable])
  return <CustomerShell app={app}><main className="section page-section"><PageHeading eyebrow="THE SMARTDINE MENU" title={<>A menu full of <em>good ideas.</em></>} description="Fresh favourites, thoughtful ingredients, and a little something for every craving." back="/"/><div className="menu-toolbar"><div className="search-box"><Search size={18}/><input value={search} onChange={e => setSearch(e.target.value)} placeholder="Find your next favourite..." aria-label="Search menu"/></div><label className="select-wrap"><SlidersHorizontal size={16}/><select value={sort} onChange={e => setSort(e.target.value)} aria-label="Sort dishes"><option value="featured">Featured</option><option value="price-low">Price: low to high</option><option value="price-high">Price: high to low</option><option value="calories">Lowest calories</option></select><ChevronDown size={14}/></label></div><div className="filter-row"><div className="chip-row">{categories.map(c => <button key={c} className={`filter-chip ${category===c?'active':''}`} onClick={() => setCategory(c)}>{c}</button>)}</div><div className="chip-row type-chips">{['All','Veg','Non-Veg','Egg'].map(t => <button key={t} className={`type-chip ${type===t?'active':''}`} onClick={() => setType(t)}>{t !== 'All' && <span className={`food-dot ${t.toLowerCase().replace('-','')}`} />}{t}</button>)}</div></div><label className="availability-toggle"><input type="checkbox" checked={onlyAvailable} onChange={e => setOnlyAvailable(e.target.checked)}/> Show available dishes only</label><div className="results-label"><span>{filtered.length} dishes to discover</span><span>Prices in INR · Inclusive details on each dish</span></div>{filtered.length ? <div className="dish-grid">{filtered.map(d => <DishCard key={d.id} dish={d} app={app}/>)}</div> : <div className="empty-state"><Search size={30}/><h3>No dishes found</h3><p>Try another search or clear a filter to see more of the menu.</p><button className="btn btn-light" onClick={() => { setSearch(''); setCategory('All'); setType('All'); setOnlyAvailable(false) }}>Clear filters</button></div>}</main></CustomerShell>
}
function DishPage({ app }) {
  const { itemId } = useParams()
  const dish = app.menu.find(d => String(d.id) === String(itemId)) 
   const [selected, setSelected] = useState([])
  const [qty, setQty] = useState(1)
  const [note, setNote] = useState('')
  const [showNutrition, setShowNutrition] = useState(true)
  const [reviewText, setReviewText] = useState('')
  const [reviewRating, setReviewRating] = useState(5)
  const navigate = useNavigate()
  if (!dish) return <CustomerShell app={app}><main className="narrow-page"><div className="empty-state"><h2>Dish not found</h2><Link className="btn btn-primary" to="/menu">Return to menu</Link></div></main></CustomerShell>
  const options = [{ name: 'Extra portion', price: 50 }, { name: 'Extra sauce', price: 25 }, { name: 'Extra cheese', price: 35 }]
  const extra = selected.reduce((n, s) => n + options.find(o => o.name === s).price, 0)
  const dishReviews = app.reviews.filter(r => r.dishId === dish.id).sort((a,b) => b.createdAt-a.createdAt)
  const submitReview = e => { e.preventDefault(); if (!app.session?.name) { app.setToast('Enter your name before leaving a review.'); navigate('/start'); return } if (!reviewText.trim()) { app.setToast('Write a few words before submitting your review.'); return } app.setReviews(old => [...old, { id: `review-${Date.now()}`, dishId: dish.id, name: app.session.name, rating: reviewRating, text: reviewText.trim(), createdAt: Date.now() }]); setReviewText(''); app.setToast('Thanks for sharing your review!') }
  const add = () => { for (let i=0;i<qty;i++) app.addToCart(dish, options.filter(o => selected.includes(o.name)), note); navigate('/menu') }
  return <CustomerShell app={app}><main className="section detail-section"><Link to="/menu" className="back-link"><ArrowLeft size={16}/> Back to menu</Link><div className="detail-grid"><div className="detail-image"><img src={dish.image} alt={dish.name}/><span className={`food-dot large ${dish.type.toLowerCase().replace('-','')}`}/></div><div className="detail-copy"><span className="eyebrow">{dish.category.toUpperCase()} · {dish.type.toUpperCase()}</span><div className="detail-title-row"><h1>{dish.name}</h1><span className="rating"><Star size={14} fill="currentColor"/>{dish.rating}</span></div><p className="detail-description">{dish.description}</p><div className="detail-price">{money(dish.price)} <span>·</span> <Clock3 size={16}/> {dish.time} min</div><div className="detail-tags"><span><Leaf size={14}/> Ingredient-led</span><span><Flame size={14}/> {dish.calories} kcal</span></div><div className="detail-block"><h3>What goes into it</h3><div className="ingredient-list">{dish.ingredients.map(i => <span key={i}>{i}</span>)}</div></div><div className="detail-block"><h3>Allergen information</h3><p className="muted-copy">{dish.allergens.length ? dish.allergens.join(' · ') : 'No allergens listed'} <span className="allergen-note">· Please confirm with restaurant staff if you have an allergy.</span></p></div><div className="detail-block"><button className="accordion-trigger" onClick={() => setShowNutrition(v => !v)}><span>Nutrition per serving</span>{showNutrition ? <Minus size={17}/> : <Plus size={17}/>}</button>{showNutrition && <div className="nutrition-grid"><div><b>{dish.calories ?? 0}</b><small>Calories (kcal)</small></div><div><b>{dish.protein ?? 0}g</b><small>Protein</small></div><div><b>{dish.carbs ?? 0}g</b><small>Carbohydrates</small></div><div><b>{dish.fat ?? 0}g</b><small>Total fat</small></div><div><b>{dish.fiber ?? 0}g</b><small>Fiber</small></div><div><b>{dish.sugar ?? 0}g</b><small>Sugar</small></div><div><b>{dish.sodium ?? 0}mg</b><small>Sodium</small></div></div>}</div><div className="detail-block"><h3>Make it yours</h3><div className="option-list">{options.map(o => <label key={o.name} className="option-row"><span><input type="checkbox" checked={selected.includes(o.name)} onChange={e => setSelected(old => e.target.checked ? [...old,o.name] : old.filter(n => n !== o.name))}/>{o.name}</span><b>+{money(o.price)}</b></label>)}</div><label className="field-label" htmlFor="dish-note">Kitchen note (optional)</label><textarea id="dish-note" className="input textarea" value={note} onChange={e => setNote(e.target.value)} placeholder="Any preferences? (e.g. less spicy)" rows="2"/></div><div className="add-detail-row"><div className="qty-control"><button onClick={() => setQty(v => Math.max(1,v-1))} aria-label="Decrease quantity"><Minus size={16}/></button><b>{qty}</b><button onClick={() => setQty(v => Math.min(20,v+1))} aria-label="Increase quantity"><Plus size={16}/></button></div><button className="btn btn-primary add-detail-button" onClick={() => { for (let i=0;i<qty;i++) app.addToCart(dish, options.filter(o => selected.includes(o.name)), note); if (note.trim()) app.setToast('Added to cart with your kitchen note.'); navigate('/cart') }} disabled={!dish.available}>{dish.available ? `Add · ${money((dish.price+extra)*qty)}` : 'Currently unavailable'} <ShoppingBag size={17}/></button></div></div></div><section className="reviews-section"><div className="reviews-heading"><div><span className="eyebrow">FROM THE TABLE</span><h2>Guest <em>reviews.</em></h2><p>Share feedback from your demo dining experience.</p></div><span className="review-count">{dishReviews.length} review{dishReviews.length===1?'':'s'}</span></div><form className="review-form" onSubmit={submitReview}><label className="field-label" htmlFor="review-rating">Your rating</label><select id="review-rating" className="input review-rating" value={reviewRating} onChange={e=>setReviewRating(Number(e.target.value))}>{[5,4,3,2,1].map(n=><option value={n} key={n}>{'★'.repeat(n)} ({n}/5)</option>)}</select><label className="field-label" htmlFor="review-text">Your review</label><textarea id="review-text" className="input textarea" value={reviewText} onChange={e=>setReviewText(e.target.value)} rows="3" placeholder="What did you enjoy about this dish?" maxLength={500}/><button className="btn btn-primary" type="submit">Submit review <ArrowRight size={16}/></button><p className="fine-print">Reviews are saved locally for this frontend demo and are not verified customer feedback.</p></form><div className="review-list">{dishReviews.map(r=><article className="review-card" key={r.id}><div className="review-card-top"><b>{r.name}</b><span className="rating"><Star size={13} fill="currentColor"/>{r.rating}/5</span></div><p>{r.text}</p><small>{new Date(r.createdAt).toLocaleDateString('en-IN')}</small></article>)}{!dishReviews.length&&<p className="muted-copy">No reviews yet. Be the first to share your thoughts.</p>}</div></section></main></CustomerShell>
}

function RecommendationsPage({ app }) {
  const [mood, setMood] = useState('comfort')
  const [budget, setBudget] = useState(app.preferences.budget || 500)
  const [maxTime, setMaxTime] = useState(20)
  const [types, setTypes] = useState(app.preferences.types || [])
  const [maxCalories, setMaxCalories] = useState(
    app.preferences.maxCalories || 650
  )
  const [excluded, setExcluded] = useState([])
  const [applied, setApplied] = useState(false)

  const moods = [
    {
      id: 'comfort',
      label: 'Comfort food',
      description: 'Warm, satisfying favourites',
      words: ['comfort', 'creamy', 'pasta', 'rice', 'paneer', 'cheese'],
      categories: ['Mains'],
    },
    {
      id: 'light',
      label: 'Light & fresh',
      description: 'Fresh and lighter choices',
      words: ['fresh', 'salad', 'garden', 'greens', 'mango', 'lime'],
      categories: ['Starters', 'Sides'],
    },
    {
      id: 'protein',
      label: 'Protein boost',
      description: 'Focus on protein-rich dishes',
      words: ['chicken', 'paneer', 'fish', 'egg', 'protein'],
      categories: ['Mains'],
    },
    {
      id: 'spicy',
      label: 'Spicy cravings',
      description: 'Bold flavours and a kick',
      words: ['chilli', 'chili', 'garlic', 'smoky', 'spicy', 'tandoor'],
      categories: ['Mains', 'Starters'],
    },
    {
      id: 'quick',
      label: 'Quick bite',
      description: 'Food ready in less time',
      words: ['quick', 'toast', 'fries', 'bao'],
      categories: ['Starters', 'Sides'],
    },
    {
      id: 'sweet',
      label: 'Something sweet',
      description: 'A little treat for yourself',
      words: ['mango', 'cheesecake', 'dessert', 'sweet', 'chocolate'],
      categories: ['Desserts'],
    },
  ]

  const selectedMood = moods.find(item => item.id === mood) || moods[0]

  const allergens = [
    ...new Set(app.menu.flatMap(d => d.allergens || [])),
  ].sort()

  const toggleType = type => {
    setTypes(old =>
      old.includes(type)
        ? old.filter(item => item !== type)
        : [...old, type]
    )
  }

  const toggleAllergen = allergen => {
    setExcluded(old =>
      old.includes(allergen)
        ? old.filter(item => item !== allergen)
        : [...old, allergen]
    )
  }

  const ranked = app.menu
    .filter(d => d.available)
    .map(dish => {
      const text = [
        dish.name,
        dish.description,
        dish.category,
        dish.tag || '',
        ...(dish.ingredients || []),
      ].join(' ').toLowerCase()

      const matchedWords = selectedMood.words.filter(word =>
        text.includes(word)
      )

      let score = matchedWords.length * 3

      if (selectedMood.categories.includes(dish.category)) {
        score += 2
      }

      if (dish.time <= maxTime) {
        score += 2
      } else {
        score -= Math.min(5, dish.time - maxTime)
      }

      if (dish.price <= budget) {
        score += 3
      } else {
        score -= 4
      }

      if (dish.calories <= maxCalories) {
        score += 2
      } else {
        score -= 5
      }

      if (types.length && types.includes(dish.type)) {
        score += 5
      }

      if (
        types.length &&
        !types.includes(dish.type)
      ) {
        score -= 10
      }

      if (
        (dish.allergens || []).some(a => excluded.includes(a))
      ) {
        score -= 100
      }

      score += (dish.rating || 0) * 0.5

      let reason = matchedWords.length
        ? `Matches your ${selectedMood.label.toLowerCase()} mood`
        : `A dish worth exploring for your ${selectedMood.label.toLowerCase()} mood`

      if (dish.price <= budget) {
        reason += ' · Within budget'
      }

      if (dish.time <= maxTime) {
        reason += ' · Fits your time limit'
      }

      return { ...dish, score, reason }
    })
    .filter(dish =>
      dish.price <= budget &&
      dish.time <= maxTime &&
      dish.calories <= maxCalories &&
      (!types.length || types.includes(dish.type)) &&
      !(dish.allergens || []).some(a => excluded.includes(a))
    )
    .sort((a, b) => b.score - a.score)

  const savePreferences = () => {
    app.setPreferences({ types, maxCalories, budget })
    setApplied(true)
    app.setToast('Your food preferences have been saved.')
  }

  const resetPreferences = () => {
    setMood('comfort')
    setBudget(500)
    setMaxTime(20)
    setMaxCalories(650)
    setTypes([])
    setExcluded([])
    setApplied(false)
  }

  return (
    <CustomerShell app={app}>
      <main className="section page-section">
        <PageHeading
          eyebrow="YOUR PERSONAL FOOD COMPANION"
          title={<>Your mood. <em>Your next favourite.</em></>}
          description="Tell SmartDine what you're craving, how much you want to spend, and how long you're willing to wait."
        />

        <section className="preference-panel">
          <div className="preference-title">
            <Sparkles size={22} />
            <div>
              <h3>What's your food mood?</h3>
              <p>Choose the feeling that fits you right now.</p>
            </div>
          </div>

          <div className="chip-row wrap">
            {moods.map(item => (
              <button
                key={item.id}
                type="button"
                className={`filter-chip ${mood === item.id ? 'active' : ''}`}
                onClick={() => {
                  setMood(item.id)
                  setApplied(false)
                }}
              >
                {item.label}
              </button>
            ))}
          </div>

          <p className="muted-copy">{selectedMood.description}</p>

          <div className="range-setting">
            <div>
              <label htmlFor="mood-budget">Your budget per dish</label>
              <b>{money(budget)}</b>
            </div>
            <input
              id="mood-budget"
              type="range"
              min="100"
              max="1000"
              step="25"
              value={budget}
              onChange={e => {
                setBudget(Number(e.target.value))
                setApplied(false)
              }}
            />
          </div>

          <div className="range-setting">
            <div>
              <label htmlFor="mood-time">Maximum preparation time</label>
              <b>{maxTime} minutes</b>
            </div>
            <input
              id="mood-time"
              type="range"
              min="5"
              max="30"
              step="5"
              value={maxTime}
              onChange={e => {
                setMaxTime(Number(e.target.value))
                setApplied(false)
              }}
            />
          </div>

          <div className="range-setting">
            <div>
              <label htmlFor="mood-calories">Maximum calories per dish</label>
              <b>{maxCalories} kcal</b>
            </div>
            <input
              id="mood-calories"
              type="range"
              min="200"
              max="800"
              step="25"
              value={maxCalories}
              onChange={e => {
                setMaxCalories(Number(e.target.value))
                setApplied(false)
              }}
            />
          </div>

          <label className="field-label">Food preference</label>
          <div className="chip-row wrap">
            {['Veg', 'Non-Veg', 'Egg'].map(type => (
              <button
                key={type}
                type="button"
                className={`filter-chip ${types.includes(type) ? 'active' : ''}`}
                onClick={() => {
                  toggleType(type)
                  setApplied(false)
                }}
              >
                {type}
              </button>
            ))}
          </div>

          <label className="field-label">Exclude listed allergens</label>
          <div className="allergen-checks">
            {allergens.map(allergen => (
              <label key={allergen}>
                <input
                  type="checkbox"
                  checked={excluded.includes(allergen)}
                  onChange={() => {
                    toggleAllergen(allergen)
                    setApplied(false)
                  }}
                />
                {allergen}
              </label>
            ))}
          </div>

          <div className="hero-actions">
            <button
              type="button"
              className="btn btn-primary"
              onClick={savePreferences}
            >
              <Sparkles size={17} /> Save my preferences
            </button>

            <button
              type="button"
              className="btn btn-light"
              onClick={resetPreferences}
            >
              Reset
            </button>
          </div>

          <p className="fine-print">
            Recommendations are based on your menu data and selected
            filters. Always confirm allergen information with restaurant staff.
          </p>
        </section>

        <section className="recommend-results">
          <div className="results-label">
            <span>{ranked.length} dishes match your preferences</span>
            <span>Ranked by mood relevance and rating</span>
          </div>

          {ranked.length ? (
            <div className="dish-grid">
              {ranked.map(dish => (
                <div key={dish.id}>
                  <DishCard dish={dish} app={app} />
                  <p className="fine-print">
                    <Sparkles size={14} /> {dish.reason}
                  </p>
                </div>
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <Sparkles size={30} />
              <h3>Let's find another match</h3>
              <p>
                No dishes fit every selected limit. Try increasing your
                budget or time, or removing a filter.
              </p>
              <button
                type="button"
                className="btn btn-light"
                onClick={resetPreferences}
              >
                Reset preferences
              </button>
            </div>
          )}

          {applied && (
            <p className="success-note">
              <Check size={15} /> Your food preferences are saved on this device.
            </p>
          )}
        </section>
      </main>
    </CustomerShell>
  )
}

function CartPage({ app }) {
  const [couponText, setCouponText] = useState(app.coupon?.code || '')
  const subtotal = app.cart.reduce((n,i)=>n+i.price*i.quantity,0)
  const discount = app.getDiscount(subtotal)
  const tax = Math.max(0, subtotal-discount)*0.05
  const total = Math.max(0, subtotal-discount)+tax
  return <CustomerShell app={app}><main className="section page-section"><PageHeading eyebrow="THE GOOD STUFF YOU PICKED" title={<>Your cart, <em>your call.</em></>} description="One last look before the kitchen gets cooking."/><div className="cart-layout">{app.cart.length ? <><div className="cart-items">{app.cart.map(item=><article className="cart-item" key={item.key}><img src={item.image} alt={item.name}/><div className="cart-item-copy"><Link to={`/menu/${item.id}`} className="cart-item-title">{item.name}</Link>{item.options?.length>0&&<small>{item.options.join(' · ')}</small>}{item.note&&<small className="order-note">Kitchen note: {item.note}</small>}<b>{money(item.price)}</b><div className="qty-control small"><button onClick={()=>app.updateQty(item.key,-1)} aria-label={`Decrease ${item.name}`}><Minus size={14}/></button><b>{item.quantity}</b><button onClick={()=>app.updateQty(item.key,1)} aria-label={`Increase ${item.name}`}><Plus size={14}/></button></div></div><div className="cart-item-end"><b>{money(item.price*item.quantity)}</b><button className="icon-btn danger" onClick={()=>app.removeCartItem(item.key)} aria-label={`Remove ${item.name}`}><Trash2 size={17}/></button></div></article>)}<Link className="text-link continue-link" to="/menu"><ArrowLeft size={16}/> Add something else</Link></div><aside className="bill-card"><h3>Bill summary</h3><div className="bill-line"><span>Subtotal</span><span>{money(subtotal)}</span></div><div className="coupon-box"><label className="field-label" htmlFor="coupon-code">Have a coupon?</label><div className="coupon-input-row"><input id="coupon-code" className="input" value={couponText} onChange={e=>setCouponText(e.target.value.toUpperCase())} placeholder="SMART10"/><button className="btn btn-light" onClick={()=>app.applyCoupon(couponText)}>Apply</button></div><small>Try SMART10 for 10% off or WELCOME50 on bills of ₹300+.</small>{app.coupon&&<div className="coupon-applied"><Check size={14}/> {app.coupon.code} applied <button onClick={()=>{app.setCoupon(null);app.setToast('Coupon removed')}}>Remove</button></div>}</div>{discount>0&&<div className="bill-line discount-line"><span>Discount ({app.coupon?.code})</span><span>−{money(discount)}</span></div>}<div className="bill-line"><span>Estimated tax (5%)</span><span>{money(tax)}</span></div><div className="bill-line muted"><span>Dining in</span><span>Free</span></div><div className="bill-total"><span>Total</span><b>{money(total)}</b></div><p className="bill-disclaimer">Demo calculation only. Final taxes and charges are confirmed by the restaurant.</p><Link to={app.session ? '/checkout' : '/start'} className="btn btn-primary btn-full">Continue to checkout <ArrowRight size={17}/></Link><div className="secure-note"><ShieldCheck size={15}/> Secure order flow demo</div></aside></> : <div className="empty-state cart-empty"><div className="empty-icon"><ShoppingBag size={30}/></div><h2>Your cart is taking a little break.</h2><p>Let’s find something delicious to bring it back to life.</p><Link className="btn btn-primary" to="/menu">Explore the menu <ArrowRight size={17}/></Link></div>}</div></main></CustomerShell>
}
function CheckoutPage({ app }) {
  const subtotal = app.cart.reduce((n,i)=>n+i.price*i.quantity,0)
  const discount = app.getDiscount(subtotal)
  const tax = Math.max(0,subtotal-discount)*.05
  if (!app.cart.length) return <CustomerShell app={app}><main className="narrow-page"><div className="empty-state"><h2>Nothing to check out yet.</h2><Link className="btn btn-primary" to="/menu">Browse menu</Link></div></main></CustomerShell>
  return <CustomerShell app={app}><main className="narrow-page"><PageHeading eyebrow="ALMOST THERE" title={<>Make it <em>official.</em></>} description="Review your table and order before sending it to the kitchen." back="/cart"/><div className="checkout-card"><div className="checkout-person"><span className="person-avatar"><CircleUserRound size={24}/></span><div><b>{app.session?.name || 'Guest'}</b><small>{app.session?.phone || 'No phone entered'}</small></div><Link to="/start" className="text-link">Edit</Link></div><div className="checkout-table"><span><QrCode size={17}/> Dining at table</span><b>#{app.session?.table || 'Not selected'}</b></div><h3>Your order</h3>{app.cart.map(i=><div className="bill-line" key={i.key}><span>{i.quantity} × {i.name}{i.options?.length ? <small className="checkout-options"> · {i.options.join(', ')}</small> : null}{i.note ? <small className="checkout-options"> · Note: {i.note}</small> : null}</span><span>{money(i.quantity*i.price)}</span></div>)}<div className="bill-line"><span>Subtotal</span><span>{money(subtotal)}</span></div>{discount>0&&<div className="bill-line discount-line"><span>Discount ({app.coupon?.code})</span><span>−{money(discount)}</span></div>}<div className="bill-line"><span>Estimated tax (5%)</span><span>{money(tax)}</span></div><div className="bill-total"><span>Total to pay at restaurant</span><b>{money(Math.max(0,subtotal-discount)+tax)}</b></div><div className="payment-demo"><CreditCard size={19}/><span><b>Pay at restaurant</b><small>Payment gateway is not connected in this frontend demo.</small></span><BadgeCheck size={19}/></div><button className="btn btn-primary btn-full" onClick={app.submitOrder}>Place order <ArrowRight size={17}/></button><p className="fine-print"><ShieldCheck size={14}/> By placing your order, you confirm the items and selected customizations.</p></div></main></CustomerShell>
}

function OrderPage({ app }) {
  const { orderId } = useParams()
  const [order, setOrder] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [lastUpdated, setLastUpdated] = useState(null)

  const loadOrder = async () => {
    try {
      const response = await fetch(
        `http://localhost:8080/api/orders/${orderId}`
      )

      if (!response.ok) {
        throw new Error('Unable to load order from the server.')
      }

      const data = await response.json()

      const items = (data.items || []).map(item => ({
        name: item.dish?.name || item.dishName || item.name || 'Dish',
        quantity: Number(item.quantity || 0),
        price: Number(item.unitPrice ?? item.price ?? 0),
        options: [],
        note: ''
      }))

      setOrder({
        id: String(data.id),
        customer: data.customerName || 'food lover',
        table: data.tableNumber,
        status: String(data.status || 'PLACED').toUpperCase(),
        items,
        subtotal: Number(
          data.subtotal ?? items.reduce(
            (sum, item) => sum + item.quantity * item.price, 0
          )
        ),
        tax: Number(data.taxAmount ?? data.tax ?? 0),
        discount: Number(data.discount ?? 0),
        couponCode: data.couponCode || '',
        total: Number(data.totalAmount ?? data.total ?? 0)
      })

      setLastUpdated(new Date())
      setError('')
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadOrder()

    const timer = setInterval(loadOrder, 5000)

    return () => clearInterval(timer)
  }, [orderId])

  if (loading) {
    return (
      <CustomerShell app={app}>
        <main className="narrow-page">
          <div className="empty-state">
            <h2>Loading your order...</h2>
          </div>
        </main>
      </CustomerShell>
    )
  }

  if (error || !order) {
    return (
      <CustomerShell app={app}>
        <main className="narrow-page">
          <div className="empty-state">
            <h2>We couldn't load that order.</h2>
            <p>{error || 'Please try again.'}</p>
            <button className="btn btn-primary" onClick={loadOrder}>
              Try again
            </button>
          </div>
        </main>
      </CustomerShell>
    )
  }

  const steps = ['PLACED', 'ACCEPTED', 'PREPARING', 'READY', 'SERVED']
  const current = Math.max(0, steps.indexOf(order.status))

  const statusLabel = {
    PLACED: 'Order received',
    ACCEPTED: 'Accepted by kitchen',
    PREPARING: 'Being prepared',
    READY: 'Ready to serve',
    SERVED: 'Order completed',
    CANCELLED: 'Cancelled',
    REJECTED: 'Could not be accepted'
  }

  return (
    <CustomerShell app={app}>
      <main className="narrow-page order-page">
        <div className="order-success-icon">
          <Check size={30} />
        </div>

        <span className="eyebrow">ORDER CONFIRMED</span>

        <h1>
          Lovely choice, <em>{order.customer}.</em>
        </h1>

        <p className="page-description">
          Your order is in the system. Here's what happens next.
        </p>

        <div className="order-card">
          <div className="order-card-head">
            <div>
              <small>ORDER NUMBER</small>
              <h2>{order.id}</h2>
            </div>

            <span className={`status-pill ${order.status.toLowerCase()}`}>
              {statusLabel[order.status] || order.status}
            </span>
          </div>

          <div className="order-table-info">
            <span>
              <QrCode size={16} /> Table {order.table}
            </span>
            <span>
              <Clock3 size={16} /> About 15–25 min <small>(estimate)</small>
            </span>
          </div>

          {['CANCELLED', 'REJECTED'].includes(order.status) ? (
            <div className="status-message warning">
              Please contact restaurant staff for assistance with this order.
            </div>
          ) : (
            <div className="order-timeline">
              {steps.map((step, i) => (
                <div
                  className={`timeline-step ${i <= current ? 'done' : ''} ${
                    i === current ? 'current' : ''
                  }`}
                  key={step}
                >
                  <span className="timeline-dot">
                    {i < current ? <Check size={13} /> : i + 1}
                  </span>
                  <span>{statusLabel[step]}</span>
                </div>
              ))}
            </div>
          )}

          <h3>Order summary</h3>

          {order.items.map((item, i) => (
            <div className="bill-line" key={`${item.name}-${i}`}>
              <span>
                {item.quantity} × {item.name}
              </span>
              <span>{money(item.quantity * item.price)}</span>
            </div>
          ))}

          <div className="bill-line">
            <span>Subtotal</span>
            <span>{money(order.subtotal)}</span>
          </div>

          {order.discount > 0 && (
            <div className="bill-line discount-line">
              <span>Discount ({order.couponCode})</span>
              <span>−{money(order.discount)}</span>
            </div>
          )}

          <div className="bill-line">
            <span>Tax</span>
            <span>{money(order.tax)}</span>
          </div>

          <div className="bill-total">
            <span>Total</span>
            <b>{money(order.total)}</b>
          </div>

          <button
            className="btn btn-light btn-full print-button"
            onClick={() => window.print()}
          >
            <ReceiptText size={16} /> Print bill / Save as PDF
          </button>

          <button
            className="btn btn-light btn-full"
            onClick={loadOrder}
          >
            <RefreshCw size={16} /> Refresh order status
          </button>

          {lastUpdated && (
            <p className="fine-print">
              Last updated: {lastUpdated.toLocaleTimeString()}
              {' · '}Automatically refreshes every 5 seconds.
            </p>
          )}
        </div>

        <div className="order-bottom-links">
          <Link to="/orders" className="text-link centered-link">
            View order history <ArrowRight size={16} />
          </Link>

          <Link to="/menu" className="text-link centered-link">
            Order something else <ArrowRight size={16} />
          </Link>
        </div>
      </main>
    </CustomerShell>
  )
}



function OrderHistoryPage({ app }) {
  const [customerOrders, setCustomerOrders] = useState([])
  const [searchText, setSearchText] = useState('')
  const [appliedSearch, setAppliedSearch] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const customerPhone = app.session?.phone?.trim()

  const fetchOrders = async () => {
    try {
      const response = await fetch('http://localhost:8080/api/orders')
      if (!response.ok) throw new Error(`Backend error: ${response.status}`)

      const data = await response.json()

      const formattedOrders = data
        .filter(o =>
          customerPhone &&
          o.phoneNumber?.trim() === customerPhone
        )
        .map(o => ({
          id: o.id,
          table: o.tableNumber,
          customer: o.customerName,
          phone: o.phoneNumber,
          total: Number(o.totalAmount),
          status: o.status,
          createdAt: new Date(o.createdAt).getTime(),
          items: (o.items || []).map(i => ({
            name: i.dish?.name || 'Unknown dish',
            quantity: i.quantity,
            price: Number(i.unitPrice)
          }))
        }))

      setCustomerOrders(formattedOrders)
      setError('')
    } catch (err) {
      console.error('Order history error:', err)
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchOrders()
    const timer = setInterval(fetchOrders, 10000)
    return () => clearInterval(timer)
  }, [customerPhone])

  const filteredOrders = customerOrders.filter(o => {
    const query = appliedSearch.toLowerCase()
    return (
      String(o.id).toLowerCase().includes(query) ||
      String(o.table).toLowerCase().includes(query)
    )
  })

  return (
    <CustomerShell app={app}>
      <main className="section page-section">
        <PageHeading
          eyebrow="YOUR SMARTDINE JOURNEY"
          title={<>Every order, <em>in one place.</em></>}
          description="Track current orders and revisit previous bills."
          back="/"
        />

        <form
          onSubmit={e => {
            e.preventDefault()
            setAppliedSearch(searchText.trim())
          }}
          style={{
            display: 'flex',
            gap: 10,
            marginBottom: 24,
            maxWidth: 650
          }}
        >
          <input
            type="search"
            value={searchText}
            onChange={e => setSearchText(e.target.value)}
            placeholder="Search by order number or table number..."
            style={{
              flex: 1,
              minWidth: 0,
              padding: '14px 16px',
              border: '1px solid #dedbd2',
              borderRadius: 12,
              background: '#fff',
              fontSize: 15
            }}
          />
          <button type="submit" className="btn btn-primary">
            <Search size={17} /> Search
          </button>
        </form>

        {appliedSearch && (
          <button
            className="btn btn-light"
            style={{ marginBottom: 18 }}
            onClick={() => {
              setSearchText('')
              setAppliedSearch('')
            }}
          >
            Clear search
          </button>
        )}

        {loading ? (
          <p>Loading your orders...</p>
        ) : error ? (
          <p>Unable to load orders: {error}</p>
        ) : filteredOrders.length ? (
          <div className="history-list">
            {filteredOrders.map(o => (
              <article className="history-card" key={o.id}>
                <div className="history-card-top">
                  <div>
                    <span className="eyebrow">ORDER NUMBER</span>
                    <h3>{o.id}</h3>
                    <small>
                      {new Date(o.createdAt).toLocaleString('en-IN')}
                    </small>
                  </div>
                  <StatusPill status={o.status} />
                </div>

                <div className="history-card-items">
                  {o.items.map((i, n) => (
                    <span key={`${o.id}-${n}`}>
                      {i.quantity}× {i.name}
                    </span>
                  ))}
                </div>

                <div className="history-card-bottom">
                  <span>
                    Table #{o.table} · {o.items.reduce(
                      (n, i) => n + i.quantity, 0
                    )} items
                  </span>
                  <b>{money(o.total)}</b>
                  <Link
                    className="btn btn-light"
                    to={`/orders/${o.id}`}
                  >
                    Track order <ArrowRight size={15} />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <div className="empty-icon">
              <ReceiptText size={28} />
            </div>
            <h2>
              {appliedSearch
                ? 'No matching orders found'
                : 'No orders here yet'}
            </h2>
            <p>
              {appliedSearch
                ? 'Check your order number or table number and try again.'
                : 'Your placed orders will appear here.'}
            </p>
            <Link to="/menu" className="btn btn-primary">
              Explore menu <ArrowRight size={16} />
            </Link>
          </div>
        )}
      </main>
    </CustomerShell>
  )
}

function FavoritesPage({ app }) {
  const saved = app.menu.filter(d => app.favorites.includes(d.id))
  return <CustomerShell app={app}><main className="section page-section"><PageHeading eyebrow="YOUR PERSONAL SHORTLIST" title={<>Saved with <em>love.</em></>} description="Keep the dishes you want to come back to." back="/menu"/>{saved.length ? <div className="dish-grid">{saved.map(d=><DishCard key={d.id} dish={d} app={app}/>)}</div> : <div className="empty-state"><div className="empty-icon"><Heart size={28}/></div><h2>Your favourites will live here.</h2><p>Tap the heart on any dish to save it for later.</p><Link to="/menu" className="btn btn-primary">Discover dishes <ArrowRight size={16}/></Link></div>}</main></CustomerShell>
}

function StaffLogin({ app, role, mode = 'login' }) {
  const isOwner = role === 'owner'
  const isChef = role === 'kitchen'
  const isRegister = mode === 'register'
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [personName, setPersonName] = useState('')
  const [restaurantName, setRestaurantName] = useState('')
  const [phone, setPhone] = useState('')
  const [address, setAddress] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const navigate = useNavigate()

  const hashPassword = async value => {
    const bytes = new TextEncoder().encode(value)
    const digest = await crypto.subtle.digest('SHA-256', bytes)
    return Array.from(new Uint8Array(digest)).map(b => b.toString(16).padStart(2, '0')).join('')
  }

  const submit = async e => {
    e.preventDefault()
    setError('')
    if (!username.trim() || !password) return setError('Enter your email and password.')
    setBusy(true)
    try {
      const email = username.trim().toLowerCase()
      const accountsKey = isOwner ? 'smartdine_owner_accounts_v1' : 'smartdine_chef_accounts_v1'
      const accounts = JSON.parse(localStorage.getItem(accountsKey) || '[]')

      if (isRegister) {
        if (!personName.trim() || !restaurantName.trim() || !phone.trim() || (isOwner && !address.trim())) {
          setError(isOwner ? 'Complete all restaurant and owner details.' : 'Complete your name, restaurant, and phone number.')
          return
        }
        if (password.length < 8) {
          setError('Use a password with at least 8 characters.')
          return
        }
        if (password !== confirmPassword) {
          setError('Passwords do not match.')
          return
        }
        if (accounts.some(account => account.email === email)) {
          setError('An account with this email already exists. Please sign in.')
          return
        }
        const account = {
          id: `${isOwner ? 'owner' : 'chef'}-${Date.now()}`,
          name: personName.trim(),
          restaurantName: restaurantName.trim(),
          email,
          phone: phone.trim(),
          ...(isOwner ? { address: address.trim() } : {}),
          passwordHash: await hashPassword(password),
          createdAt: Date.now(),
        }
        localStorage.setItem(accountsKey, JSON.stringify([...accounts, account]))
        app.setStaff({ role, username: account.email, name: account.name, restaurantName: account.restaurantName, phone: account.phone, ...(account.address ? { address: account.address } : {}), accountId: account.id })
        app.setToast(isOwner ? 'Restaurant portal account created' : 'Chef account created successfully')
        navigate(isOwner ? '/owner/dashboard' : '/kitchen/orders')
      } else {
        const account = accounts.find(item => item.email === email)
        if (!account) {
          setError(isOwner ? 'No account found for this email. Register your restaurant first.' : 'No chef account found. Register as a chef first.')
          return
        }
        const passwordHash = await hashPassword(password)
        if (passwordHash !== account.passwordHash) {
          setError('Incorrect email or password. Please try again.')
          return
        }
        app.setStaff({ role, username: account.email, name: account.name, restaurantName: account.restaurantName, phone: account.phone, ...(account.address ? { address: account.address } : {}), accountId: account.id })
        app.setToast(isOwner ? `Welcome back, ${account.name.split(' ')[0]}!` : `Welcome to the kitchen, Chef ${account.name.split(' ')[0]}!`)
        navigate(isOwner ? '/owner/dashboard' : '/kitchen/orders')
      }
    } catch (err) {
      setError('Could not access local demo storage. Please try again in this browser.')
    } finally {
      setBusy(false)
    }
  }

  const title = isOwner
    ? (isRegister ? <>Bring your restaurant <em>online.</em></> : <>Welcome <em>back.</em></>)
    : (isRegister ? <>Join the <em>kitchen.</em></> : <>Ready to <em>cook?</em></>)
  const description = isOwner
    ? (isRegister ? 'Create your restaurant workspace to manage your menu, orders and performance in one place.' : 'Sign in to manage your menu, orders, inventory and restaurant performance.')
    : (isRegister ? 'Create your chef account to access the kitchen order board for your restaurant.' : 'Sign in to view incoming orders, follow kitchen notes and update preparation status.')

  return <main className="staff-login-page">
    <Link className="brand" to="/"><span className="brand-mark">{isOwner ? <Utensils size={19}/> : <ChefHat size={19}/>}</span><span>smart<span className="brand-accent">dine</span><small>{isOwner ? 'RESTAURANT OPERATIONS' : 'CHEF & KITCHEN PORTAL'}</small></span></Link>
    <div className="staff-login-card owner-auth-card">
      <div className="staff-login-icon">{isOwner ? <LayoutDashboard size={25}/> : <ChefHat size={25}/>}</div>
      <span className="eyebrow">{isOwner ? 'RESTAURANT OWNER PORTAL' : 'SEPARATE CHEF PORTAL'}</span>
      <h1>{title}</h1>
      <p>{description}</p>
      <form onSubmit={submit}>
        {isRegister && <>
          <label className="field-label" htmlFor="staff-full-name">{isOwner ? 'Owner full name' : 'Chef full name'}</label>
          <input className="input" id="staff-full-name" value={personName} onChange={e => setPersonName(e.target.value)} autoComplete="name" required placeholder={isOwner ? 'Your full name' : 'Chef name'} />
          <label className="field-label" htmlFor="staff-restaurant-name">Restaurant name</label>
          <input className="input" id="staff-restaurant-name" value={restaurantName} onChange={e => setRestaurantName(e.target.value)} required placeholder="Restaurant you work at" />
        </>}
        <label className="field-label" htmlFor="staff-email">Email address</label>
        <input className="input" id="staff-email" type="email" value={username} onChange={e => setUsername(e.target.value)} autoComplete="email" required placeholder="you@restaurant.com" />
        {isRegister && <>
          <label className="field-label" htmlFor="staff-phone">Contact phone</label>
          <input className="input" id="staff-phone" type="tel" value={phone} onChange={e => setPhone(e.target.value)} autoComplete="tel" required minLength={10} placeholder="10-digit phone number" />
          {isOwner && <>
            <label className="field-label" htmlFor="restaurant-address">Restaurant address</label>
            <textarea className="input auth-textarea" id="restaurant-address" value={address} onChange={e => setAddress(e.target.value)} required rows={2} placeholder="Street, area, city" />
          </>}
        </>}
        <label className="field-label" htmlFor="staff-password">Password</label>
        <input className="input" id="staff-password" type="password" value={password} onChange={e => setPassword(e.target.value)} autoComplete={isRegister ? 'new-password' : 'current-password'} required minLength={isRegister ? 8 : undefined} placeholder={isRegister ? 'At least 8 characters' : 'Enter your password'} />
        {isRegister && <>
          <label className="field-label" htmlFor="confirm-password">Confirm password</label>
          <input className="input" id="confirm-password" type="password" value={confirmPassword} onChange={e => setConfirmPassword(e.target.value)} autoComplete="new-password" required minLength={8} placeholder="Re-enter your password" />
        </>}
        {error && <p className="field-error" role="alert">{error}</p>}
        <button className="btn btn-primary btn-full" type="submit" disabled={busy}>{busy ? 'Please wait…' : isRegister ? (isOwner ? 'Create restaurant account' : 'Create chef account') : (isOwner ? 'Sign in to owner portal' : 'Sign in to kitchen')} <ArrowRight size={17}/></button>
      </form>
      <div className="owner-auth-switch">{isRegister ? 'Already have an account?' : 'New here?'} <Link to={isOwner ? (isRegister ? '/owner/login' : '/owner/register') : (isRegister ? '/chef/login' : '/chef/register')}>{isRegister ? 'Sign in' : (isOwner ? 'Register your restaurant' : 'Register as a chef')}</Link></div>
      <div className="demo-credentials"><ShieldCheck size={16}/><span><b>Separate access · frontend demo</b><small>{isOwner ? 'Owner accounts and chef accounts are stored separately in this browser.' : 'Only an email registered through the chef registration form can sign in to this demo kitchen portal.'} This is not production authentication.</small></span></div>
      <Link className="text-link centered-link" to="/">← Back to customer website</Link>
      <div className="owner-auth-switch">{isOwner ? <>Kitchen team? <Link to="/chef/login">Open chef portal</Link></> : <>Restaurant owner? <Link to="/owner/login">Open owner portal</Link></>}</div>
    </div>
  </main>
}

function OwnerGate({ app }) {
  const { pathname } = window.location
  if (app.staff?.role !== 'owner') return <NavigateTo to="/owner/login"/>
  return <OwnerDashboard app={app} pathname={pathname}/>
}
function NavigateTo({ to }) { const navigate = useNavigate(); useEffect(()=>{navigate(to,{replace:true})},[navigate,to]); return <div className="route-loading">Opening SmartDine…</div> }
const ownerNav = [
  { to:'/owner/dashboard', label:'Overview', icon:LayoutDashboard },
  { to:'/owner/menu', label:'Menu management', icon:Utensils },
  { to:'/owner/orders', label:'Orders', icon:ClipboardList },
  { to:'/owner/inventory', label:'Inventory', icon:Boxes },
  { to:'/owner/analytics', label:'Analytics', icon:ChartNoAxesCombined },
]
function OwnerDashboard({ app, pathname }) {
  const navigate = useNavigate()
const current = pathname === '/owner/revenue'
  ? 'Revenue Details'
  : ownerNav.find(n=>pathname===n.to)?.label || (pathname.includes('/menu')?'Menu management':'Overview')  
  const logout = () => { app.setStaff(null); navigate('/owner/login') }
const content =
  pathname === '/owner/menu' ? <OwnerMenu app={app}/> :
  pathname === '/owner/orders' ? <OwnerOrders app={app}/> :
  pathname === '/owner/inventory' ? <OwnerInventory app={app}/> :
  pathname === '/owner/analytics' ? <OwnerAnalytics app={app}/> :
  pathname === '/owner/revenue' ? <OwnerRevenue app={app}/> :
  <OwnerOverview app={app}/> 
   return <div className="admin-shell"><aside className="admin-sidebar"><Link className="brand admin-brand" to="/"><span className="brand-mark"><Utensils size={18}/></span><span>smart<span className="brand-accent">dine</span><small>OWNER STUDIO</small></span></Link><div className="admin-restaurant"><span className="restaurant-avatar"><Utensils size={18}/></span><span><b>{app.staff?.restaurantName || 'Your restaurant'}</b><small><span className="live-dot"/> Restaurant active</small></span><ChevronDown size={15}/></div><small className="sidebar-label">WORKSPACE</small><nav className="admin-nav">{ownerNav.map(n=><NavLink key={n.to} to={n.to} className={({isActive})=>`admin-nav-link ${isActive?'active':''}`}><n.icon size={18}/>{n.label}{n.label==='Orders'&&<span className="nav-count">{app.orders.filter(o=>!['SERVED','CANCELLED','REJECTED'].includes(o.status)).length}</span>}</NavLink>)}</nav><div className="sidebar-bottom"><button className="admin-nav-link" onClick={logout}><LogOut size={18}/> Sign out</button><div className="profile-mini"><span className="profile-avatar">{(app.staff?.name || 'O').slice(0, 1).toUpperCase()}</span><span><b>{app.staff?.name || 'Restaurant Owner'}</b><small>{app.staff?.username || 'Demo account'}</small></span><Settings size={16}/></div></div></aside><div className="admin-main"><header className="admin-topbar"><div><span className="breadcrumb">SmartDine / Workspace / </span><b>{current}</b></div><div className="admin-top-actions"><span className="today-label">Wednesday · Demo mode</span><button className="icon-btn" onClick={()=>app.setToast('You’re all caught up.')} aria-label="Notifications"><Bell size={18}/></button><span className="profile-avatar">{(app.staff?.name || 'O').slice(0, 1).toUpperCase()}</span></div></header><main className="admin-content">{content}</main></div></div>
}

function OwnerOverview({ app }) {
  
const [revenuePeriod, setRevenuePeriod] = useState('month')

const active = app.orders.filter(o =>
  !['SERVED', 'CANCELLED', 'REJECTED'].includes(o.status)
)

const completed = app.orders.filter(o => o.status === 'SERVED')

const now = new Date()

const revenueOrders = completed.filter(o => {
  if (!o.createdAt) return false

  const date = new Date(o.createdAt)

  if (revenuePeriod === 'day') {
    return date.toDateString() === now.toDateString()
  }

  if (revenuePeriod === 'month') {
    return date.getMonth() === now.getMonth() &&
      date.getFullYear() === now.getFullYear()
  }

  return date.getFullYear() === now.getFullYear()
})

const revenue = revenueOrders.reduce(
  (total, order) => total + Number(order.total || 0), 0
)

  

  const currentDate = now.toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric'
  }).toUpperCase()

  const hour = now.getHours()

  const greeting =
    hour < 12 ? 'Good morning' :
    hour < 17 ? 'Good afternoon' :
    hour < 21 ? 'Good evening' :
    'Good night'

  return <>
    <div className="admin-page-heading">
      <div>
        <span className="eyebrow">{currentDate}</span>
        <h1>{greeting}, {(app.staff?.name || 'Owner').split(' ')[0]} <span>✳</span></h1>
        <p>Here’s what’s happening at {app.staff?.restaurantName || 'your restaurant'} today.</p>
      </div>
      <Link className="btn btn-primary" to="/owner/menu">
        <Plus size={17}/> Add menu item
      </Link>
    </div>

    <div className="stats-grid">
      <StatCard icon={ClipboardList} label="Active orders" value={active.length} note="Across all tables" trend="Live demo data"/>

<div
  className="stat-card revenue-stat-card revenue-card-link"
  onClick={() => window.location.href = '/owner/revenue'}
  role="link"
  tabIndex={0}
  onKeyDown={e => {
    if (e.key === 'Enter' || e.key === ' ') {
      window.location.href = '/owner/revenue'
    }
  }}
>
  <div className="stat-top">
    <span>Recorded revenue</span>
    <span className="stat-icon">
      <Wallet size={20}/>
    </span>
  </div>

  <div className="stat-value">
    {money(revenue)}
  </div>

  <div className="revenue-card-action">
    <span>View revenue details</span>
    <ArrowRight size={17}/>
  </div>

  <div className="stat-note">
    Daily, monthly and yearly breakdown
  </div>
</div>
      <StatCard icon={Utensils} label="Menu items" value={app.menu.length} note={`${app.menu.filter(d => d.available).length} currently available`} trend="Menu inventory"/>
      <StatCard icon={Boxes} label="Low-stock alerts" value={app.inventory.filter(i => i.stock <= i.threshold).length} note="Ingredients to check" trend="Stock monitoring"/>
    </div>

    <div className="admin-two-col">
      <section className="admin-card">
        <div className="admin-card-heading">
          <div>
            <h2>Live order board</h2>
            <p>Keep service moving smoothly.</p>
          </div>
          <Link to="/owner/orders" className="text-link">View all <ArrowRight size={15}/></Link>
        </div>
        <div className="admin-table-wrap">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Order</th>
                <th>Table</th>
                <th>Customer</th>
                <th>Status</th>
                <th>Total</th>
              </tr>
            </thead>
            <tbody>
              {app.orders.slice(0, 5).map(o => (
                <tr key={o.id}>
                  <td><b>{o.id}</b></td>
                  <td>#{o.table}</td>
                  <td>{o.customer}</td>
                  <td><StatusPill status={o.status}/></td>
                  <td>{money(o.total)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="admin-card">
        <div className="admin-card-heading">
          <div>
            <h2>Needs attention</h2>
            <p>Quick checks for your team.</p>
          </div>
          <Bell size={18}/>
        </div>
        {app.inventory.filter(i => i.stock <= i.threshold).map(i => (
          <div className="alert-row" key={i.id}>
            <span className="alert-icon"><Boxes size={17}/></span>
            <span>
              <b>{i.name}</b>
              <small>{i.stock} {i.unit} left · threshold {i.threshold} {i.unit}</small>
            </span>
            <span className="alert-label">Low stock</span>
          </div>
        ))}
        {!app.inventory.some(i => i.stock <= i.threshold) && (
          <div className="empty-inline"><Check size={17}/> All stock levels look good.</div>
        )}
        <Link to="/owner/inventory" className="text-link inventory-link">
          Manage inventory <ArrowRight size={15}/>
        </Link>
      </section>
    </div>

    <section className="admin-card quick-actions">
      <div className="admin-card-heading">
        <div>
          <h2>Quick actions</h2>
          <p>Common tasks, one click away.</p>
        </div>
      </div>
      <div className="quick-action-grid">
        <Link to="/owner/menu"><span><Plus size={19}/></span><b>Add a dish</b><small>Update your menu</small></Link>
        <Link to="/owner/orders"><span><ClipboardList size={19}/></span><b>Manage orders</b><small>Check order progress</small></Link>
        <Link to="/owner/analytics"><span><TrendingUp size={19}/></span><b>View analytics</b><small>Understand your sales</small></Link>
        <Link to="/owner/inventory"><span><Boxes size={19}/></span><b>Check inventory</b><small>Review stock alerts</small></Link>
      </div>
    </section>
  </>
}

function StatCard({ icon:Icon, label, value, note, trend }) { return <div className="stat-card"><div className="stat-top"><span>{label}</span><span className="stat-icon"><Icon size={18}/></span></div><div className="stat-value">{value}</div><div className="stat-note">{note}</div><div className="stat-trend"><TrendingUp size={13}/>{trend}</div></div> }
function StatusPill({ status }) { const labels={PLACED:'Placed',ACCEPTED:'Accepted',PREPARING:'Preparing',READY:'Ready',SERVED:'Completed',CANCELLED:'Cancelled',REJECTED:'Rejected'}; return <span className={`status-pill ${status.toLowerCase()}`}>{labels[status]||status}</span> }
function OwnerMenu({ app }) {
  const [search,setSearch]=useState('')
  const [editing,setEditing]=useState(null)

const [form, setForm] = useState({
  name: '',
  category: 'Mains',
  type: 'Veg',
  price: '',
  calories: '',
  protein: '',
  carbs: '',
  fat: '',
  fiber: '',
  sugar: '',
  sodium: '',
  time: '15',
  description: '',
  image: '',
  ingredients: '',
  allergens: '',
  available: true
})
  const [error,setError]=useState('')

const blank = {
  name: '',
  category: 'Mains',
  type: 'Veg',
  price: '',
  calories: '',
  protein: '',
  carbs: '',
  fat: '',
  fiber: '',
  sugar: '',
  sodium: '',
  time: '15',
  description: '',
  image: '',
  ingredients: '',
  allergens: '',
  available: true
}
  const filtered=app.menu.filter(d=>d.name.toLowerCase().includes(search.toLowerCase())||d.category.toLowerCase().includes(search.toLowerCase()))
  const openNew=()=>{setEditing('new');setForm({...blank});setError('')}

const openEdit = d => {
  setEditing(d.id)
  setForm({
    ...blank,
    ...d,
    price: String(d.price ?? ''),
    calories: String(d.calories ?? ''),
    protein: String(d.protein ?? ''),
    carbs: String(d.carbs ?? ''),
    fat: String(d.fat ?? ''),
    fiber: String(d.fiber ?? ''),
    sugar: String(d.sugar ?? ''),
    sodium: String(d.sodium ?? ''),
    time: String(d.time ?? '15'),
    ingredients: (d.ingredients || []).join(', '),
    allergens: (d.allergens || []).join(', ')
  })
  setError('')
}


const save = async (e) => {
  e.preventDefault()

  if (!form.name.trim() || Number(form.price) <= 0) {
    return setError('Enter a dish name and a price greater than zero.')
  }

  const old = app.menu.find(d => d.id === editing)

  const payload = {
    name: form.name.trim(),
    price: Number(form.price),
    imageUrl: form.image.trim() || old?.image || '',
    calories: Number(form.calories) || 0,
    protein: Number(form.protein) || 0,
    carbs: Number(form.carbs) || 0,
    fat: Number(form.fat) || 0,
    fiber: Number(form.fiber) || 0,
    sugar: Number(form.sugar) || 0,
    sodium: Number(form.sodium) || 0,
    category: form.category,
    foodType: form.type,
    description: form.description,
    preparationTime: Number(form.time) || 15,
    ingredients: form.ingredients.split(',').map(s => s.trim()).filter(Boolean),
    allergens: form.allergens.split(',').map(s => s.trim()).filter(Boolean),
    available: form.available
  }

  try {
    const isEditing = editing !== 'new'

    const response = await fetch(
      isEditing
        ? `http://localhost:8080/api/dishes/${editing}`
        : 'http://localhost:8080/api/dishes',
      {
        method: isEditing ? 'PUT' : 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      }
    )

    if (!response.ok) throw new Error('Could not save dish')

    const saved = await response.json()

    const item = {
      ...saved,
      image: saved.imageUrl || '',
      type: saved.foodType || 'Veg',
      time: saved.preparationTime || 15,
      ingredients: saved.ingredients || [],
      allergens: saved.allergens || [],
      available: saved.available ?? true,
      rating: old?.rating || 4.5,
      tag: old?.tag || 'New'
    }

    app.setMenu(current =>
      isEditing
        ? current.map(d => d.id === item.id ? item : d)
        : [item, ...current]
    )

    app.setToast(isEditing ? 'Menu item updated' : 'New menu item added')
    setEditing(null)
    setError('')
  } catch (error) {
    console.error(error)
    setError('Unable to save dish. Check your backend connection.')
  }
}


const remove = async (d) => {
  if (!window.confirm(`Remove ${d.name} from the menu?`)) return

  try {
    const response = await fetch(
      `http://localhost:8080/api/dishes/${d.id}`,
      { method: 'DELETE' }
    )

    if (!response.ok) {
      throw new Error('Failed to delete dish')
    }

    app.setMenu(current =>
      current.filter(x => x.id !== d.id)
    )

    app.setToast('Menu item removed')
  } catch (error) {
    console.error(error)
    app.setToast('Unable to remove menu item')
  }
}

return (
  <>
    <div className="admin-page-heading">
      <div>
        <span className="eyebrow">YOUR FOOD, YOUR WAY</span>
        <h1>Menu management</h1>
        <p>Add dishes, keep details fresh, and control availability.</p>
      </div>
      <button className="btn btn-primary" onClick={openNew}>
        <Plus size={17}/> Add menu item
      </button>
    </div>

    <section className="admin-card">
      <div className="admin-card-heading">
        <div>
          <h2>All menu items <span className="count-bubble">{filtered.length}</span></h2>
          <p>Menu changes are saved to the database.</p>
        </div>
        <div className="admin-search">
          <Search size={16}/>
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search dishes..."/>
        </div>
      </div>

      <div className="admin-table-wrap">
        <table className="admin-table">
          <thead>
            <tr>
              <th>Dish</th>
              <th>Category</th>
              <th>Type</th>
              <th>Price</th>
              <th>Availability</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map(d => (
              <tr key={d.id}>
                <td>
                  <div className="table-dish">
                    <img src={d.image} alt=""/>
                    <span>
                      <b>{d.name}</b>
                      <small>{d.calories} kcal · {d.time} min</small>
                    </span>
                  </div>
                </td>
                <td>{d.category}</td>
                <td>{d.type}</td>
                <td><b>{money(d.price)}</b></td>

                <td>
                  <button
                    className={`availability-badge ${d.available ? 'on' : 'off'}`}
                    onClick={async () => {
                      try {
                        const response = await fetch(
                          `http://localhost:8080/api/dishes/${d.id}`,
                          {
                            method: 'PUT',
                            headers: { 'Content-Type': 'application/json' },
                            body: JSON.stringify({
                              name: d.name,
                              price: d.price,
                              imageUrl: d.image,
                              calories: d.calories,
                              protein: d.protein,
                              carbs: d.carbs,
                              fat: d.fat,
                              fiber: d.fiber,
                              sugar: d.sugar,
                              sodium: d.sodium,
                              category: d.category,
                              foodType: d.type,
                              description: d.description,
                              preparationTime: d.time,
                              ingredients: d.ingredients || [],
                              allergens: d.allergens || [],
                              available: !d.available
                            })
                          }
                        )

                        if (!response.ok) throw new Error('Update failed')

                        const updated = await response.json()

                        app.setMenu(current =>
                          current.map(x =>
                            x.id === d.id
                              ? { ...x, available: updated.available }
                              : x
                          )
                        )

                        app.setToast('Availability updated successfully')
                      } catch (error) {
                        console.error(error)
                        app.setToast('Unable to update availability')
                      }
                    }}
                  >
                    <span/>
                    {d.available ? 'Available' : 'Unavailable'}
                  </button>
                </td>

                <td>
                  <div className="table-actions">
                    <button className="small-action" onClick={() => openEdit(d)}>Edit</button>
                    <button className="small-action delete" onClick={() => remove(d)}>Remove</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {!filtered.length && (
          <div className="empty-inline">No menu items match your search.</div>
        )}
      </div>
    </section>

    {editing && (
      <div className="modal-backdrop" onClick={() => setEditing(null)}>
        <form className="edit-modal" onClick={e => e.stopPropagation()} onSubmit={save}>
          <div className="modal-heading">
            <div>
              <span className="eyebrow">MENU EDITOR</span>
              <h2>{editing === 'new' ? 'Add a dish' : 'Edit dish'}</h2>
            </div>
            <button type="button" className="icon-btn" onClick={() => setEditing(null)} aria-label="Close">
              <X/>
            </button>
          </div>

          <div className="form-grid">
            <div className="form-field full">
              <label className="field-label">Dish name *</label>
              <input className="input" value={form.name} onChange={e => setForm({...form, name: e.target.value})} required/>
            </div>

            <div className="form-field">
              <label className="field-label">Price (INR) *</label>
              <input className="input" type="number" min="1" value={form.price} onChange={e => setForm({...form, price: e.target.value})} required/>
            </div>

            <div className="form-field">
              <label className="field-label">Calories (kcal)</label>
              <input className="input" type="number" min="0" value={form.calories} onChange={e => setForm({...form, calories: e.target.value})}/>
            </div>

            <div className="form-field">
              <label className="field-label">Protein (g)</label>
              <input className="input" type="number" min="0" step="0.1" value={form.protein} onChange={e => setForm({...form, protein: e.target.value})}/>
            </div>

            <div className="form-field">
              <label className="field-label">Carbohydrates (g)</label>
              <input className="input" type="number" min="0" step="0.1" value={form.carbs} onChange={e => setForm({...form, carbs: e.target.value})}/>
            </div>

            <div className="form-field">
              <label className="field-label">Total fat (g)</label>
              <input className="input" type="number" min="0" step="0.1" value={form.fat} onChange={e => setForm({...form, fat: e.target.value})}/>
            </div>

            <div className="form-field">
              <label className="field-label">Fiber (g)</label>
              <input className="input" type="number" min="0" step="0.1" value={form.fiber} onChange={e => setForm({...form, fiber: e.target.value})}/>
            </div>

            <div className="form-field">
              <label className="field-label">Sugar (g)</label>
              <input className="input" type="number" min="0" step="0.1" value={form.sugar} onChange={e => setForm({...form, sugar: e.target.value})}/>
            </div>

            <div className="form-field">
              <label className="field-label">Sodium (mg)</label>
              <input className="input" type="number" min="0" step="1" value={form.sodium} onChange={e => setForm({...form, sodium: e.target.value})}/>
            </div>

            <div className="form-field">
              <label className="field-label">Category</label>
              <select className="input" value={form.category} onChange={e => setForm({...form, category: e.target.value})}>
                {['Starters', 'Mains', 'Sides', 'Desserts', 'Drinks'].map(c => <option key={c}>{c}</option>)}
              </select>
            </div>

            <div className="form-field">
              <label className="field-label">Food type</label>
              <select className="input" value={form.type} onChange={e => setForm({...form, type: e.target.value})}>
                {['Veg', 'Non-Veg', 'Egg'].map(c => <option key={c}>{c}</option>)}
              </select>
            </div>

            <div className="form-field full">
              <label className="field-label">Description</label>
              <textarea className="input textarea" rows="2" value={form.description} onChange={e => setForm({...form, description: e.target.value})}/>
            </div>

            <div className="form-field full">
              <label className="field-label">Image URL</label>
              <input className="input" value={form.image} onChange={e => setForm({...form, image: e.target.value})} placeholder="https://..."/>
            </div>

            <div className="form-field full">
              <label className="field-label">Ingredients (comma-separated)</label>
              <input className="input" value={form.ingredients} onChange={e => setForm({...form, ingredients: e.target.value})}/>
            </div>

            <div className="form-field full">
              <label className="field-label">Allergens (comma-separated)</label>
              <input className="input" value={form.allergens} onChange={e => setForm({...form, allergens: e.target.value})}/>
            </div>
          </div>

          {error && <p className="field-error">{error}</p>}

          <div className="modal-actions">
            <button type="button" className="btn btn-light" onClick={() => setEditing(null)}>Cancel</button>
            <button className="btn btn-primary" type="submit">
              <Check size={17}/> Save item
            </button>
          </div>
        </form>
      </div>
    )}
  </>
)
}
function OwnerOrders({ app }) {
  const [filter,setFilter]=useState('All')
  const filtered=app.orders.filter(o=>filter==='All'||o.status===filter)
  return <><div className="admin-page-heading"><div><span className="eyebrow">SERVICE IN MOTION</span><h1>Orders</h1><p>Review customer orders and totals. Chefs update preparation status in the separate Chef Portal.</p></div><button className="btn btn-light" onClick={()=>app.setToast('Order list is up to date.')}><RefreshCw size={16}/> Refresh</button></div><div className="order-filter-row">{['All','PLACED','ACCEPTED','PREPARING','READY','SERVED'].map(s=><button key={s} className={`filter-chip ${filter===s?'active':''}`} onClick={()=>setFilter(s)}>{s==='All'?'All orders':s.charAt(0)+s.slice(1).toLowerCase()}</button>)}</div><section className="admin-card"><div className="admin-table-wrap"><table className="admin-table"><thead><tr><th>Order</th><th>Table / customer</th><th>Items</th><th>Time</th><th>Total</th><th>Current status</th></tr></thead><tbody>{filtered.map(o=><tr key={o.id}><td><b>{o.id}</b></td><td><b>Table #{o.table}</b><small className="table-sub">{o.customer}</small></td><td>{o.items.map(i=>`${i.quantity}× ${i.name}`).join(', ')}</td><td>{Math.max(1,Math.floor((Date.now()-o.createdAt)/60000))} min ago</td><td><b>{money(o.total)}</b></td><td><StatusPill status={o.status}/></td></tr>)}</tbody></table>{!filtered.length&&<div className="empty-inline">No orders in this status.</div>}</div></section><div className="admin-card" style={{marginTop:18}}><p className="helper-copy">Chef team access: <Link className="text-link" to="/chef/login">Open Chef Portal <ArrowRight size={15}/></Link></p></div></>

}

function OwnerRevenue({ app }) {
  const [filter, setFilter] = useState('All')
  const [chartPeriod, setChartPeriod] = useState('Daily')

  const completedOrders = app.orders.filter(
    o => o.status === 'SERVED'
  )

  const now = new Date()

  const getDate = o => new Date(o.createdAt)

  const todayOrders = completedOrders.filter(o =>
    getDate(o).toDateString() === now.toDateString()
  )

  const monthOrders = completedOrders.filter(o => {
    const date = getDate(o)
    return date.getMonth() === now.getMonth() &&
      date.getFullYear() === now.getFullYear()
  })

  const yearOrders = completedOrders.filter(o =>
    getDate(o).getFullYear() === now.getFullYear()
  )

  const totalRevenue = orders =>
    orders.reduce((sum, o) => sum + Number(o.total || 0), 0)

const chartData = (() => {
  if (chartPeriod === 'Daily') {
    return Array.from({ length: 7 }, (_, i) => {
      const date = new Date()
      date.setDate(date.getDate() - (6 - i))

      const orders = completedOrders.filter(o =>
        getDate(o).toDateString() === date.toDateString()
      )

      return {
        label: date.toLocaleDateString('en-IN', { weekday: 'short' }),
        amount: totalRevenue(orders)
      }
    })
  }

  if (chartPeriod === 'Monthly') {
    return Array.from({ length: 12 }, (_, i) => {
      const date = new Date(now.getFullYear(), now.getMonth() - 11 + i, 1)

      const orders = completedOrders.filter(o => {
        const d = getDate(o)
        return d.getMonth() === date.getMonth() &&
          d.getFullYear() === date.getFullYear()
      })

      return {
        label: date.toLocaleDateString('en-IN', { month: 'short' }),
        amount: totalRevenue(orders)
      }
    })
  }

  return Array.from({ length: 5 }, (_, i) => {
    const year = now.getFullYear() - 4 + i
    const orders = completedOrders.filter(o =>
      getDate(o).getFullYear() === year
    )

    return {
      label: String(year),
      amount: totalRevenue(orders)
    }
  })
})()

const maxRevenue = Math.max(...chartData.map(item => item.amount), 1)


  const filteredOrders = completedOrders.filter(o => {
    const date = getDate(o)

    if (filter === 'Today') {
      return date.toDateString() === now.toDateString()
    }

    if (filter === 'Month') {
      return date.getMonth() === now.getMonth() &&
        date.getFullYear() === now.getFullYear()
    }

    if (filter === 'Year') {
      return date.getFullYear() === now.getFullYear()
    }

    return true
  })

  return (
    <>
      <div className="admin-page-heading">
        <div>
          <span className="eyebrow">BUSINESS PERFORMANCE</span>
          <h1>Revenue Details</h1>
          <p>Track your restaurant's completed order revenue.</p>
        </div>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-top">Today's Revenue</div>
          <div className="stat-value">{money(totalRevenue(todayOrders))}</div>
          <div className="stat-note">{todayOrders.length} completed orders</div>
        </div>

        <div className="stat-card">
          <div className="stat-top">This Month</div>
          <div className="stat-value">{money(totalRevenue(monthOrders))}</div>
          <div className="stat-note">{monthOrders.length} completed orders</div>
        </div>

        <div className="stat-card">
          <div className="stat-top">This Year</div>
          <div className="stat-value">{money(totalRevenue(yearOrders))}</div>
          <div className="stat-note">{yearOrders.length} completed orders</div>
        </div>

        <div className="stat-card">
          <div className="stat-top">All-Time Revenue</div>
          <div className="stat-value">{money(totalRevenue(completedOrders))}</div>
          <div className="stat-note">{completedOrders.length} completed orders</div>
        </div>
      </div>

      <section className="admin-card revenue-chart-card">
        <div className="admin-card-heading">
          <div>
            <h2>Revenue Analytics</h2>
            <p>Track your restaurant's revenue over time.</p>
          </div>
        </div>

        <div className="order-filter-row">
          {['Daily', 'Monthly', 'Yearly'].map(period => (
            <button
              key={period}
              className={`filter-chip ${chartPeriod === period ? 'active' : ''}`}
              onClick={() => setChartPeriod(period)}
            >
              {period}
            </button>
          ))}
        </div>

        <div className="revenue-chart-total">
          <span>Total revenue</span>
          <h2>{money(totalRevenue(chartData.map(item => ({ total: item.amount }))))}</h2>
        </div>

        <div className="revenue-chart-bars">
          {chartData.map((item, index) => (
            <div className="revenue-chart-column" key={index}>
              <span className="revenue-chart-amount">
                {item.amount > 0 ? money(item.amount) : ''}
              </span>
              <div className="revenue-chart-track">
                <div
                  className="revenue-chart-bar"
                  style={{
                    height: `${Math.max((item.amount / maxRevenue) * 100, item.amount > 0 ? 4 : 0)}%`
                  }}
                />
              </div>
              <span className="revenue-chart-label">{item.label}</span>
            </div>
          ))}
        </div>
      </section>


      <section className="admin-card">
        <div className="admin-card-heading">
          <div>
            <h2>Revenue History</h2>
            <p>View revenue from completed orders.</p>
          </div>
        </div>

        <div className="order-filter-row">
          {['All', 'Today', 'Month', 'Year'].map(item => (
            <button
              key={item}
              className={`filter-chip ${filter === item ? 'active' : ''}`}
              onClick={() => setFilter(item)}
            >
              {item === 'All' ? 'All time' : item}
            </button>
          ))}
        </div>

        <div className="admin-table-wrap">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Order</th>
                <th>Customer</th>
                <th>Date</th>
                <th>Amount</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              {filteredOrders.map(o => (
                <tr key={o.id}>
                  <td><b>{o.id}</b></td>
                  <td>{o.customer || 'Guest'}</td>
                  <td>
                    {getDate(o).toLocaleString('en-IN')}
                  </td>
                  <td><b>{money(o.total)}</b></td>
                  <td><StatusPill status={o.status}/></td>
                </tr>
              ))}
            </tbody>
          </table>

          {!filteredOrders.length && (
            <div className="empty-inline">
              No completed orders found for this period.
            </div>
          )}
        </div>
      </section>
    </>
  )
}


function OwnerInventory({ app }) {
  const [newName,setNewName]=useState('')
  const [newStock,setNewStock]=useState('')
  const [newUnit,setNewUnit]=useState('kg')
  const [newThreshold,setNewThreshold]=useState('2')
  const [error,setError]=useState('')
  const add= e=>{e.preventDefault();if(!newName.trim()||Number(newStock)<0)return setError('Enter an ingredient and a valid stock quantity.');app.setInventory([...app.inventory,{id:`inv-${Date.now()}`,name:newName.trim(),unit:newUnit,stock:Number(newStock),threshold:Number(newThreshold)||0}]);setNewName('');setNewStock('');setError('');app.setToast('Inventory item added')}
  return <><div className="admin-page-heading"><div><span className="eyebrow">KNOW WHAT’S IN THE KITCHEN</span><h1>Inventory</h1><p>Track ingredient stock and spot low-stock items before service.</p></div><span className="stock-count">{app.inventory.filter(i=>i.stock<=i.threshold).length} low-stock alerts</span></div><div className="stats-grid inventory-stats"><StatCard icon={Boxes} label="Tracked ingredients" value={app.inventory.length} note="Inventory records" trend="Local demo"/><StatCard icon={Bell} label="Needs restocking" value={app.inventory.filter(i=>i.stock<=i.threshold).length} note="At or below threshold" trend="Check soon"/><StatCard icon={Check} label="Healthy stock" value={app.inventory.filter(i=>i.stock>i.threshold).length} note="Above threshold" trend="Looking good"/></div><section className="admin-card"><div className="admin-card-heading"><div><h2>Ingredient stock</h2><p>Use the plus/minus controls to record a stock adjustment.</p></div></div><div className="admin-table-wrap"><table className="admin-table"><thead><tr><th>Ingredient</th><th>On hand</th><th>Restock threshold</th><th>Stock level</th><th>Adjust</th></tr></thead><tbody>{app.inventory.map(i=><tr key={i.id}><td><b>{i.name}</b></td><td>{i.stock.toFixed(1)} {i.unit}</td><td>{i.threshold.toFixed(1)} {i.unit}</td><td><div className="stock-meter"><span className={i.stock<=i.threshold?'low':''} style={{width:`${Math.min(100,i.stock/Math.max(i.threshold*2,1)*100)}%`}}/></div><small className={i.stock<=i.threshold?'low-text':'healthy-text'}>{i.stock<=i.threshold?'Restock needed':'In range'}</small></td><td><div className="qty-control small"><button aria-label={`Reduce ${i.name}`} onClick={()=>app.setInventory(app.inventory.map(x=>x.id===i.id?{...x,stock:Math.max(0,Math.round((x.stock-.5)*10)/10)}:x))}><Minus size={14}/></button><button aria-label={`Add ${i.name}`} onClick={()=>app.setInventory(app.inventory.map(x=>x.id===i.id?{...x,stock:Math.round((x.stock+.5)*10)/10}:x))}><Plus size={14}/></button></div></td></tr>)}</tbody></table></div></section><section className="admin-card add-inventory-card"><div className="admin-card-heading"><div><h2>Add an ingredient</h2><p>Start tracking a new inventory item.</p></div></div><form className="inventory-add-form" onSubmit={add}><div><label className="field-label">Ingredient name</label><input className="input" value={newName} onChange={e=>setNewName(e.target.value)} placeholder="e.g. Fresh basil" required/></div><div><label className="field-label">Current stock</label><input className="input" type="number" min="0" step=".1" value={newStock} onChange={e=>setNewStock(e.target.value)} placeholder="0.0" required/></div><div><label className="field-label">Unit</label><select className="input" value={newUnit} onChange={e=>setNewUnit(e.target.value)}><option>kg</option><option>g</option><option>L</option><option>units</option></select></div><div><label className="field-label">Alert threshold</label><input className="input" type="number" min="0" step=".1" value={newThreshold} onChange={e=>setNewThreshold(e.target.value)}/></div><button className="btn btn-primary" type="submit"><Plus size={16}/> Add ingredient</button></form>{error&&<p className="field-error">{error}</p>}</section></>
}
function OwnerAnalytics({ app }) {
  const completed=app.orders.filter(o=>o.status==='SERVED')
  const revenue=completed.reduce((n,o)=>n+o.total,0)
  const count=app.orders.reduce((n,o)=>n+o.items.reduce((m,i)=>m+i.quantity,0),0)
  const popularity={}
  app.orders.forEach(o=>o.items.forEach(i=>popularity[i.name]=(popularity[i.name]||0)+i.quantity))
  const popular=Object.entries(popularity).sort((a,b)=>b[1]-a[1]).slice(0,5)
  const max=Math.max(1,...popular.map(p=>p[1]))
  return <><div className="admin-page-heading"><div><span className="eyebrow">THE BIGGER PICTURE</span><h1>Analytics</h1><p>A simple view of sales and what your guests are ordering.</p></div><button className="btn btn-light" onClick={()=>app.setToast('Demo report refreshed.') }><RefreshCw size={16}/> Refresh report</button></div><div className="analytics-note"><CircleHelp size={17}/><span>These are local demo metrics based on orders saved in this browser. They are not real restaurant sales.</span></div><div className="stats-grid"><StatCard icon={Wallet} label="Completed revenue" value={money(revenue)} note="Orders marked completed" trend="Demo only"/><StatCard icon={ClipboardList} label="Orders recorded" value={app.orders.length} note="All order statuses" trend="Local data"/><StatCard icon={ShoppingCart} label="Items ordered" value={count} note="Across recorded orders" trend="All sessions"/><StatCard icon={TrendingUp} label="Average completed bill" value={completed.length?money(revenue/completed.length):money(0)} note="Completed orders only" trend="Demo calculation"/></div><div className="admin-two-col"><section className="admin-card"><div className="admin-card-heading"><div><h2>Most ordered dishes</h2><p>Quantity across all saved orders.</p></div><TrendingUp size={19}/></div>{popular.length?popular.map(([name,qty])=><div className="bar-row" key={name}><div><span>{name}</span><b>{qty}</b></div><div className="bar-track"><span style={{width:`${qty/max*100}%`}}/></div></div>):<div className="empty-inline">Place a few demo orders to see dish popularity.</div>}</section><section className="admin-card"><div className="admin-card-heading"><div><h2>Food-waste tracking</h2><p>Starter view for waste records.</p></div><Leaf size={19}/></div><div className="waste-placeholder"><span><Leaf size={23}/></span><h3>Make waste visible.</h3><p>Record discarded ingredients and quantities in the inventory workflow. A real waste report needs dated waste entries and units; this starter does not invent waste totals.</p><Link to="/owner/inventory" className="text-link">Open inventory <ArrowRight size={15}/></Link></div></section></div></>
}
function KitchenGate({ app }) {
  if (app.staff?.role !== 'kitchen') return <NavigateTo to="/chef/login"/>
  return <KitchenBoard app={app}/>
}

function KitchenBoard({ app }) {
  const navigate = useNavigate()
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const fetchOrders = async () => {
    try {
      const response = await fetch(
        'http://localhost:8080/api/orders'
      )

      if (!response.ok) {
        throw new Error('Unable to load kitchen orders')
      }

      const data = await response.json()

      const formattedOrders = data.map(order => ({
        id: order.id,
        table: order.tableNumber,
        customer: order.customerName,
        phone: order.phoneNumber,
        total: order.totalAmount,
        status: order.status,
        createdAt: new Date(order.createdAt).getTime(),
        items: order.items.map(item => ({
          name: item.dish?.name || 'Unknown dish',
          quantity: item.quantity,
          price: item.unitPrice
        }))
      }))

      setOrders(formattedOrders)
      setError('')
    } catch (err) {
      setError('Cannot connect to backend. Check that Spring Boot is running.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchOrders()

    const timer = setInterval(fetchOrders, 10000)

    return () => clearInterval(timer)
  }, [])

  const nextStatus = {
    PLACED: 'ACCEPTED',
    ACCEPTED: 'PREPARING',
    PREPARING: 'READY',
    READY: 'SERVED'
  }

  const actionLabel = {
    PLACED: 'Accept order',
    ACCEPTED: 'Start preparing',
    PREPARING: 'Mark as ready',
    READY: 'Mark served'
  }

  const updateStatus = async (orderId, status) => {
    try {
      const response = await fetch(
        `http://localhost:8080/api/orders/${orderId}/status`,
        {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({ status })
        }
      )

      if (!response.ok) {
        throw new Error('Status update failed')
      }

      await fetchOrders()
      app.setToast(`Order ${orderId}: ${status}`)
    } catch (err) {
      app.setToast('Could not update order status.')
    }
  }

  return (
    <div className="kitchen-shell">
      <header className="kitchen-topbar">
        <Link className="brand" to="/">
          <span className="brand-mark"><ChefHat size={20}/></span>
          <span>
            smart<span className="brand-accent">dine</span>
            <small>KITCHEN DISPLAY</small>
          </span>
        </Link>

        <div className="kitchen-top-right">
          <span className="live-status">
            <span className="live-dot"/> Kitchen is live
          </span>
          <button
            className="btn btn-light"
            onClick={() => {
              app.setStaff(null)
              navigate('/chef/login')
            }}
          >
            <LogOut size={16}/> Sign out
          </button>
        </div>
      </header>

      <main className="kitchen-content">
        <div className="admin-page-heading">
          <div>
            <span className="eyebrow">SERVICE OVERVIEW</span>
            <h1>Kitchen order board</h1>
            <p>Manage incoming customer orders.</p>
          </div>

          <div className="kitchen-queue-count">
            <b>{orders.length}</b>
            <span>active orders</span>
          </div>
        </div>

        <button className="btn btn-light" onClick={fetchOrders}>
          <RefreshCw size={16}/> Refresh orders
        </button>

        {loading && <p>Loading kitchen orders...</p>}

        {error && <p className="field-error">{error}</p>}

        {!loading && !error && (
          <div className="kitchen-order-grid">
            {orders.map(order => (
              <article className="kitchen-order-card" key={order.id}>
                <div className="kitchen-order-head">
                  <span className="table-number">
                    #{order.table}
                  </span>
                  <span className="order-age">
                    <Clock3 size={14}/>
                    {Math.max(
                      1,
                      Math.floor(
                        (Date.now() - order.createdAt) / 60000
                      )
                    )} min
                  </span>
                </div>

                <div className="kitchen-order-id">
                  Order #{order.id} · {order.customer}
                </div>

                <StatusPill status={order.status}/>

                <div className="kitchen-items">
                  {order.items.map((item, index) => (
                    <div key={`${item.name}-${index}`}>
                      <b>{item.quantity}×</b>
                      <span>{item.name}</span>
                    </div>
                  ))}
                </div>

                <div className="kitchen-order-total">
                  <span>Order total</span>
                  <b>{money(order.total)}</b>
                </div>

                {nextStatus[order.status] && (
                  <button
                    className="btn btn-primary btn-full"
                    onClick={() =>
                      updateStatus(
                        order.id,
                        nextStatus[order.status]
                      )
                    }
                  >
                    {actionLabel[order.status]}
                    <ArrowRight size={16}/>
                  </button>
                )}
              </article>
            ))}

            {!orders.length && (
              <div className="empty-state">
                <Check size={30}/>
                <h3>All caught up!</h3>
                <p>New customer orders will appear here.</p>
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  )
}

function NotFound() { return <main className="not-found"><div className="empty-icon"><CircleHelp size={30}/></div><span className="eyebrow">404 · WRONG TURN</span><h1>This page took a <em>detour.</em></h1><p>That link doesn't lead to a page in SmartDine.</p><Link className="btn btn-primary" to="/">Back to home <ArrowRight size={17}/></Link></main> }
function OurStoryPage() {
  return (
    <main className="page-shell">
      <section className="page-heading">
        <span className="eyebrow">THE HEART OF SMARTDINE</span>
        <h1>Good food. <em>Good mood.</em></h1>
        <p>
          We believe every meal should be more than just food.
          It should be an experience worth remembering.
        </p>
      </section>

      <section className="recommend-banner">
        <div className="banner-art">
          <img
            src="https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=900&q=85"
            alt="Freshly prepared food"
          />
        </div>

        <div className="banner-copy">
          <span className="eyebrow">OUR STORY</span>
          <h2>Making every meal <em>special.</em></h2>
          <p>
            SmartDine brings food and technology together to make
            restaurant dining simpler, smarter and more enjoyable.
            From exploring dishes to placing an order, we want every
            step to feel effortless.
          </p>
        </div>
      </section>

      <section className="page-heading">
        <span className="eyebrow">WHAT WE BELIEVE IN</span>
        <h2>Our philosophy</h2>
        <p>
          Fresh food, thoughtful recommendations, easy ordering
          and a better dining experience for everyone.
        </p>
      </section>
    </main>
  )
}
export default App
