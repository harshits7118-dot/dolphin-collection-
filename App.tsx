import { FormEvent, ReactNode, useEffect, useMemo, useState } from "react";

type View = "home" | "collection" | "customize" | "wishlist" | "profile" | "about" | "contact" | "admin";
type Product = {
  id: number;
  name: string;
  description: string;
  image: string;
  category: string[];
  price: string;
  featured?: boolean;
  bestseller?: boolean;
  available?: boolean;
};
type Order = { id: string; customer: string; bouquet: string; status: string; date: string };

const initialProducts: Product[] = [
  { id: 1, name: "Pink & White Floral Bouquet", description: "A joyful blend of soft pink blooms, white daisies and fresh greenery in statement pink wrap.", image: "/bouquets/pink-white.jpeg", category: ["Mixed Flower Bouquets", "Birthday Bouquets"], price: "Price on Request", featured: true, bestseller: true, available: true },
  { id: 2, name: "Classic Black Wrapped Bouquet", description: "A refined arrangement of red and white flowers finished in dramatic black wrapping.", image: "/bouquets/black-wrapped.jpeg", category: ["Mixed Flower Bouquets", "Premium Bouquets"], price: "Price on Request", featured: true, available: true },
  { id: 3, name: "Lavender & White Rose Bouquet", description: "Dreamy lavender and cream roses, framed with delicate foliage and elegant white wrap.", image: "/bouquets/lavender-white.jpeg", category: ["Rose Bouquets", "Anniversary Bouquets"], price: "Price on Request", featured: true, bestseller: true, available: true },
  { id: 4, name: "Sunshine Sunflower Bouquet", description: "Radiant sunflowers in black and gold wrapping, made to brighten milestone moments.", image: "/bouquets/sunflower.jpeg", category: ["Sunflower Bouquets", "Birthday Bouquets"], price: "Price on Request", bestseller: true, available: true },
  { id: 5, name: "Classic Red Rose Bouquet", description: "A generous cascade of red roses in premium red and white wrapping with a golden bow.", image: "/bouquets/red-rose.jpeg", category: ["Rose Bouquets", "Anniversary Bouquets", "Premium Bouquets"], price: "Price on Request", bestseller: true, available: true },
  { id: 6, name: "Burgundy Rose Bouquet", description: "Deep burgundy roses in architectural white and black wrap, finished with a jewel-pink bow.", image: "/bouquets/burgundy.jpeg", category: ["Rose Bouquets", "Premium Bouquets"], price: "Price on Request", featured: true, available: true },
  { id: 7, name: "Golden Hour Rose Bouquet", description: "A vibrant gathering of golden yellow roses in sculptural black wrapping.", image: "/bouquets/yellow-rose.jpeg", category: ["Rose Bouquets", "Birthday Bouquets"], price: "Price on Request", available: true },
  { id: 8, name: "Blue Character Gift Bouquet", description: "A playful keepsake bouquet with pink roses, blue wrap and a soft character centrepiece.", image: "/bouquets/stitch-gift.jpeg", category: ["Birthday Bouquets", "Custom Bouquets"], price: "Price on Request", available: true },
];

const filters = ["All Bouquets", "Rose Bouquets", "Sunflower Bouquets", "Mixed Flower Bouquets", "Premium Bouquets", "Birthday Bouquets", "Anniversary Bouquets", "Custom Bouquets"];

function Icon({ name, size = 20 }: { name: string; size?: number }) {
  const paths: Record<string, ReactNode> = {
    home: <><path d="m3 11 9-8 9 8"/><path d="M5 10v10h14V10M9 20v-6h6v6"/></>,
    grid: <><rect x="4" y="4" width="6" height="6" rx="1"/><rect x="14" y="4" width="6" height="6" rx="1"/><rect x="4" y="14" width="6" height="6" rx="1"/><rect x="14" y="14" width="6" height="6" rx="1"/></>,
    heart: <path d="M20.8 5.8a5.5 5.5 0 0 0-7.8 0L12 6.9l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 22l8.8-8.4a5.5 5.5 0 0 0 0-7.8Z"/>,
    user: <><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></>,
    search: <><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></>,
    flower: <><circle cx="12" cy="12" r="2.5"/><circle cx="12" cy="6" r="3"/><circle cx="18" cy="12" r="3"/><circle cx="12" cy="18" r="3"/><circle cx="6" cy="12" r="3"/></>,
    arrow: <><path d="M5 12h14M14 7l5 5-5 5"/></>,
    close: <path d="m6 6 12 12M18 6 6 18"/>,
    upload: <><path d="M12 16V4m0 0L7 9m5-5 5 5"/><path d="M5 14v6h14v-6"/></>,
    check: <path d="m5 12 4 4L19 6"/>,
    bag: <><path d="M6 8h12l1 13H5L6 8Z"/><path d="M9 9V6a3 3 0 0 1 6 0v3"/></>,
    menu: <path d="M4 7h16M4 12h16M4 17h16"/>,
    phone: <path d="M6.6 3h3l1.5 4-2 1.6a15 15 0 0 0 6.3 6.3l1.6-2 4 1.5v3c0 2-1.6 3.6-3.6 3.6A14.4 14.4 0 0 1 3 6.6C3 4.6 4.6 3 6.6 3Z"/>,
    chat: <><path d="M21 12a8.5 8.5 0 0 1-9 8 10 10 0 0 1-4-.8L3 21l1.6-4A8 8 0 1 1 21 12Z"/><path d="M8 12h.01M12 12h.01M16 12h.01"/></>,
    bell: <><path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9"/><path d="M10 21h4"/></>,
  };
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>;
}

