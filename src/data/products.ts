import { Product, ProductStatus } from '@/types'

const categories = [
  'Electronics', 'Office Supplies', 'Furniture', 'Apparel', 'Packaging',
  'Industrial Tools', 'Home & Living', 'Software Licenses', 'Networking', 'Stationery',
]

const productNames: Record<string, string[]> = {
  Electronics: ['Wireless Mouse Pro', '4K Monitor 27"', 'Mechanical Keyboard X1', 'USB-C Hub 8-in-1', 'Noise Cancelling Headset', 'Portable SSD 1TB'],
  'Office Supplies': ['Ergonomic Desk Mat', 'Sticky Note Pack', 'Whiteboard Marker Set', 'Document Organizer', 'Stapler Heavy Duty'],
  Furniture: ['Executive Office Chair', 'Standing Desk Frame', 'Bookshelf Modular 5-Tier', 'Conference Table Oak', 'Filing Cabinet Steel'],
  Apparel: ['Corporate Polo Shirt', 'Branded Hoodie', 'Employee ID Lanyard', 'Uniform Jacket', 'Safety Vest Hi-Vis'],
  Packaging: ['Corrugated Shipping Box M', 'Bubble Wrap Roll', 'Packing Tape Set', 'Custom Label Sheets', 'Pallet Wrap Industrial'],
  'Industrial Tools': ['Cordless Drill Set', 'Torque Wrench Kit', 'Safety Goggles Pro', 'Digital Caliper', 'Tool Storage Chest'],
  'Home & Living': ['Aroma Diffuser', 'LED Desk Lamp', 'Ceramic Mug Set', 'Throw Blanket Premium', 'Wall Clock Minimalist'],
  'Software Licenses': ['Nexora CRM License', 'Nexora Analytics Add-on', 'Cloud Backup Subscription', 'Antivirus Enterprise', 'Design Suite License'],
  Networking: ['Gigabit Router', 'PoE Network Switch', 'WiFi 6 Access Point', 'Ethernet Cable 50ft', 'Network Rack Unit'],
  Stationery: ['Fountain Pen Set', 'Leather Notebook A5', 'Desk Calendar 2026', 'Highlighter Pack', 'Business Card Holder'],
}

const statuses: ProductStatus[] = ['In Stock', 'Low Stock', 'Out of Stock']

function seededRandom(seed: number) {
  let s = seed
  return () => {
    s = (s * 9301 + 49297) % 233280
    return s / 233280
  }
}

const imagePalette = ['#dbeafe', '#dcfce7', '#fef3c7', '#fee2e2', '#ede9fe', '#cffafe', '#fed7aa']

export const products: Product[] = Array.from({ length: 50 }, (_, i) => {
  const rand = seededRandom(i + 101)
  const category = categories[i % categories.length]
  const names = productNames[category]
  const name = names[Math.floor(rand() * names.length)]
  const stock = Math.floor(rand() * 300)
  const status: ProductStatus = stock === 0 ? 'Out of Stock' : stock < 20 ? 'Low Stock' : 'In Stock'

  return {
    id: `PRD-${String(2000 + i)}`,
    name: `${name} ${i % 3 === 0 ? 'v2' : ''}`.trim(),
    category,
    stock,
    price: Math.floor(rand() * 480) + 15,
    status,
    image: imagePalette[i % imagePalette.length],
    sku: `SKU-${category.slice(0, 3).toUpperCase()}-${1000 + i}`,
    sold: Math.floor(rand() * 500),
  }
})

export const productStatuses = statuses
export const productCategories = categories
