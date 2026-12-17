import { useEffect, useState } from 'react'
import { Link, NavLink, Route, Routes, useLocation, useParams } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowRight, ChevronDown, Menu, X, Search, Phone, Mail, MapPin,
  ShieldCheck, PackageCheck, Building2, Palette, BadgeIndianRupee,
  Boxes, MessageCircle, CheckCircle2, ArrowUpRight,
} from 'lucide-react'
import { categories, contact, products } from './data'

const nav = [
  { label: 'Home', to: '/' },
  { label: 'Products', to: '/products', dropdown: true },
  { label: 'About Us', to: '/about' },
  { label: 'Industries', to: '/industries' },
  { label: 'Why Packper', to: '/#why-packper' },
  { label: 'Contact', to: '/contact' },
]

function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link className={`brand ${light ? 'brand-light' : ''}`} to="/" aria-label="Packper home">
      <span className="brand-mark">P</span>
      <span><strong>PACKPER</strong><small>ENTERPRISES</small></span>
    </Link>
  )
}

function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  useEffect(() => { setOpen(false); setSearchOpen(false); window.scrollTo({ top: 0 }) }, [location.pathname])

  return (
    <>
      <div className="utility">
        <div className="container utility-inner">
          <span>Premium delivery solutions for growing businesses</span>
          <div>
            {contact.phoneDisplay && <a href={`tel:${contact.phoneHref}`}><Phone size={13} /> {contact.phoneDisplay}</a>}
            {contact.email && <a href={`mailto:${contact.email}`}><Mail size={13} /> {contact.email}</a>}
          </div>
        </div>
      </div>
      <header className={`nav-wrap ${scrolled ? 'nav-scrolled' : ''}`}>
        <nav className="island" aria-label="Main navigation">
          <Logo />
          <div className="nav-links">
            {nav.map(item => (
              item.dropdown ? (
                <div className="nav-dropdown" key={item.label}>
                  <NavLink to={item.to} className={({ isActive }) => isActive ? 'active' : ''}>
                    Products <ChevronDown size={14} />
                  </NavLink>
                  <div className="dropdown-panel">
                    <p>Browse solutions</p>
                    <div className="dropdown-grid">
                      {products.slice(0, 4).map(product => (
                        <Link key={product.slug} to={`/products/${product.slug}`}>
                          <img src={product.image} alt="" />
                          <span>{product.name}</span>
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                <NavLink key={item.label} to={item.to} className={({ isActive }) => isActive ? 'active' : ''}>
                  {item.label}
                </NavLink>
              )
            ))}
          </div>
          <div className="nav-actions">
            <button className="icon-btn" aria-label="Search" onClick={() => setSearchOpen(v => !v)}><Search size={18} /></button>
            <Link className="nav-quote" to="/request-quote">Get a Quote <ArrowUpRight size={15} /></Link>
            <button className="menu-btn" aria-label="Open menu" onClick={() => setOpen(true)}><Menu /></button>
          </div>
        </nav>
        {searchOpen && (
          <div className="search-pop">
            <Search size={18} />
            <input autoFocus placeholder="Search products..." aria-label="Search products" />
          </div>
        )}
      </header>
      <AnimatePresence>
        {open && (
          <motion.div className="mobile-menu" initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }} transition={{ duration: .35 }}>
            <button aria-label="Close menu" onClick={() => setOpen(false)}><X /></button>
            <Logo />
            <div className="mobile-links">
              {nav.map(item => <Link key={item.label} to={item.to}>{item.label}<ArrowRight size={18} /></Link>)}
            </div>
            <Link className="button button-green" to="/request-quote">Get a Quote</Link>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

function Reveal({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return <motion.div className={className} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-80px' }} transition={{ duration: .65 }}>{children}</motion.div>
}

function Hero() {
  const heroBags = [products[0], products[4], products[5]]
  const [activeBag, setActiveBag] = useState(0)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const timer = window.setInterval(() => {
      setActiveBag(current => (current + 1) % heroBags.length)
    }, 5000)
    return () => window.clearInterval(timer)
  }, [heroBags.length])

  return (
    <section className="hero">
      <div className="hero-word" aria-hidden="true">DELIVER</div>
      <div className="container hero-grid">
        <Reveal className="hero-copy">
          <p className="eyebrow"><span /> PACKPER ENTERPRISES / PREMIUM DELIVERY SOLUTIONS</p>
          <h1>BUILT FOR<br /><em>EVERY</em> DELIVERY.<br />DESIGNED TO<br /><em>GO FURTHER.</em></h1>
          <p className="hero-desc">Discover premium delivery bags and insulated carrying solutions engineered for businesses that demand quality, durability and performance.</p>
          <div className="feature-line">
            <span>Built for Durability</span><span>Smart Delivery Solutions</span><span>Custom Business Solutions</span>
          </div>
          <div className="button-row">
            <Link className="button button-green" to="/products">Explore Our Collection <ArrowRight size={17} /></Link>
            <Link className="button button-outline" to="/request-quote">Request a Quote</Link>
          </div>
        </Reveal>
        <Reveal className="hero-visual">
          <div className="hero-photo">
            <AnimatePresence mode="wait">
              <motion.img
                key={heroBags[activeBag].slug}
                className="hero-slide"
                src={heroBags[activeBag].image}
                alt={heroBags[activeBag].name}
                initial={{ x: '100%' }}
                animate={{ x: '0%' }}
                exit={{ x: '-100%' }}
                transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
              />
            </AnimatePresence>
          </div>
          <div className="floating-label label-one"><span>01</span><p>Insulated<br /><strong>Core</strong></p></div>
          <div className="floating-label label-two"><span>02</span><p>All-Route<br /><strong>Durability</strong></p></div>
        </Reveal>
      </div>
    </section>
  )
}

function ProductMarquee() {
  const marquee = [...products, ...products]
  return (
    <section className="marquee-section" aria-label="Delivery bag showcase">
      <div className="marquee-track">
        {marquee.map((product, i) => (
          <Link className="marquee-card" to={`/products/${product.slug}`} key={`${product.slug}-${i}`}>
            <div className="marquee-image"><img src={product.image} alt={product.name} /></div>
            <div><h3>{product.name}</h3><p>{product.category}</p></div>
          </Link>
        ))}
      </div>
    </section>
  )
}

function CategoryShowcase() {
  return (
    <section className="section">
      <div className="container">
        <Reveal className="section-heading split-heading">
          <div><p className="eyebrow"><span /> PRODUCT DISCOVERY</p><h2>THE RIGHT SOLUTION<br />FOR EVERY DELIVERY.</h2></div>
          <p>Explore our range of purpose-built delivery and carrying solutions.</p>
        </Reveal>
        <div className="category-grid">
          {categories.map((category, i) => (
            <Reveal className={`category-card category-${category.size}`} key={category.name}>
              <Link to={`/products/${category.slug}`}>
                <img src={category.image} alt={category.name} />
                <div className="category-overlay">
                  <span>0{i + 1}</span>
                  <div><h3>{category.name}</h3><p>Explore Category <ArrowRight size={15} /></p></div>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function FeaturedProducts() {
  return (
    <section className="section featured-section">
      <div className="container">
        <Reveal className="section-heading centered-heading">
          <p className="eyebrow"><span /> FEATURED RANGE</p>
          <h2>ENGINEERED FOR PERFORMANCE.</h2>
        </Reveal>
        <div className="product-grid">
          {products.map((product, i) => (
            <Reveal className={`product-card ${i === 0 ? 'product-featured' : ''}`} key={product.slug}>
              <Link className="product-image" to={`/products/${product.slug}`}><img src={product.image} alt={product.name} /><span>{product.category}</span></Link>
              <div className="product-info">
                <p>{product.category}</p><h3>{product.name}</h3><span>{product.short}</span>
                <div className="product-actions">
                  <Link to={`/products/${product.slug}`}>View Details <ArrowRight size={14} /></Link>
                  <Link to={`/request-quote?product=${encodeURIComponent(product.name)}`}>Request Pricing</Link>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function AboutSection() {
  return (
    <section className="section about-section">
      <div className="container about-grid">
        <Reveal className="about-image"><img src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1500&q=88" alt="Commercial delivery operations" /><div className="image-caption"><span>01</span><p>Built around<br />real-world delivery</p></div></Reveal>
        <Reveal className="about-copy">
          <p className="eyebrow"><span /> ABOUT PACKPER</p>
          <h2>MORE THAN A BAG.<br />A BETTER DELIVERY<br />EXPERIENCE.</h2>
          <p>Packper develops commercial delivery bags and carrying solutions for businesses that value consistency, usability and strong brand presentation.</p>
          <div className="about-list">
            <div><strong>01</strong><p><b>Product Expertise</b><span>Purpose-oriented formats for varied delivery workflows.</span></p></div>
            <div><strong>02</strong><p><b>Business Solutions</b><span>Configuration support for brand and operational requirements.</span></p></div>
            <div><strong>03</strong><p><b>Quality Commitment</b><span>Practical construction, finish and repeated-use focus.</span></p></div>
          </div>
          <Link className="text-link" to="/about">Discover Packper <ArrowRight size={16} /></Link>
        </Reveal>
      </div>
    </section>
  )
}

function IndustriesSection() {
  const industries = [
    ['Restaurants', 'Consistent, presentable transport for daily food orders.', 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1000&q=85'],
    ['Cloud Kitchens', 'Efficient carry solutions for high-volume dispatch.', 'https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=1000&q=85'],
    ['Food Delivery Companies', 'Professional solutions for organized last-mile fleets.', 'https://images.unsplash.com/photo-1526367790999-0150786686a2?auto=format&fit=crop&w=1000&q=85'],
    ['Dairy Businesses', 'Practical formats for repeated bottle and milk routes.', 'https://images.unsplash.com/photo-1550583724-b2692b85b150?auto=format&fit=crop&w=1000&q=85'],
    ['Grocery Delivery', 'Reusable carrying formats for multi-item orders.', 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=1000&q=85'],
    ['Logistics & Courier', 'Durable solutions for dependable everyday movement.', 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1000&q=85'],
  ]
  return (
    <section className="section industries-section">
      <div className="container">
        <Reveal className="section-heading split-heading">
          <div><p className="eyebrow"><span /> INDUSTRIES</p><h2>MADE FOR THE WAY<br />BUSINESS MOVES.</h2></div>
          <Link className="text-link" to="/industries">Explore Industries <ArrowRight size={16} /></Link>
        </Reveal>
        <div className="industries-grid">
          {industries.map(([name, desc, image], i) => (
            <Reveal className={i === 0 ? 'industry-feature' : 'industry-card'} key={name}>
              <Link to="/industries"><img src={image} alt={name} /><div className="industry-info"><span>0{i + 1}</span><h3>{name}</h3><p>{desc}</p><ArrowUpRight /></div></Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function CustomSolutions() {
  return (
    <section className="custom-section">
      <div className="custom-photo"><img src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=1700&q=88" alt="Custom-branded commercial delivery bags" /></div>
      <div className="custom-overlay" />
      <Reveal className="container custom-content">
        <p className="eyebrow eyebrow-light"><span /> CUSTOM SOLUTIONS</p>
        <h2>YOUR BUSINESS.<br />YOUR BRAND.<br />YOUR DELIVERY<br />SOLUTION.</h2>
        <p>Explore customized delivery bags and carrying solutions designed around your business requirements.</p>
        <div className="custom-tags"><span>Custom branding</span><span>Different bag formats</span><span>Business requirements</span><span>Bulk enquiries</span></div>
        <Link className="button button-lime" to="/request-quote">Discuss Your Requirements <ArrowRight size={17} /></Link>
      </Reveal>
    </section>
  )
}

function WhyChoosePackper() {
  const features = [
    [ShieldCheck, 'Quality-Focused Products'], [PackageCheck, 'Durable Construction'],
    [Building2, 'Business-Oriented Solutions'], [Palette, 'Customization Support'],
    [BadgeIndianRupee, 'Competitive Pricing'], [Boxes, 'Bulk Order Assistance'],
  ]
  return (
    <section className="section why-section" id="why-packper">
      <div className="container">
        <Reveal className="section-heading centered-heading"><p className="eyebrow"><span /> WHY PACKPER</p><h2>BUILT WITH PURPOSE.<br />READY FOR BUSINESS.</h2></Reveal>
        <div className="why-grid">
          {features.map(([Icon, label], i) => {
            const FeatureIcon = Icon as typeof ShieldCheck
            return <Reveal className="why-card" key={label as string}><span>0{i + 1}</span><FeatureIcon size={30} /><h3>{label as string}</h3><ArrowUpRight size={17} /></Reveal>
          })}
        </div>
      </div>
    </section>
  )
}

function Testimonials() {
  return (
    <section className="section testimonial-section">
      <div className="container">
        <Reveal className="testimonial-shell">
          <div><p className="eyebrow"><span /> CLIENT PERSPECTIVE</p><h2>TRUST IS BUILT<br />ONE DELIVERY AT A TIME.</h2></div>
          <div className="testimonial-placeholder">
            <MessageCircle size={28} />
            <p>Customer testimonials will appear here once verified client feedback is available.</p>
            <Link className="text-link" to="/contact">Start a Conversation <ArrowRight size={16} /></Link>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer>
      <div className="container footer-grid">
        <div className="footer-brand"><Logo light /><p>Premium delivery bags and commercial carrying solutions engineered for demanding business operations.</p></div>
        <div><h3>Products</h3>{products.slice(0, 5).map(p => <Link key={p.slug} to={`/products/${p.slug}`}>{p.name}</Link>)}</div>
        <div><h3>Company</h3><Link to="/about">About Us</Link><Link to="/industries">Industries</Link><Link to="/why-packper">Why Packper</Link><Link to="/contact">Contact</Link></div>
        <div><h3>Enquiries</h3><Link to="/request-quote">Request a Quote</Link>{contact.phoneDisplay && <a href={`tel:${contact.phoneHref}`}>{contact.phoneDisplay}</a>}{contact.email && <a href={`mailto:${contact.email}`}>{contact.email}</a>}<div className="social-row"><span>IN</span><span>LI</span><span>YT</span></div></div>
      </div>
      <div className="container footer-bottom"><p>© {new Date().getFullYear()} PR Enterprises. All rights reserved.</p><div><Link to="/privacy">Privacy Policy</Link><Link to="/terms">Terms & Conditions</Link></div></div>
    </footer>
  )
}

function Home() {
  return <><Hero /><ProductMarquee /><CategoryShowcase /><FeaturedProducts /><AboutSection /><IndustriesSection /><CustomSolutions /><WhyChoosePackper /><Testimonials /></>
}

function PageHero({ eyebrow, title, image }: { eyebrow: string; title: string; image: string }) {
  return (
    <section className="page-hero" style={{ backgroundImage: `linear-gradient(90deg, rgba(7,59,43,.96), rgba(7,59,43,.25)), url(${image})` }}>
      <div className="container"><p className="eyebrow eyebrow-light"><span /> {eyebrow}</p><h1>{title}</h1></div>
    </section>
  )
}

function ProductsPage() {
  const [category, setCategory] = useState('All')
  const visible = category === 'All' ? products : products.filter(p => p.category === category)
  const options = ['All', ...Array.from(new Set(products.map(p => p.category)))]
  return (
    <>
      <PageHero eyebrow="PACKPER COLLECTION" title="PURPOSE-BUILT DELIVERY SOLUTIONS." image="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1800&q=88" />
      <section className="section">
        <div className="container">
          <div className="filter-row">{options.map(option => <button className={category === option ? 'active' : ''} onClick={() => setCategory(option)} key={option}>{option}</button>)}</div>
          <div className="product-grid listing-grid">{visible.map(product => <Reveal className="product-card" key={product.slug}>
            <Link className="product-image" to={`/products/${product.slug}`}><img src={product.image} alt={product.name} /><span>{product.category}</span></Link>
            <div className="product-info"><p>{product.category}</p><h3>{product.name}</h3><span>{product.short}</span><div className="product-actions"><Link to={`/products/${product.slug}`}>View Details <ArrowRight size={14} /></Link><Link to={`/request-quote?product=${encodeURIComponent(product.name)}`}>Request Pricing</Link></div></div>
          </Reveal>)}</div>
        </div>
      </section>
    </>
  )
}

function ProductDetail() {
  const { slug } = useParams()
  const product = products.find(p => p.slug === slug) ?? products[0]
  const related = products.filter(p => p.slug !== product.slug).slice(0, 3)
  return (
    <>
      <section className="product-detail">
        <div className="container detail-grid">
          <Reveal className="detail-gallery"><img src={product.image} alt={product.name} /><div className="detail-thumbs">{product.gallery.map((image, i) => <img key={image} src={image} alt={`${product.name} view ${i + 1}`} />)}</div></Reveal>
          <Reveal className="detail-copy"><p className="eyebrow"><span /> {product.category}</p><h1>{product.name}</h1><p className="detail-description">{product.description}</p>
            <div className="detail-spec"><h3>Specifications</h3><p>Detailed dimensions, capacity and material specifications are available on request for your exact requirement.</p></div>
            <div className="detail-spec"><h3>Available customization</h3><div className="spec-tags">{product.customization.map(item => <span key={item}><CheckCircle2 size={15} /> {item}</span>)}</div></div>
            <div className="detail-actions"><Link className="button button-green" to={`/request-quote?product=${encodeURIComponent(product.name)}`}>Request a Quote <ArrowRight size={17} /></Link>{contact.whatsapp ? <a className="button button-outline" href={contact.whatsapp} target="_blank" rel="noreferrer">WhatsApp Enquiry</a> : <span className="button button-outline muted-button">WhatsApp Enquiry</span>}</div>
          </Reveal>
        </div>
      </section>
      <section className="section"><div className="container"><Reveal className="section-heading"><p className="eyebrow"><span /> RELATED PRODUCTS</p><h2>EXPLORE MORE SOLUTIONS.</h2></Reveal><div className="related-grid">{related.map(p => <Link className="related-card" key={p.slug} to={`/products/${p.slug}`}><img src={p.image} alt={p.name} /><div><p>{p.category}</p><h3>{p.name}</h3><ArrowRight /></div></Link>)}</div></div></section>
    </>
  )
}

function AboutPage() {
  return <><PageHero eyebrow="ABOUT PACKPER" title="COMMERCIAL SOLUTIONS WITH A CLEAR PURPOSE." image="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1800&q=88" /><AboutSection /><WhyChoosePackper /></>
}

function IndustriesPage() {
  const list = [
    ['Restaurants', 'Professional carrying formats for service-ready food dispatch.', 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=88'],
    ['Cloud Kitchens', 'Organized solutions for high-frequency delivery operations.', 'https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=1200&q=88'],
    ['Food Delivery Companies', 'Consistent brand presentation across delivery fleets.', 'https://images.unsplash.com/photo-1526367790999-0150786686a2?auto=format&fit=crop&w=1200&q=88'],
    ['Dairy Businesses', 'Carry formats suited to repeat dairy and bottle routes.', 'https://images.unsplash.com/photo-1550583724-b2692b85b150?auto=format&fit=crop&w=1200&q=88'],
    ['Grocery Delivery', 'Reusable solutions for varied grocery order volumes.', 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=1200&q=88'],
    ['Logistics and Courier', 'Practical, durable carrying for courier and parcel workflows.', 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1200&q=88'],
    ['E-commerce Businesses', 'Branded packaging and carrying support for customer deliveries.', 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=1200&q=88'],
  ]
  return <><PageHero eyebrow="INDUSTRIES" title="SOLUTIONS FOR THE WAY BUSINESS MOVES." image="https://images.unsplash.com/photo-1494412574643-ff11b0a5c1c3?auto=format&fit=crop&w=1800&q=88" /><section className="section"><div className="container industry-page-grid">{list.map(([name, desc, image], i) => <Reveal className="industry-page-card" key={name}><img src={image} alt={name} /><div><span>0{i + 1}</span><h2>{name}</h2><p>{desc}</p><Link className="text-link" to="/request-quote">Discuss requirements <ArrowRight size={15} /></Link></div></Reveal>)}</div></section></>
}

function QuoteForm({ compact = false }: { compact?: boolean }) {
  const location = useLocation()
  const initialProduct = new URLSearchParams(location.search).get('product') ?? ''
  const [status, setStatus] = useState<'idle' | 'submitting' | 'demo' | 'error'>('idle')
  const [error, setError] = useState('')

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = event.currentTarget
    if (!form.checkValidity()) { form.reportValidity(); return }
    setStatus('submitting')
    setError('')
    await new Promise(resolve => setTimeout(resolve, 500))
    setStatus('demo')
  }

  return (
    <form className={`quote-form ${compact ? 'compact-form' : ''}`} onSubmit={handleSubmit}>
      <div className="form-grid">
        <label>Full Name <span>*</span><input name="name" required autoComplete="name" placeholder="Your full name" /></label>
        <label>Company Name <span>*</span><input name="company" required autoComplete="organization" placeholder="Business name" /></label>
        <label>Email Address <span>*</span><input name="email" type="email" required autoComplete="email" placeholder="name@company.com" /></label>
        <label>Phone Number <span>*</span><input name="phone" type="tel" required pattern="[0-9+()\\-\\s]{7,20}" autoComplete="tel" placeholder="+91" /></label>
        <label>Product Category <span>*</span><select name="category" required defaultValue={initialProduct ? 'Custom / Product Specific' : ''}><option value="" disabled>Select a category</option>{categories.map(c => <option key={c.name}>{c.name}</option>)}<option>Custom / Product Specific</option></select></label>
        <label>Required Quantity <span>*</span><input name="quantity" required type="number" min="1" placeholder="Approximate quantity" /></label>
        <label className="full-label">Message<textarea name="message" required rows={5} defaultValue={initialProduct ? `I am interested in ${initialProduct}.` : ''} placeholder="Tell us about your requirements" /></label>
      </div>
      <button className="button button-green" type="submit" disabled={status === 'submitting'}>{status === 'submitting' ? 'Preparing enquiry...' : 'Submit Enquiry'} <ArrowRight size={17} /></button>
      {status === 'demo' && <p className="form-status demo-status">Demo mode: this form is ready for API integration and has not sent a message.</p>}
      {status === 'error' && <p className="form-status error-status">{error || 'Unable to submit. Please try again.'}</p>}
    </form>
  )
}

function QuotePage() {
  return <><PageHero eyebrow="REQUEST A QUOTE" title="LET'S BUILD YOUR DELIVERY SOLUTION." image="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=1800&q=88" /><section className="section quote-section"><div className="container quote-layout"><div className="quote-copy"><p className="eyebrow"><span /> BUSINESS ENQUIRY</p><h2>TELL US WHAT<br />YOU NEED.</h2><p>Share your requirements and our team can help you explore suitable formats and customization options.</p><div className="quote-contact"><span><Phone /> Phone<br /><b>{contact.phoneDisplay || 'Configure in src/data.ts'}</b></span><span><Mail /> Email<br /><b>{contact.email || 'Configure in src/data.ts'}</b></span></div></div><QuoteForm /></div></section></>
}

function ContactPage() {
  return <><PageHero eyebrow="CONTACT PACKPER" title="START A CONVERSATION." image="https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1800&q=88" /><section className="section"><div className="container contact-layout"><div className="contact-details"><p className="eyebrow"><span /> GET IN TOUCH</p><h2>WE'D LIKE TO<br />HEAR FROM YOU.</h2><div className="contact-lines">{contact.phoneDisplay && <p><Phone /><span>Phone<b>{contact.phoneDisplay}</b></span></p>}{contact.email && <p><Mail /><span>Email<b>{contact.email}</b></span></p>}<p><MapPin /><span>Business Location<b>{contact.address || 'Add business address in src/data.ts'}</b></span></p></div></div><QuoteForm compact /></div><div className="container map-placeholder"><MapPin /><p>Google Maps embed placeholder<br /><span>Add the verified business location to display a map.</span></p></div></section></>
}

function LegalPage({ kind }: { kind: 'privacy' | 'terms' }) {
  return <><PageHero eyebrow={kind === 'privacy' ? 'PRIVACY POLICY' : 'TERMS & CONDITIONS'} title={kind === 'privacy' ? 'PRIVACY POLICY.' : 'TERMS & CONDITIONS.'} image="https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&w=1800&q=88" /><section className="section"><div className="container legal-copy"><p>{kind === 'privacy' ? 'This policy page is ready to be completed with the company’s approved privacy terms and data-handling practices.' : 'This page is ready to be completed with the company’s approved terms of use and commercial conditions.'}</p></div></section></>
}

function ScrollReset() {
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo(0, 0) }, [pathname])
  return null
}

export default function App() {
  return (
    <>
      <ScrollReset />
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<ProductsPage />} />
          <Route path="/products/:slug" element={<ProductDetail />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/industries" element={<IndustriesPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/request-quote" element={<QuotePage />} />
          <Route path="/privacy" element={<LegalPage kind="privacy" />} />
          <Route path="/terms" element={<LegalPage kind="terms" />} />
          <Route path="/why-packper" element={<WhyChoosePackper />} />
        </Routes>
      </main>
      <Footer />
    </>
  )
}