function Logo({ compact = false }: { compact?: boolean }) {
  return <button className="logo" onClick={() => window.dispatchEvent(new CustomEvent("navigate-home"))} aria-label="Dolphin Collection home">
    <span className="logo-mark"><i/><i/><i/><i/><b/></span>
    {!compact && <span><strong>Dolphin</strong><small>COLLECTION</small></span>}
  </button>;
}

function ProductCard({ product, wished, onWish, onView, onOrder }: { product: Product; wished: boolean; onWish: () => void; onView: () => void; onOrder: () => void }) {
  return <article className="product-card">
    <div className="product-image">
      <img src={product.image} alt={product.name}/>
      <button className={`heart ${wished ? "active" : ""}`} onClick={onWish} aria-label={wished ? "Remove from wishlist" : "Add to wishlist"}><Icon name="heart" size={18}/></button>
      {product.bestseller && <span className="badge">Bestseller</span>}
      {product.available === false && <span className="stock">Out of stock</span>}
    </div>
    <div className="product-copy">
      <p className="eyebrow">{product.category[0]}</p>
      <h3>{product.name}</h3>
      <p>{product.description}</p>
      <div className="product-bottom"><strong>{product.price}</strong><button className="circle-btn" onClick={onView} aria-label={`View ${product.name}`}><Icon name="arrow" size={18}/></button></div>
      <div className="card-actions"><button className="text-btn" onClick={onView}>View details</button><button className="text-btn rose" onClick={onOrder}>Enquire now</button></div>
    </div>
  </article>;
}

