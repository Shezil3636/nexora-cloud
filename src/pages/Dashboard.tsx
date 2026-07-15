import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import {
  AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
} from 'recharts'
import {
  DollarSign, ShoppingCart, Users, Package, Briefcase, UserSquare2, ArrowRight,
} from 'lucide-react'
import { StatCard } from '@/components/dashboard/StatCard'
import { Card } from '@/components/ui/Card'
import { Badge, orderStatusColor } from '@/components/ui/Badge'
import { StatCardSkeleton, ChartSkeleton } from '@/components/ui/Skeleton'
import { formatCurrency, formatCompactCurrency } from '@/utils/format'
import { revenueData, salesData, recentActivities } from '@/data/analytics'
import { orders } from '@/data/orders'
import { products } from '@/data/products'
import { services } from '@/data/services'
import { customers } from '@/data/customers'
import { employees } from '@/data/employees'
import { Link } from 'react-router-dom'

export default function Dashboard() {
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 600)
    return () => clearTimeout(t)
  }, [])

  const totalRevenue = orders.filter((o) => o.status === 'Completed').reduce((s, o) => s + o.amount, 0)
  const topProducts = [...products].sort((a, b) => b.sold - a.sold).slice(0, 5)
  const ongoingServices = services.filter((s) => s.status === 'Ongoing').length
  const completedServices = services.filter((s) => s.status === 'Completed').length

  const stats = [
    { label: 'Total Revenue', value: formatCompactCurrency(totalRevenue), change: 12.4, icon: DollarSign, iconBg: 'bg-brand-50', iconColor: 'text-brand-600' },
    { label: 'Total Orders', value: String(orders.length), change: 8.1, icon: ShoppingCart, iconBg: 'bg-emerald-50', iconColor: 'text-emerald-600' },
    { label: 'Customers', value: String(customers.length), change: 5.6, icon: Users, iconBg: 'bg-violet-50', iconColor: 'text-violet-600' },
    { label: 'Products', value: String(products.length), change: -2.3, icon: Package, iconBg: 'bg-amber-50', iconColor: 'text-amber-600' },
    { label: 'Active Services', value: String(ongoingServices), change: 15.2, icon: Briefcase, iconBg: 'bg-cyan-50', iconColor: 'text-cyan-600' },
    { label: 'Employees', value: String(employees.length), change: 3.4, icon: UserSquare2, iconBg: 'bg-rose-50', iconColor: 'text-rose-600' },
  ]

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Dashboard</h1>
        <p className="text-sm text-slate-500 mt-1">Welcome back, here's what's happening across your business today.</p>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
        {loading
          ? Array.from({ length: 6 }).map((_, i) => <StatCardSkeleton key={i} />)
          : stats.map((s, i) => <StatCard key={s.label} {...s} index={i} />)}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {loading ? (
          <>
            <div className="lg:col-span-2"><ChartSkeleton /></div>
            <ChartSkeleton />
          </>
        ) : (
          <>
            <Card className="lg:col-span-2">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="text-sm font-semibold text-slate-800">Revenue Overview</h3>
                  <p className="text-xs text-slate-400 mt-0.5">Monthly revenue vs target</p>
                </div>
                <Badge color="green" dot>+12.4% vs last year</Badge>
              </div>
              <ResponsiveContainer width="100%" height={260}>
                <AreaChart data={revenueData} margin={{ left: -20, top: 5 }}>
                  <defs>
                    <linearGradient id="revGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#254bc4" stopOpacity={0.25} />
                      <stop offset="100%" stopColor="#254bc4" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid vertical={false} stroke="#f1f5f9" />
                  <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} tickFormatter={(v) => formatCompactCurrency(v)} />
                  <Tooltip
                    formatter={(value: number) => formatCurrency(value)}
                    contentStyle={{ borderRadius: 12, border: '1px solid #f1f5f9', fontSize: 12, boxShadow: '0 4px 16px rgba(20,29,66,0.08)' }}
                  />
                  <Area type="monotone" dataKey="revenue" stroke="#254bc4" strokeWidth={2.5} fill="url(#revGradient)" name="Revenue" />
                  <Area type="monotone" dataKey="target" stroke="#cbd5e1" strokeWidth={2} strokeDasharray="4 4" fill="none" name="Target" />
                </AreaChart>
              </ResponsiveContainer>
            </Card>

            <Card>
              <h3 className="text-sm font-semibold text-slate-800 mb-1">Service Status</h3>
              <p className="text-xs text-slate-400 mb-4">Overview of active work</p>
              <div className="space-y-4">
                {[
                  { label: 'Ongoing', value: ongoingServices, total: services.length, color: 'bg-brand-500' },
                  { label: 'Completed', value: completedServices, total: services.length, color: 'bg-emerald-500' },
                  { label: 'On Hold', value: services.filter((s) => s.status === 'On Hold').length, total: services.length, color: 'bg-amber-500' },
                  { label: 'Not Started', value: services.filter((s) => s.status === 'Not Started').length, total: services.length, color: 'bg-slate-300' },
                ].map((row) => (
                  <div key={row.label}>
                    <div className="flex justify-between text-xs mb-1.5">
                      <span className="text-slate-600 font-medium">{row.label}</span>
                      <span className="text-slate-400">{row.value}/{row.total}</span>
                    </div>
                    <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${(row.value / row.total) * 100}%` }}
                        transition={{ duration: 0.6, ease: 'easeOut' }}
                        className={`h-full rounded-full ${row.color}`}
                      />
                    </div>
                  </div>
                ))}
              </div>
              <Link to="/services" className="flex items-center gap-1 text-xs font-medium text-brand-600 hover:text-brand-700 mt-5">
                View all services <ArrowRight className="w-3 h-3" />
              </Link>
            </Card>
          </>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {loading ? (
          <div className="lg:col-span-2"><ChartSkeleton /></div>
        ) : (
          <Card className="lg:col-span-2">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-sm font-semibold text-slate-800">Sales Breakdown</h3>
                <p className="text-xs text-slate-400 mt-0.5">Products vs services sold per month</p>
              </div>
            </div>
            <ResponsiveContainer width="100%" height={240}>
              <BarChart data={salesData} margin={{ left: -20, top: 5 }} barGap={4}>
                <CartesianGrid vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={{ borderRadius: 12, border: '1px solid #f1f5f9', fontSize: 12 }} />
                <Bar dataKey="products" fill="#254bc4" radius={[4, 4, 0, 0]} name="Products" />
                <Bar dataKey="services" fill="#7dd3fc" radius={[4, 4, 0, 0]} name="Services" />
              </BarChart>
            </ResponsiveContainer>
          </Card>
        )}

        {!loading && (
          <Card>
            <h3 className="text-sm font-semibold text-slate-800 mb-4">Recent Activity</h3>
            <div className="space-y-4">
              {recentActivities.slice(0, 6).map((a) => (
                <div key={a.id} className="flex items-start gap-3">
                  <span className={`w-2 h-2 rounded-full mt-1.5 shrink-0 ${a.avatarColor}`} />
                  <div>
                    <p className="text-xs text-slate-600 leading-snug">{a.message}</p>
                    <p className="text-[11px] text-slate-400 mt-0.5">{a.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        )}
      </div>

      {/* Tables */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <Card className="lg:col-span-2" noPadding>
          <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100">
            <h3 className="text-sm font-semibold text-slate-800">Recent Orders</h3>
            <Link to="/orders" className="text-xs font-medium text-brand-600 hover:text-brand-700 flex items-center gap-1">
              View all <ArrowRight className="w-3 h-3" />
            </Link>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-slate-100">
                  <th className="text-left px-5 py-2.5 font-medium text-slate-500 text-xs">Order</th>
                  <th className="text-left px-5 py-2.5 font-medium text-slate-500 text-xs">Customer</th>
                  <th className="text-left px-5 py-2.5 font-medium text-slate-500 text-xs">Amount</th>
                  <th className="text-left px-5 py-2.5 font-medium text-slate-500 text-xs">Status</th>
                </tr>
              </thead>
              <tbody>
                {orders.slice(0, 6).map((o) => (
                  <tr key={o.id} className="border-b border-slate-50 last:border-0 hover:bg-slate-50/60">
                    <td className="px-5 py-3 text-xs font-medium text-slate-700">{o.id}</td>
                    <td className="px-5 py-3 text-xs text-slate-600">{o.customer}</td>
                    <td className="px-5 py-3 text-xs text-slate-700 font-medium">{formatCurrency(o.amount)}</td>
                    <td className="px-5 py-3">
                      <Badge color={orderStatusColor[o.status]}>{o.status}</Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>

        <Card noPadding>
          <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100">
            <h3 className="text-sm font-semibold text-slate-800">Top Selling Products</h3>
          </div>
          <div className="p-3 space-y-1">
            {topProducts.map((p, i) => (
              <div key={p.id} className="flex items-center gap-3 px-2 py-2 rounded-lg hover:bg-slate-50">
                <div
                  className="w-9 h-9 rounded-lg flex items-center justify-center text-xs font-bold text-slate-500 shrink-0"
                  style={{ backgroundColor: p.image }}
                >
                  {i + 1}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-medium text-slate-700 truncate">{p.name}</p>
                  <p className="text-[11px] text-slate-400">{p.sold} sold</p>
                </div>
                <p className="text-xs font-semibold text-slate-700">{formatCurrency(p.price)}</p>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  )
}
