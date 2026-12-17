export type Product = {
  slug: string
  name: string
  category: string
  short: string
  description: string
  image: string
  gallery: string[]
  customization: string[]
}

export const contact = {
  phoneDisplay: '',
  phoneHref: '',
  email: '',
  address: '',
  whatsapp: '',
}

export const products: Product[] = [
  {
    slug: 'insulated-delivery-bag',
    name: 'Red Insulated Delivery Bag',
    category: 'Insulated Bags',
    short: 'Reliable temperature-conscious carrying for everyday deliveries.',
    description: 'A durable insulated delivery bag designed for businesses that need dependable, professional carry solutions. Built for repeated commercial use and available for brand customization.',
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=1400&q=88',
    gallery: [
      'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=1400&q=88',
      'https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=1400&q=88',
    ],
    customization: ['Brand logo', 'Bag color', 'Panel and side printing', 'Bulk order configuration'],
  },
  {
    slug: 'motorcycle-delivery-box',
    name: 'Motorcycle Delivery Box',
    category: 'Motorcycle Boxes',
    short: 'A rigid, road-ready carrying solution for high-volume routes.',
    description: 'A commercial-grade motorcycle delivery box configuration for organized, secure and highly visible last-mile operations.',
    image: 'https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&w=1400&q=88',
    gallery: [
      'https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&w=1400&q=88',
      'https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?auto=format&fit=crop&w=1400&q=88',
    ],
    customization: ['Brand graphics', 'Mounting requirement', 'Box format', 'Commercial quantity'],
  },
  {
    slug: 'led-food-delivery-box',
    name: 'LED Food Delivery Box',
    category: 'LED Boxes',
    short: 'High-visibility delivery equipment for professional fleets.',
    description: 'A purpose-designed illuminated delivery box for improved brand visibility and a distinctive commercial road presence.',
    image: 'https://images.unsplash.com/photo-1526367790999-0150786686a2?auto=format&fit=crop&w=1400&q=88',
    gallery: [
      'https://images.unsplash.com/photo-1526367790999-0150786686a2?auto=format&fit=crop&w=1400&q=88',
      'https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&w=1400&q=88',
    ],
    customization: ['Illuminated artwork', 'Brand panel', 'Mounting format', 'Fleet quantity'],
  },
  {
    slug: 'pizza-delivery-box',
    name: 'Pizza Delivery Box',
    category: 'Pizza Boxes',
    short: 'Purpose-built carrying for hot, organized pizza delivery.',
    description: 'A practical pizza delivery carry solution designed to present and protect orders across local delivery operations.',
    image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=1400&q=88',
    gallery: ['https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=1400&q=88'],
    customization: ['Brand printing', 'Color selection', 'Format options', 'Bulk branding'],
  },
  {
    slug: 'milk-bottle-delivery-bag',
    name: 'Milk Bottle Delivery Bag',
    category: 'Milk Bags',
    short: 'Structured carrying support for repeat milk delivery routes.',
    description: 'A commercial carry bag suited to dairy and bottle delivery workflows, with brand options for local and regional businesses.',
    image: 'https://images.unsplash.com/photo-1550583724-b2692b85b150?auto=format&fit=crop&w=1400&q=88',
    gallery: ['https://images.unsplash.com/photo-1550583724-b2692b85b150?auto=format&fit=crop&w=1400&q=88'],
    customization: ['Company branding', 'Panel format', 'Handle configuration', 'Bulk quantity'],
  },
  {
    slug: 'grocery-delivery-bag',
    name: 'Grocery Delivery Bag',
    category: 'Grocery Bags',
    short: 'Organized carrying for grocery and quick-commerce orders.',
    description: 'A reusable, business-ready carrying bag for grocery operations seeking dependable handling and consistent brand presentation.',
    image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=1400&q=88',
    gallery: ['https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=1400&q=88'],
    customization: ['Printed branding', 'Material selection', 'Compartment format', 'Volume orders'],
  },
]

export const categories = [
  { name: 'Food Delivery Bags', slug: 'insulated-delivery-bag', size: 'tall', image: products[0].image },
  { name: 'Insulated Bags', slug: 'insulated-delivery-bag', size: 'wide', image: 'https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=1400&q=88' },
  { name: 'Motorcycle Delivery Boxes', slug: 'motorcycle-delivery-box', size: 'square', image: products[1].image },
  { name: 'LED Food Delivery Boxes', slug: 'led-food-delivery-box', size: 'wide', image: products[2].image },
  { name: 'Pizza Delivery Boxes', slug: 'pizza-delivery-box', size: 'square', image: products[3].image },
  { name: 'Milk Delivery Bags', slug: 'milk-bottle-delivery-bag', size: 'tall', image: products[4].image },
  { name: 'Grocery Delivery Bags', slug: 'grocery-delivery-bag', size: 'wide', image: products[5].image },
  { name: 'Courier Bags', slug: 'insulated-delivery-bag', size: 'square', image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1400&q=88' },
  { name: 'Custom-Branded Bags', slug: 'insulated-delivery-bag', size: 'wide', image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=1400&q=88' },
]
