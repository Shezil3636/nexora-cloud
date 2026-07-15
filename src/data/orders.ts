import { Order, OrderStatus } from '@/types'
import { customers } from './customers'
import { products } from './products'
import { services } from './services'

function seededRandom(seed: number) {
  let s = seed
  return () => {
    s = (s * 9301 + 49297) % 233280
    return s / 233280
  }
}

function daysAgo(n: number): string {
  const d = new Date()
  d.setDate(d.getDate() - n)
  return d.toISOString()
}

export const orders: Order[] = Array.from({ length: 40 }, (_, i) => {
  const rand = seededRandom(i + 901)
  const isProduct = rand() > 0.45
  const customer = customers[Math.floor(rand() * customers.length)]
  const item = isProduct
    ? products[Math.floor(rand() * products.length)]
    : services[Math.floor(rand() * services.length)]

  const statusRoll = rand()
  const status: OrderStatus =
    statusRoll < 0.15 ? 'Pending' : statusRoll < 0.4 ? 'Processing' : statusRoll < 0.9 ? 'Completed' : 'Cancelled'

  return {
    id: `ORD-${String(5000 + i)}`,
    customer: customer.name,
    item: item.name,
    type: isProduct ? 'Product' : 'Service',
    amount: isProduct ? (item as (typeof products)[number]).price * (Math.floor(rand() * 4) + 1) : (item as (typeof services)[number]).price,
    status,
    date: daysAgo(Math.floor(rand() * 45)),
  }
}).sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
