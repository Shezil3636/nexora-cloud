import { Customer, CustomerStatus } from '@/types'

const firstNames = [
  'Aarav', 'Vivian', 'Marcus', 'Sofia', 'Liam', 'Priya', 'Ethan', 'Isabella',
  'Noah', 'Ananya', 'Lucas', 'Emma', 'Aiden', 'Zara', 'Mason', 'Chloe',
  'James', 'Riya', 'Benjamin', 'Grace', 'Daniel', 'Meera', 'Henry', 'Olivia',
  'Samuel', 'Ivy', 'Nathan', 'Layla', 'Owen', 'Naomi', 'Dylan', 'Aria',
  'Caleb', 'Elena', 'Ryan', 'Nadia', 'Adam', 'Ruby', 'Jack', 'Faith',
  'Leo', 'Hana', 'Wyatt', 'Tara', 'Julian', 'Vera', 'Miles', 'Skye',
  'Theo', 'Nora',
]

const lastNames = [
  'Sharma', 'Patel', 'Chen', 'Garcia', 'Kumar', 'Williams', 'Johnson', 'Brown',
  'Singh', 'Martinez', 'Anderson', 'Taylor', 'Thomas', 'Nair', 'Clark', 'Lewis',
  'Walker', 'Reddy', 'Hall', 'Young', 'King', 'Wright', 'Scott', 'Green',
  'Baker', 'Gupta', 'Adams', 'Nelson', 'Carter', 'Mitchell',
]

const companies = [
  'Bluewave Retail', 'Orbit Logistics', 'Fernway Foods', 'Crestline Apparel',
  'Nimbus Cloudworks', 'Pinecrest Realty', 'Solara Energy Co', 'Vantage Motors',
  'Harbor & Co Trading', 'Brightpath Media', 'Ironclad Manufacturing', 'Cedarstone Interiors',
  'Lumen Health Group', 'Northfield Agro', 'Kestrel Aviation', 'Marbleworks Studio',
  'Driftwood Hospitality', 'Silverline Finance', 'Copperleaf Publishing', 'Zenith Sportswear',
  'Aurora Beauty Labs', 'Foxglove Consulting', 'Granite Peak Builders', 'Willowbrook Dairy',
  'Starling Tech Ventures', 'Meridian Freight', 'Basecamp Outdoors', 'Chromatic Design Co',
  'Everline Textiles', 'Redwood Analytics',
]

const colors = ['bg-brand-500', 'bg-emerald-500', 'bg-amber-500', 'bg-rose-500', 'bg-violet-500', 'bg-cyan-500', 'bg-orange-500']

const statuses: CustomerStatus[] = ['Active', 'Inactive', 'Lead']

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

export const customers: Customer[] = Array.from({ length: 50 }, (_, i) => {
  const rand = seededRandom(i + 1)
  const first = firstNames[i % firstNames.length]
  const last = lastNames[Math.floor(rand() * lastNames.length)]
  const name = `${first} ${last}`
  const company = companies[i % companies.length]
  const status = statuses[Math.floor(rand() * 100) % 10 < 6 ? 0 : Math.floor(rand() * 100) % 10 < 8 ? 1 : 2]

  return {
    id: `CUST-${String(1000 + i)}`,
    name,
    company,
    email: `${first.toLowerCase()}.${last.toLowerCase()}@${company.toLowerCase().replace(/[^a-z]/g, '').slice(0, 10)}.com`,
    phone: `+1 (${200 + (i % 8) * 11}) ${100 + i * 3}-${1000 + i * 7}`,
    status,
    lastContact: daysAgo(Math.floor(rand() * 60)),
    avatarColor: colors[i % colors.length],
    totalOrders: Math.floor(rand() * 24) + 1,
    totalSpent: Math.floor(rand() * 48000) + 800,
  }
})