export default function App() {
  const [view, setView] = useState<View>("home");
  const [products, setProducts] = useState<Product[]>(() => {
    try { return JSON.parse(localStorage.getItem("dc-products") || "null") || initialProducts; } catch { return initialProducts; }
  });
  const [wishlist, setWishlist] = useState<number[]>(() => JSON.parse(localStorage.getItem("dc-wishlist") || "[]"));
  const [orders, setOrders] = useState<Order[]>(() => JSON.parse(localStorage.getItem("dc-orders") || "[]"));
  const [selected, setSelected] = useState<Product | null>(null);
  const [ordering, setOrdering] = useState<Product | null>(null);
  const [success, setSuccess] = useState(false);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All Bouquets");
  const [toast, setToast] = useState("");
  const [mobileMenu, setMobileMenu] = useState(false);

  useEffect(() => { localStorage.setItem("dc-products", JSON.stringify(products)); }, [products]);
  useEffect(() => { localStorage.setItem("dc-wishlist", JSON.stringify(wishlist)); }, [wishlist]);
  useEffect(() => { localStorage.setItem("dc-orders", JSON.stringify(orders)); }, [orders]);
  useEffect(() => {
    const home = () => navigate("home");
    window.addEventListener("navigate-home", home);
    return () => window.removeEventListener("navigate-home", home);
  });
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    setMobileMenu(false);
  }, [view]);

  const navigate = (next: View) => { setView(next); setSelected(null); setOrdering(null); };
  const notify = (message: string) => { setToast(message); window.setTimeout(() => setToast(""), 2600); };
  const toggleWish = (id: number) => setWishlist((w) => w.includes(id) ? w.filter((x) => x !== id) : [...w, id]);
  const filtered = useMemo(() => products.filter((p) => {
    const matchesFilter = filter === "All Bouquets" || p.category.includes(filter);
    const haystack = `${p.name} ${p.description} ${p.category.join(" ")}`.toLowerCase();
    return matchesFilter && haystack.includes(search.toLowerCase());
  }), [products, search, filter]);
  const goCollection = (category = "All Bouquets") => { setFilter(category); navigate("collection"); };
  const openOrder = (product: Product) => { setSelected(null); setOrdering(product); };

  const submitOrder = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    setOrders((o) => [{ id: `DC-${String(Date.now()).slice(-6)}`, customer: String(data.get("name")), bouquet: ordering?.name || "Custom Bouquet", status: "Request Received", date: new Date().toLocaleDateString() }, ...o]);
    setOrdering(null);
    setSuccess(true);
  };

  return <div className="app-shell">
    <header className="topbar">
      <Logo/>
      <nav className={mobileMenu ? "open" : ""}>
        {(["home", "collection", "customize", "about", "contact"] as View[]).map((item) => <button key={item} className={view === item ? "active" : ""} onClick={() => navigate(item)}>{item === "collection" ? "Collection" : item === "customize" ? "Design your bouquet" : item[0].toUpperCase() + item.slice(1)}</button>)}
      </nav>
      <div className="header-actions">
        <button onClick={() => navigate("wishlist")} aria-label="Wishlist"><Icon name="heart"/>{wishlist.length > 0 && <b>{wishlist.length}</b>}</button>
        <button onClick={() => navigate("profile")} aria-label="Profile"><Icon name="user"/></button>
        <button className="menu-btn" onClick={() => setMobileMenu(!mobileMenu)} aria-label="Menu"><Icon name={mobileMenu ? "close" : "menu"}/></button>
      </div>
    </header>

    <main>
      {view === "home" && <Home products={products} wished={wishlist} onWish={toggleWish} onView={setSelected} onOrder={openOrder} goCollection={goCollection} navigate={navigate}/>}
      {view === "collection" && <Collection products={filtered} search={search} setSearch={setSearch} filter={filter} setFilter={setFilter} wished={wishlist} onWish={toggleWish} onView={setSelected} onOrder={openOrder}/>}
      {view === "customize" && <Customizer onSubmit={() => { setOrders((o) => [{ id: `DC-${String(Date.now()).slice(-6)}`, customer: "Custom request", bouquet: "Design Your Own Bouquet", status: "Request Received", date: new Date().toLocaleDateString() }, ...o]); setSuccess(true); }}/>}
      {view === "wishlist" && <Wishlist products={products.filter((p) => wishlist.includes(p.id))} onWish={toggleWish} onView={setSelected} onOrder={openOrder} shop={() => goCollection()}/>}
      {view === "profile" && <Profile orders={orders} navigate={navigate}/>}
      {view === "admin" && <Admin products={products} setProducts={setProducts} orders={orders} setOrders={setOrders} notify={notify}/>}
      {view === "about" && <About navigate={navigate}/>}
      {view === "contact" && <Contact notify={notify}/>}
    </main>

    {!["admin"].includes(view) && <footer>
      <div className="footer-brand"><Logo/><p>Every Bouquet Tells a Beautiful Story.</p></div>
      <div><h4>Explore</h4><button onClick={() => goCollection()}>All bouquets</button><button onClick={() => navigate("customize")}>Design your own</button><button onClick={() => navigate("about")}>Our story</button></div>
      <div><h4>Customer care</h4><button onClick={() => navigate("profile")}>Track an order</button><button onClick={() => navigate("contact")}>Contact us</button><button onClick={() => navigate("profile")}>My account</button></div>
      <div><h4>Stay inspired</h4><p>New designs, thoughtful gifting ideas and seasonal collections.</p><div className="newsletter"><input aria-label="Email address" placeholder="Email address"/><button aria-label="Subscribe"><Icon name="arrow"/></button></div></div>
      <small>© {new Date().getFullYear()} Dolphin Collection. Crafted with care.</small>
    </footer>}

    <nav className="bottom-nav">
      {[["home", "home", "Home"], ["collection", "grid", "Collections"], ["customize", "flower", "Customize"], ["wishlist", "heart", "Wishlist"], ["profile", "user", "Profile"]].map(([target, icon, label]) => <button key={target} className={view === target ? "active" : ""} onClick={() => navigate(target as View)}><Icon name={icon} size={19}/><span>{label}</span></button>)}
    </nav>
    {selected && <ProductDetail product={selected} wished={wishlist.includes(selected.id)} close={() => setSelected(null)} onWish={() => toggleWish(selected.id)} onOrder={() => openOrder(selected)} related={products.filter((p) => p.id !== selected.id).slice(0, 3)} onRelated={setSelected}/>}
    {ordering && <OrderModal product={ordering} close={() => setOrdering(null)} submit={submitOrder} notify={notify}/>}
    {success && <Success close={() => { setSuccess(false); navigate("profile"); }}/>}
    {toast && <div className="toast"><Icon name="check" size={18}/>{toast}</div>}
  </div>;
}

