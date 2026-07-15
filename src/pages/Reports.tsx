import { useEffect, useState } from 'react'
import {
  AreaChart, Area, BarChart, Bar, LineChart, Line, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend,
} from 'recharts'
import { Card } from '@/components/ui/Card'
import { ChartSkeleton } from '@/components/ui/Skeleton'
import { formatCurrency, formatCompactCurrency } from '@/utils/format'
import { revenueData, salesData, customerGrowthData, orderVolumeData, categoryDistribution } from '@/data/analytics'

const pieColors = ['#254bc4', '#5b8def', '#7dd3fc', '#a5b4fc', '#cbd5e1']

export default function Reports() {
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 600)
    return () => clearTimeout(t)
  }, [])

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Reports</h1>
        <p className="text-sm text-slate-500 mt-1">Business performance across revenue, sales, orders, and customers.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {loading ? <ChartSkeleton /> : (
          <Card>
            <h3 className="text-sm font-semibold text-slate-800 mb-1">Revenue Trend</h3>
            <p className="text-xs text-slate-400 mb-4">Actual revenue against monthly target</p>
            <ResponsiveContainer width="100%" height={260}>
              <AreaChart data={revenueData} margin={{ left: -20, top: 5 }}>
                <defs>
                  <linearGradient id="repRevGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#254bc4" stopOpacity={0.25} />
                    <stop offset="100%" stopColor="#254bc4" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} tickFormatter={(v) => formatCompactCurrency(v)} />
                <Tooltip formatter={(v: number) => formatCurrency(v)} contentStyle={{ borderRadius: 12, border: '1px solid #f1f5f9', fontSize: 12 }} />
                <Area type="monotone" dataKey="revenue" stroke="#254bc4" strokeWidth={2.5} fill="url(#repRevGradient)" name="Revenue" />
              </AreaChart>
            </ResponsiveContainer>
          </Card>
        )}

        {loading ? <ChartSkeleton /> : (
          <Card>
            <h3 className="text-sm font-semibold text-slate-800 mb-1">Sales by Type</h3>
            <p className="text-xs text-slate-400 mb-4">Product vs service unit sales</p>
            <ResponsiveContainer width="100%" height={260}>
              <BarChart data={salesData} margin={{ left: -20, top: 5 }} barGap={4}>
                <CartesianGrid vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={{ borderRadius: 12, border: '1px solid #f1f5f9', fontSize: 12 }} />
                <Legend wrapperStyle={{ fontSize: 12 }} />
                <Bar dataKey="products" fill="#254bc4" radius={[4, 4, 0, 0]} name="Products" />
                <Bar dataKey="services" fill="#7dd3fc" radius={[4, 4, 0, 0]} name="Services" />
              </BarChart>
            </ResponsiveContainer>
          </Card>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {loading ? <ChartSkeleton /> : (
          <Card className="lg:col-span-2">
            <h3 className="text-sm font-semibold text-slate-800 mb-1">Monthly Orders</h3>
            <p className="text-xs text-slate-400 mb-4">Order volume trend across the year</p>
            <ResponsiveContainer width="100%" height={240}>
              <LineChart data={orderVolumeData} margin={{ left: -20, top: 5 }}>
                <CartesianGrid vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={{ borderRadius: 12, border: '1px solid #f1f5f9', fontSize: 12 }} />
                <Line type="monotone" dataKey="orders" stroke="#254bc4" strokeWidth={2.5} dot={{ r: 3, fill: '#254bc4' }} name="Orders" />
              </LineChart>
            </ResponsiveContainer>
          </Card>
        )}

        {loading ? <ChartSkeleton /> : (
          <Card>
            <h3 className="text-sm font-semibold text-slate-800 mb-1">Product Mix</h3>
            <p className="text-xs text-slate-400 mb-4">Sales share by category</p>
            <ResponsiveContainer width="100%" height={200}>
              <PieChart>
                <Pie data={categoryDistribution} dataKey="value" nameKey="name" innerRadius={45} outerRadius={75} paddingAngle={2}>
                  {categoryDistribution.map((_, i) => <Cell key={i} fill={pieColors[i % pieColors.length]} />)}
                </Pie>
                <Tooltip contentStyle={{ borderRadius: 12, border: '1px solid #f1f5f9', fontSize: 12 }} />
              </PieChart>
            </ResponsiveContainer>
            <div className="space-y-1.5 mt-2">
              {categoryDistribution.map((c, i) => (
                <div key={c.name} className="flex items-center justify-between text-xs">
                  <span className="flex items-center gap-1.5 text-slate-600">
                    <span className="w-2 h-2 rounded-full" style={{ backgroundColor: pieColors[i % pieColors.length] }} />
                    {c.name}
                  </span>
                  <span className="font-medium text-slate-700">{c.value}%</span>
                </div>
              ))}
            </div>
          </Card>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-1 gap-4">
        {loading ? <ChartSkeleton /> : (
          <Card>
            <h3 className="text-sm font-semibold text-slate-800 mb-1">Customer Growth</h3>
            <p className="text-xs text-slate-400 mb-4">Cumulative customer base over the year</p>
            <ResponsiveContainer width="100%" height={240}>
              <AreaChart data={customerGrowthData} margin={{ left: -20, top: 5 }}>
                <defs>
                  <linearGradient id="custGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#10b981" stopOpacity={0.2} />
                    <stop offset="100%" stopColor="#10b981" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={{ borderRadius: 12, border: '1px solid #f1f5f9', fontSize: 12 }} />
                <Area type="monotone" dataKey="customers" stroke="#10b981" strokeWidth={2.5} fill="url(#custGradient)" name="Customers" />
              </AreaChart>
            </ResponsiveContainer>
          </Card>
        )}
      </div>
    </div>
  )
}
