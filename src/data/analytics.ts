import { RevenuePoint, SalesPoint, Activity } from '@/types'

export const revenueData: RevenuePoint[] = [
  { month: 'Jan', revenue: 42000, target: 40000 },
  { month: 'Feb', revenue: 48500, target: 45000 },
  { month: 'Mar', revenue: 51200, target: 48000 },
  { month: 'Apr', revenue: 47800, target: 50000 },
  { month: 'May', revenue: 56300, target: 52000 },
  { month: 'Jun', revenue: 61200, target: 55000 },
  { month: 'Jul', revenue: 58900, target: 58000 },
  { month: 'Aug', revenue: 64700, target: 60000 },
  { month: 'Sep', revenue: 69200, target: 63000 },
  { month: 'Oct', revenue: 72500, target: 66000 },
  { month: 'Nov', revenue: 78100, target: 70000 },
  { month: 'Dec', revenue: 85400, target: 75000 },
]

export const salesData: SalesPoint[] = [
  { month: 'Jan', products: 210, services: 34 },
  { month: 'Feb', products: 245, services: 41 },
  { month: 'Mar', products: 268, services: 38 },
  { month: 'Apr', products: 230, services: 47 },
  { month: 'May', products: 289, services: 52 },
  { month: 'Jun', products: 312, services: 58 },
  { month: 'Jul', products: 298, services: 61 },
  { month: 'Aug', products: 335, services: 55 },
  { month: 'Sep', products: 358, services: 67 },
  { month: 'Oct', products: 372, services: 72 },
  { month: 'Nov', products: 395, services: 78 },
  { month: 'Dec', products: 421, services: 85 },
]

export const customerGrowthData = [
  { month: 'Jan', customers: 120 },
  { month: 'Feb', customers: 145 },
  { month: 'Mar', customers: 168 },
  { month: 'Apr', customers: 182 },
  { month: 'May', customers: 210 },
  { month: 'Jun', customers: 245 },
  { month: 'Jul', customers: 268 },
  { month: 'Aug', customers: 298 },
  { month: 'Sep', customers: 325 },
  { month: 'Oct', customers: 358 },
  { month: 'Nov', customers: 392 },
  { month: 'Dec', customers: 430 },
]

export const orderVolumeData = [
  { month: 'Jan', orders: 58 },
  { month: 'Feb', orders: 64 },
  { month: 'Mar', orders: 71 },
  { month: 'Apr', orders: 68 },
  { month: 'May', orders: 82 },
  { month: 'Jun', orders: 91 },
  { month: 'Jul', orders: 87 },
  { month: 'Aug', orders: 96 },
  { month: 'Sep', orders: 104 },
  { month: 'Oct', orders: 112 },
  { month: 'Nov', orders: 121 },
  { month: 'Dec', orders: 134 },
]

export const categoryDistribution = [
  { name: 'Electronics', value: 28 },
  { name: 'Furniture', value: 18 },
  { name: 'Software Licenses', value: 22 },
  { name: 'Apparel', value: 14 },
  { name: 'Other', value: 18 },
]

const activityTemplates: Array<Omit<Activity, 'id' | 'time'>> = [
  { type: 'order', message: 'New order ORD-5032 placed by Sofia Chen', avatarColor: 'bg-brand-500' },
  { type: 'customer', message: 'Priya Kumar was added as a new lead', avatarColor: 'bg-emerald-500' },
  { type: 'payment', message: 'Payment of $4,250 received from Orbit Logistics', avatarColor: 'bg-amber-500' },
  { type: 'service', message: 'ERP Implementation marked 80% complete', avatarColor: 'bg-violet-500' },
  { type: 'employee', message: 'Rahul Verma joined the Engineering team', avatarColor: 'bg-cyan-500' },
  { type: 'order', message: 'Order ORD-5019 status changed to Completed', avatarColor: 'bg-brand-500' },
  { type: 'customer', message: 'Follow-up scheduled with Fernway Foods', avatarColor: 'bg-emerald-500' },
  { type: 'payment', message: 'Invoice #INV-2291 sent to Crestline Apparel', avatarColor: 'bg-amber-500' },
]

export const recentActivities: Activity[] = activityTemplates.map((a, i) => ({
  ...a,
  id: `ACT-${i}`,
  time: `${(i + 1) * 12}m ago`,
}))