function Home({ products, wished, onWish, onView, onOrder, goCollection, navigate }: { products: Product[]; wished: number[]; onWish: (id: number) => void; onView: (p: Product) => void; onOrder: (p: Product) => void; goCollection: (s?: string) => void; navigate: (v: View) => void }) {
  const cardProps = (p: Product) => ({ product: p, wished: wished.includes(p.id), onWish: () => onWish(p.id), onView: () => onView(p), onOrder: () => onOrder(p) });
  return <>
    <section className="hero">
      <div className="hero-copy">
        <p className="eyebrow">Handcrafted with heart</p>
        <h1>Make every<br/><em>moment bloom.</em></h1>
        <p>Beautifully handcrafted bouquets for your special moments, thoughtfully wrapped and made to tell your story.</p>
        <div className="hero-actions"><button className="primary" onClick={() => goCollection()}>Shop bouquets <Icon name="arrow" size={18}/></button><button className="secondary" onClick={() => navigate("customize")}>Design your own</button></div>
        <div className="hero-notes"><span>Handcrafted</span><i/><span>Personalized</span><i/><span>Made with care</span></div>
      </div>
      <div className="hero-images">
        <img className="hero-main" src="/bouquets/burgundy.jpeg" alt="Burgundy rose bouquet"/>
        <img className="hero-small" src="/bouquets/lavender-white.jpeg" alt="Lavender and white rose bouquet"/>
        <div className="floating-note"><Icon name="flower" size={21}/><span><small>OUR PROMISE</small>Beautifully made, just for you</span></div>
      </div>
    </section>
    <section className="section occasion-section">
      <div className="section-head"><div><p className="eyebrow">Made for every feeling</p><h2>Find flowers for the moment</h2></div><button className="link" onClick={() => goCollection()}>Explore all <Icon name="arrow" size={17}/></button></div>
      <div className="occasion-grid">
        {[["Birthday", "A little more joy", "/bouquets/stitch-gift.jpeg", "Birthday Bouquets"], ["Anniversary", "Celebrate your story", "/bouquets/red-rose.jpeg", "Anniversary Bouquets"], ["Just Because", "No occasion needed", "/bouquets/pink-white.jpeg", "Mixed Flower Bouquets"], ["Golden Moments", "Brighten their day", "/bouquets/sunflower.jpeg", "Sunflower Bouquets"]].map(([title, text, image, category]) => <button className="occasion" key={title} onClick={() => goCollection(category)}><img src={image} alt=""/><span><small>{text}</small><strong>{title}</strong><i><Icon name="arrow" size={17}/></i></span></button>)}
      </div>
    </section>
    <section className="section blush">
      <div className="section-head"><div><p className="eyebrow">Curated with love</p><h2>Featured bouquets</h2><p>Signature designs, chosen for unforgettable gifting.</p></div><button className="link" onClick={() => goCollection()}>View collection <Icon name="arrow" size={17}/></button></div>
      <div className="product-grid">{products.filter((p) => p.featured).slice(0, 4).map((p) => <ProductCard key={p.id} {...cardProps(p)}/>)}</div>
    </section>
    <section className="story-banner">
      <img src="/bouquets/pink-white.jpeg" alt="Pink and white floral bouquet"/>
      <div><p className="eyebrow">Your vision, beautifully made</p><h2>Design a bouquet<br/>that feels like <em>you.</em></h2><p>Choose the flowers, palette, wrapping and finishing touches. We will handcraft your one-of-a-kind arrangement with care.</p><button className="cream-btn" onClick={() => navigate("customize")}>Start customizing <Icon name="arrow" size={18}/></button></div>
    </section>
    <section className="section">
      <div className="section-head"><div><p className="eyebrow">Loved by you</p><h2>Bestselling designs</h2></div></div>
      <div className="product-grid">{products.filter((p) => p.bestseller).slice(0, 4).map((p) => <ProductCard key={p.id} {...cardProps(p)}/>)}</div>
    </section>
    <section className="testimonial"><div className="quote-mark">“</div><p>The bouquet felt so personal and looked even more beautiful in person. Every detail, from the flowers to the ribbon, was perfect.</p><div className="stars">★★★★★</div><strong>A happy Dolphin Collection customer</strong><span>Anniversary bouquet</span></section>
    <section className="contact-strip"><div><Icon name="chat" size={28}/><span><strong>Need help choosing?</strong><small>We would love to create something special with you.</small></span></div><div><button onClick={() => navigate("contact")} className="primary">Contact the shop</button><button onClick={() => navigate("contact")} className="secondary"><Icon name="phone" size={17}/> Call us</button></div></section>
  </>;
}

function Collection({ products, search, setSearch, filter, setFilter, wished, onWish, onView, onOrder }: { products: Product[]; search: string; setSearch: (s: string) => void; filter: string; setFilter: (s: string) => void; wished: number[]; onWish: (id: number) => void; onView: (p: Product) => void; onOrder: (p: Product) => void }) {
  return <section className="page collection-page">
    <div className="page-title"><p className="eyebrow">The collection</p><h1>Flowers for every story</h1><p>Browse our handcrafted arrangements or find the perfect design by flower, style or occasion.</p></div>
    <div className="shop-tools"><label className="search"><Icon name="search" size={19}/><input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search flowers, occasions, styles..." /></label><span>{products.length} designs</span></div>
    <div className="filters">{filters.map((item) => <button className={filter === item ? "active" : ""} onClick={() => setFilter(item)} key={item}>{item}</button>)}</div>
    {products.length ? <div className="product-grid wide">{products.map((p) => <ProductCard key={p.id} product={p} wished={wished.includes(p.id)} onWish={() => onWish(p.id)} onView={() => onView(p)} onOrder={() => onOrder(p)}/>)}</div> : <Empty title="No bouquets found" text="Try another search or category to discover more designs." action={() => { setSearch(""); setFilter("All Bouquets"); }} label="Clear filters"/>}
  </section>;
}

