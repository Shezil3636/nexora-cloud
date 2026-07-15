import { useMemo, useState, useEffect } from 'react'
import { Plus } from 'lucide-react'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { SearchBox } from '@/components/ui/SearchBox'
import { Select } from '@/components/ui/Select'
import { Table, Column } from '@/components/ui/Table'
import { Badge, orderStatusColor } from '@/components/ui/Badge'
import { TableRowSkeleton } from '@/components/ui/Skeleton'
import { orders as allOrders } from '@/data/orders'
import { Order } from '@/types'
import { formatCurrency, formatDate } from '@/utils/format'

export default function Orders() {
  const [search, setSearch] = useState('')
  const [status, setStatus] = useState('All')
  const [type, setType] = useState('All')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 500)
    return () => clearTimeout(t)
  }, [])

  const filtered = useMemo(() => {
    return allOrders.filter((o) => {
      const matchesSearch = o.customer.toLowerCase().includes(search.toLowerCase()) || o.id.toLowerCase().includes(search.toLowerCase()) || o.item.toLowerCase().includes(search.toLowerCase())
      const matchesStatus = status === 'All' || o.status === status
      const matchesType = type === 'All' || o.type === type
      return matchesSearch && matchesStatus && matchesType
    })
  }, [search, status, type])

  const columns: Column<Order>[] = [
    { key: 'id', header: 'Order ID', render: (o) => <span className="text-sm font-semibold text-slate-800">{o.id}</span> },
    { key: 'customer', header: 'Customer', render: (o) => <span className="text-sm text-slate-700">{o.customer}</span> },
    {
      key: 'item',
      header: 'Product/Service',
      render: (o) => (
        <div>
          <p className="text-sm text-slate-700">{o.item}</p>
          <Badge color={o.type === 'Product' ? 'blue' : 'violet'} className="mt-1">{o.type}</Badge>
        </div>
      ),
    },
    { key: 'amount', header: 'Amount', render: (o) => <span className="text-sm font-medium text-slate-700">{formatCurrency(o.amount)}</span> },
    { key: 'status', header: 'Status', render: (o) => <Badge color={orderStatusColor[o.status]} dot>{o.status}</Badge> },
    { key: 'date', header: 'Date', render: (o) => <span className="text-xs text-slate-500">{formatDate(o.date)}</span> },
  ]

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Orders</h1>
          <p className="text-sm text-slate-500 mt-1">{allOrders.length} total orders</p>
        </div>
        <Button icon={<Plus className="w-4 h-4" />}>New Order</Button>
      </div>

      <Card noPadding>
        <div className="flex flex-col sm:flex-row gap-3 p-4 border-b border-slate-100">
          <SearchBox value={search} onChange={setSearch} placeholder="Search by order ID, customer, or item..." className="flex-1" />
          <div className="flex gap-3">
            <Select
              value={type}
              onChange={setType}
              options={[
                { label: 'All Types', value: 'All' },
                { label: 'Product', value: 'Product' },
                { label: 'Service', value: 'Service' },
              ]}
            />
            <Select
              value={status}
              onChange={setStatus}
              options={[
                { label: 'All Statuses', value: 'All' },
                { label: 'Pending', value: 'Pending' },
                { label: 'Processing', value: 'Processing' },
                { label: 'Completed', value: 'Completed' },
                { label: 'Cancelled', value: 'Cancelled' },
              ]}
            />
          </div>
        </div>

        {loading ? (
          <table className="w-full">
            <tbody>
              {Array.from({ length: 6 }).map((_, i) => <TableRowSkeleton key={i} columns={6} />)}
            </tbody>
          </table>
        ) : (
          <Table columns={columns} data={filtered} keyExtractor={(o) => o.id} emptyMessage="No orders match your filters." />
        )}
      </Card>
    </div>
  )
}