function Wishlist({ products, onWish, onView, onOrder, shop }: { products: Product[]; onWish: (id: number) => void; onView: (p: Product) => void; onOrder: (p: Product) => void; shop: () => void }) {
  return <section className="page"><div className="page-title left"><p className="eyebrow">Saved with love</p><h1>Your wishlist</h1><p>Keep your favourite designs close while you decide.</p></div>{products.length ? <div className="product-grid wide">{products.map((p) => <ProductCard key={p.id} product={p} wished onWish={() => onWish(p.id)} onView={() => onView(p)} onOrder={() => onOrder(p)}/>)}</div> : <Empty title="Your wishlist is waiting" text="Save the bouquets that speak to you and find them here anytime." action={shop} label="Explore the collection"/>}</section>;
}

function Empty({ title, text, action, label }: { title: string; text: string; action: () => void; label: string }) {
  return <div className="empty"><span><Icon name="heart" size={30}/></span><h2>{title}</h2><p>{text}</p><button className="primary" onClick={action}>{label}</button></div>;
}

function ProductDetail({ product, wished, close, onWish, onOrder, related, onRelated }: { product: Product; wished: boolean; close: () => void; onWish: () => void; onOrder: () => void; related: Product[]; onRelated: (p: Product) => void }) {
  return <div className="overlay" role="dialog" aria-modal="true"><div className="detail-modal"><button className="modal-close" onClick={close} aria-label="Close"><Icon name="close"/></button><div className="detail-top"><div className="detail-image"><img src={product.image} alt={product.name}/></div><div className="detail-copy"><p className="eyebrow">{product.category.join(" · ")}</p><h1>{product.name}</h1><div className="rating">★★★★★ <span>4.9 · Customer favourite</span></div><p className="lead">{product.description} Each arrangement is made by hand, so every bouquet has its own beautiful character.</p><strong className="detail-price">{product.price}</strong><div className="detail-options"><div><span>Available colors</span><p>Original palette · Custom palette available</p></div><div><span>Wrapping style</span><p>Signature premium wrap · Custom options</p></div><div><span>Personalize</span><p>Flowers, paper, ribbon, colors and gift message</p></div></div><div className="detail-actions"><button className="primary" onClick={onOrder}>Order this bouquet <Icon name="arrow" size={18}/></button><button className={`wish-wide ${wished ? "active" : ""}`} onClick={onWish}><Icon name="heart" size={18}/>{wished ? "Saved" : "Save"}</button></div><button className="whatsapp" onClick={onOrder}><Icon name="chat" size={18}/> Enquire about this design</button><small className="config-note">Contact details and fulfilment are confirmed by the shop after your request.</small></div></div><div className="related"><h2>You may also love</h2><div>{related.map((p) => <button key={p.id} onClick={() => onRelated(p)}><img src={p.image} alt=""/><span>{p.name}</span></button>)}</div></div></div></div>;
}

function OrderModal({ product, close, submit, notify }: { product: Product; close: () => void; submit: (e: FormEvent<HTMLFormElement>) => void; notify: (s: string) => void }) {
  return <div className="overlay" role="dialog" aria-modal="true"><div className="form-modal"><button className="modal-close" onClick={close} aria-label="Close"><Icon name="close"/></button><div className="form-heading"><span><Icon name="bag" size={24}/></span><div><p className="eyebrow">Order request</p><h2>Let’s make it yours</h2></div></div><div className="selected-mini"><img src={product.image} alt=""/><span><small>SELECTED BOUQUET</small><strong>{product.name}</strong></span></div><form onSubmit={submit}><div className="two"><label>Customer name<input required name="name" placeholder="Your full name"/></label><label>Mobile number<input required name="phone" type="tel" placeholder="Your mobile number"/></label></div><div className="two"><label>Quantity<input required name="quantity" type="number" min="1" defaultValue="1"/></label><label>Required delivery date<input required name="date" type="date"/></label></div><label>Delivery address<textarea required name="address" placeholder="Full delivery address"/></label><label>Customization requirements<textarea name="custom" placeholder="Flower colors, wrapping, ribbon, gift message..."/></label><label>Special instructions<textarea name="notes" placeholder="Anything else we should know?"/></label><button className="primary full" type="submit">Submit order request <Icon name="arrow" size={18}/></button></form><div className="quick-contact"><button onClick={() => notify("WhatsApp contact is awaiting shop configuration")}><Icon name="chat" size={17}/> WhatsApp enquiry</button><button onClick={() => notify("Shop phone is awaiting configuration")}><Icon name="phone" size={17}/> Call the shop</button></div></div></div>;
}

function Success({ close }: { close: () => void }) {
  return <div className="overlay"><div className="success-modal"><span><Icon name="check" size={34}/></span><p className="eyebrow">Request received</p><h2>Your beautiful moment<br/>is taking shape.</h2><p>Thank you for choosing Dolphin Collection. The shop will review your request and contact you to confirm the details.</p><button className="primary" onClick={close}>View my order</button></div></div>;
}

function Customizer({ onSubmit }: { onSubmit: () => void }) {
  const [step, setStep] = useState(1);
  const [flower, setFlower] = useState("Roses");
  const [color, setColor] = useState("Blush pink");
  const [wrap, setWrap] = useState("Soft white");
  const [ribbon, setRibbon] = useState("Rose pink");
  const [preview, setPreview] = useState("");
  const choices = (items: string[], current: string, set: (s: string) => void) => <div className="choice-grid">{items.map((item) => <button type="button" className={current === item ? "active" : ""} onClick={() => set(item)} key={item}><i/>{item}<Icon name="check" size={15}/></button>)}</div>;
  const submit = (e: FormEvent) => { e.preventDefault(); onSubmit(); };
  return <section className="page custom-page"><div className="page-title"><p className="eyebrow">Made by you, crafted by us</p><h1>Design your own bouquet</h1><p>Bring your vision to life in a few thoughtful steps.</p></div><div className="custom-layout"><aside><p>YOUR BOUQUET</p><div className="preview-wrap">{preview ? <img src={preview} alt="Reference preview"/> : <img src="/bouquets/lavender-white.jpeg" alt="Bouquet preview"/>}<span>Inspiration preview</span></div><dl><div><dt>Flowers</dt><dd>{flower}</dd></div><div><dt>Palette</dt><dd>{color}</dd></div><div><dt>Wrapping</dt><dd>{wrap}</dd></div><div><dt>Ribbon</dt><dd>{ribbon}</dd></div></dl></aside><form onSubmit={submit} className="custom-form"><div className="steps">{[1,2,3,4].map((s) => <button type="button" className={step === s ? "active" : step > s ? "done" : ""} onClick={() => setStep(s)} key={s}>{step > s ? <Icon name="check" size={14}/> : s}<span>{["Flowers", "Palette", "Finishing", "Your details"][s-1]}</span></button>)}</div>{step === 1 && <fieldset><legend>Choose your flowers</legend><p>Select the main flower style for your arrangement.</p>{choices(["Roses", "Sunflowers", "Mixed seasonal", "Florist’s choice"], flower, setFlower)}</fieldset>}{step === 2 && <fieldset><legend>Pick your palette</legend><p>Choose the feeling you would like your bouquet to express.</p>{choices(["Blush pink", "Classic red", "Lavender & cream", "Sunshine yellow", "Custom palette"], color, setColor)}</fieldset>}{step === 3 && <fieldset><legend>Add the finishing touches</legend><p>Wrapping</p>{choices(["Soft white", "Blush pink", "Midnight black", "Kraft beige"], wrap, setWrap)}<p>Ribbon</p>{choices(["Rose pink", "Champagne", "Ivory", "Black"], ribbon, setRibbon)}</fieldset>}{step === 4 && <fieldset><legend>Tell us a little more</legend><div className="two"><label>Your name<input required placeholder="Full name"/></label><label>Mobile number<input required type="tel" placeholder="Mobile number"/></label></div><label>Personal message<textarea placeholder="Add a message for the recipient"/></label><label>Your budget<input required type="number" min="1" placeholder="Enter your preferred budget"/></label><label className="upload-box"><Icon name="upload" size={24}/><span><strong>Upload a reference photo</strong><small>JPG or PNG · preview appears beside your choices</small></span><input type="file" accept="image/*" onChange={(e) => { const f = e.target.files?.[0]; if (f) { const r = new FileReader(); r.onload = () => setPreview(String(r.result)); r.readAsDataURL(f); } }}/></label></fieldset>}<div className="step-actions">{step > 1 && <button type="button" className="secondary" onClick={() => setStep(step - 1)}>Back</button>}{step < 4 ? <button type="button" className="primary" onClick={() => setStep(step + 1)}>Continue <Icon name="arrow" size={17}/></button> : <button className="primary" type="submit">Submit custom request <Icon name="arrow" size={17}/></button>}</div></form></div></section>;
}

function Profile({ orders, navigate }: { orders: Order[]; navigate: (v: View) => void }) {
  const [logged, setLogged] = useState(() => localStorage.getItem("dc-user") === "true");
  if (!logged) return <section className="auth-page"><div className="auth-visual"><img src="/bouquets/pink-white.jpeg" alt="Floral bouquet"/><div><Logo/><h2>Keep every beautiful<br/>moment close.</h2><p>Save favourites, follow requests and enjoy a more personal experience.</p></div></div><form onSubmit={(e) => { e.preventDefault(); localStorage.setItem("dc-user", "true"); setLogged(true); }}><p className="eyebrow">Welcome back</p><h1>Sign in to your account</h1><p>Demo account access is stored only in this browser.</p><label>Email address<input required type="email" placeholder="you@example.com"/></label><label>Password<input required type="password" minLength={4} placeholder="Enter your password"/></label><button className="primary full">Sign in</button><div className="divider"><span>or</span></div><button type="button" className="secondary full">Create an account</button><button type="button" className="admin-link" onClick={() => navigate("admin")}>Shop owner? Open admin dashboard</button></form></section>;
  return <section className="page profile-page"><div className="profile-head"><div><p className="eyebrow">My account</p><h1>Welcome back</h1><p>Manage your requests, favourites and profile details.</p></div><button className="secondary" onClick={() => { localStorage.removeItem("dc-user"); setLogged(false); }}>Sign out</button></div><div className="account-grid"><aside>{["Profile details", "My orders", "Wishlist", "Saved addresses", "Notifications", "Contact support"].map((x, i) => <button className={i === 1 ? "active" : ""} key={x}>{x}<Icon name="arrow" size={15}/></button>)}<button onClick={() => navigate("admin")}>Admin dashboard<Icon name="arrow" size={15}/></button></aside><div className="orders-panel"><div className="panel-title"><div><h2>My orders</h2><p>Track your bouquet requests.</p></div><Icon name="bag" size={24}/></div>{orders.length ? orders.map((order) => <article className="order-row" key={order.id}><div><small>{order.id} · {order.date}</small><strong>{order.bouquet}</strong><span>{order.customer}</span></div><b>{order.status}</b></article>) : <Empty title="No requests yet" text="Your bouquet requests will appear here." action={() => navigate("collection")} label="Find a bouquet"/>}</div></div></section>;
}

function Admin({ products, setProducts, orders, setOrders, notify }: { products: Product[]; setProducts: (p: Product[]) => void; orders: Order[]; setOrders: (o: Order[]) => void; notify: (s: string) => void }) {
  const [adding, setAdding] = useState(false);
  const [preview, setPreview] = useState<string[]>([]);
  const saveProduct = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const next: Product = { id: Date.now(), name: String(d.get("name")), description: String(d.get("description")), image: preview[0], category: [String(d.get("category"))], price: String(d.get("price")) || "Price on Request", featured: d.get("featured") === "on", bestseller: d.get("bestseller") === "on", available: true };
    setProducts([next, ...products]); setAdding(false); setPreview([]); notify("Bouquet saved and published to the collection");
  };
  return <section className="admin"><aside className="admin-side"><Logo/><p>SHOP MANAGEMENT</p>{[["grid","Overview"],["flower","Bouquets"],["bag","Orders & enquiries"],["heart","Reviews"],["user","Customers"],["bell","Notifications"]].map(([icon, text], i) => <button className={i === 0 ? "active" : ""} key={text}><Icon name={icon} size={18}/>{text}</button>)}<div/><button><Icon name="user" size={18}/>Shop settings</button></aside><div className="admin-main"><header><div><p className="eyebrow">Dolphin Collection</p><h1>Good morning</h1><p>Here’s what is happening with your shop today.</p></div><button className="primary" onClick={() => setAdding(true)}>＋ Add new bouquet</button></header><div className="demo-banner"><Icon name="bell" size={18}/><span><strong>Local prototype storage</strong> Products, uploads and orders are saved in this browser. Connect production storage before launch.</span></div><div className="stats">{[["Bouquet designs", products.length],["Open requests", orders.filter((o) => o.status !== "Completed").length],["Featured", products.filter((p) => p.featured).length],["Out of stock", products.filter((p) => p.available === false).length]].map(([label, value]) => <article key={label}><span>{label}</span><strong>{value}</strong><small>Live catalogue data</small></article>)}</div><div className="admin-panels"><section><div className="panel-title"><div><h2>Recent order requests</h2><p>Review and update customer requests.</p></div></div>{orders.length ? orders.slice(0,5).map((o) => <div className="admin-order" key={o.id}><span><small>{o.id}</small><strong>{o.bouquet}</strong><i>{o.customer}</i></span><select value={o.status} onChange={(e) => setOrders(orders.map((x) => x.id === o.id ? {...x, status: e.target.value} : x))}>{["Request Received","Confirmed","Preparing","Ready for Delivery","Completed"].map((s) => <option key={s}>{s}</option>)}</select></div>) : <p className="muted-pad">New order requests will appear here.</p>}</section><section><div className="panel-title"><div><h2>Catalogue</h2><p>Availability and featured products.</p></div></div>{products.slice(0,4).map((p) => <div className="catalogue-row" key={p.id}><img src={p.image} alt=""/><span><strong>{p.name}</strong><small>{p.available === false ? "Out of stock" : "Available"}</small></span><button onClick={() => setProducts(products.map((x) => x.id === p.id ? {...x, available: !x.available} : x))}>{p.available === false ? "Restore" : "Manage"}</button></div>)}</section></div></div>{adding && <div className="overlay"><div className="form-modal admin-add"><button className="modal-close" onClick={() => { setAdding(false); setPreview([]); }}><Icon name="close"/></button><p className="eyebrow">Catalogue manager</p><h2>Add a new bouquet</h2><p>New designs appear in the customer collection immediately after saving.</p><form onSubmit={saveProduct}><label className="upload-box large"><Icon name="upload" size={27}/><span><strong>Upload bouquet photographs</strong><small>Select one or more JPG or PNG images</small></span><input required type="file" multiple accept="image/*" onChange={(e) => { const files = Array.from(e.target.files || []); Promise.all(files.map((f) => new Promise<string>((resolve) => { const r = new FileReader(); r.onload = () => resolve(String(r.result)); r.readAsDataURL(f); }))).then(setPreview); }}/></label>{preview.length > 0 && <div className="upload-previews">{preview.map((src, i) => <img src={src} alt={`Preview ${i+1}`} key={i}/>)}</div>}<label>Bouquet name<input required name="name" placeholder="Enter product name"/></label><label>Description<textarea required name="description" placeholder="Describe the flowers, wrap and feeling"/></label><div className="two"><label>Price<input name="price" placeholder="Price on Request"/></label><label>Category<select name="category">{filters.slice(1).map((f) => <option key={f}>{f}</option>)}</select></label></div><div className="checkboxes"><label><input type="checkbox" name="featured"/> Featured</label><label><input type="checkbox" name="bestseller"/> Bestseller</label></div><div className="form-buttons"><button type="button" className="secondary" onClick={() => { setAdding(false); setPreview([]); }}>Cancel</button><button className="primary" disabled={!preview.length}>Save & publish</button></div></form></div></div>}</section>;
}

function About({ navigate }: { navigate: (v: View) => void }) {
  return <section className="about-page"><div className="about-hero"><img src="/bouquets/lavender-white.jpeg" alt="Lavender rose bouquet"/><div><p className="eyebrow">Our story</p><h1>Flowers are how we<br/>tell beautiful stories.</h1><p>At Dolphin Collection, we believe every flower has a story. We create beautiful and thoughtfully designed bouquets to make your celebrations, relationships and special moments more memorable.</p></div></div><div className="values section"><div><p className="eyebrow">Why choose us</p><h2>Thoughtful from first bloom<br/>to final ribbon.</h2></div><div className="value-grid">{[["01","Our Creativity","Every bouquet is composed with an eye for color, balance and the feeling behind your occasion."],["02","Our Collection","From joyful sunflowers to timeless roses, each design is selected to make an impression."],["03","Made Personal","Colors, flowers, wrapping and messages can be tailored to make your gift truly yours."],["04","Handcrafted Care","Every finishing detail is arranged by hand and presented with pride."]].map(([n,t,p]) => <article key={n}><span>{n}</span><h3>{t}</h3><p>{p}</p></article>)}</div></div><div className="about-cta"><p className="eyebrow">Create a beautiful memory</p><h2>What story will your bouquet tell?</h2><button className="cream-btn" onClick={() => navigate("collection")}>Explore the collection <Icon name="arrow" size={18}/></button></div></section>;
}

function Contact({ notify }: { notify: (s: string) => void }) {
  return <section className="page contact-page"><div className="contact-intro"><p className="eyebrow">We are here to help</p><h1>Let’s create something beautiful.</h1><p>Share your occasion, ideas or questions. We will help you find or design the right bouquet.</p><div className="contact-cards"><article><Icon name="chat"/><strong>WhatsApp</strong><span>Awaiting shop configuration</span><button onClick={() => notify("WhatsApp contact is awaiting shop configuration")}>Start a conversation</button></article><article><Icon name="phone"/><strong>Call the shop</strong><span>Awaiting shop configuration</span><button onClick={() => notify("Shop phone is awaiting configuration")}>Call us</button></article></div><div className="shop-details"><p><strong>Shop address</strong><span>To be configured by the shop owner</span></p><p><strong>Business hours</strong><span>To be configured by the shop owner</span></p><p><strong>Social profiles</strong><span>Instagram and Facebook links coming soon</span></p></div></div><form className="contact-form" onSubmit={(e) => { e.preventDefault(); e.currentTarget.reset(); notify("Your message has been received"); }}><p className="eyebrow">Send an enquiry</p><h2>Tell us what you have in mind</h2><div className="two"><label>Your name<input required placeholder="Full name"/></label><label>Mobile number<input required type="tel" placeholder="Mobile number"/></label></div><label>Email address<input required type="email" placeholder="you@example.com"/></label><label>What can we help with?<select><option>Choosing a bouquet</option><option>Custom bouquet</option><option>Order support</option><option>Event flowers</option></select></label><label>Your message<textarea required placeholder="Tell us about the occasion, flowers or colors you love..."/></label><button className="primary full">Send enquiry <Icon name="arrow" size={18}/></button></form></section>;
}
