import { useMemo, useState, useEffect } from 'react'
import { Plus } from 'lucide-react'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { SearchBox } from '@/components/ui/SearchBox'
import { Select } from '@/components/ui/Select'
import { Table, Column } from '@/components/ui/Table'
import { Badge, productStatusColor } from '@/components/ui/Badge'
import { Modal } from '@/components/ui/Modal'
import { TableRowSkeleton } from '@/components/ui/Skeleton'
import { products as allProducts, productCategories } from '@/data/products'
import { Product } from '@/types'
import { formatCurrency } from '@/utils/format'

export default function Products() {
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('All')
  const [status, setStatus] = useState('All')
  const [modalOpen, setModalOpen] = useState(false)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 500)
    return () => clearTimeout(t)
  }, [])

  const filtered = useMemo(() => {
    return allProducts.filter((p) => {
      const matchesSearch = p.name.toLowerCase().includes(search.toLowerCase()) || p.sku.toLowerCase().includes(search.toLowerCase())
      const matchesCategory = category === 'All' || p.category === category
      const matchesStatus = status === 'All' || p.status === status
      return matchesSearch && matchesCategory && matchesStatus
    })
  }, [search, category, status])

  const columns: Column<Product>[] = [
    {
      key: 'image',
      header: 'Image',
      render: (p) => (
        <div className="w-10 h-10 rounded-lg" style={{ backgroundColor: p.image }} />
      ),
      className: 'w-14',
    },
    {
      key: 'name',
      header: 'Product Name',
      render: (p) => (
        <div>
          <p className="text-sm font-medium text-slate-800">{p.name}</p>
          <p className="text-xs text-slate-400">{p.sku}</p>
        </div>
      ),
    },
    { key: 'category', header: 'Category', render: (p) => <span className="text-sm text-slate-600">{p.category}</span> },
    { key: 'stock', header: 'Stock', render: (p) => <span className="text-sm text-slate-700 font-medium">{p.stock} units</span> },
    { key: 'price', header: 'Price', render: (p) => <span className="text-sm font-medium text-slate-700">{formatCurrency(p.price)}</span> },
    { key: 'status', header: 'Status', render: (p) => <Badge color={productStatusColor[p.status]} dot>{p.status}</Badge> },
  ]

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Products</h1>
          <p className="text-sm text-slate-500 mt-1">{allProducts.length} products in your catalog</p>
        </div>
        <Button icon={<Plus className="w-4 h-4" />} onClick={() => setModalOpen(true)}>
          Add Product
        </Button>
      </div>

      <Card noPadding>
        <div className="flex flex-col sm:flex-row gap-3 p-4 border-b border-slate-100">
          <SearchBox value={search} onChange={setSearch} placeholder="Search by name or SKU..." className="flex-1" />
          <div className="flex gap-3">
            <Select
              value={category}
              onChange={setCategory}
              options={[{ label: 'All Categories', value: 'All' }, ...productCategories.map((c) => ({ label: c, value: c }))]}
            />
            <Select
              value={status}
              onChange={setStatus}
              options={[
                { label: 'All Statuses', value: 'All' },
                { label: 'In Stock', value: 'In Stock' },
                { label: 'Low Stock', value: 'Low Stock' },
                { label: 'Out of Stock', value: 'Out of Stock' },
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
          <Table columns={columns} data={filtered} keyExtractor={(p) => p.id} emptyMessage="No products match your filters." />
        )}
      </Card>

      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title="Add New Product"
        footer={
          <>
            <Button variant="secondary" onClick={() => setModalOpen(false)}>Cancel</Button>
            <Button onClick={() => setModalOpen(false)}>Save Product</Button>
          </>
        }
      >
        <div className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1.5">Product Name</label>
            <input className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-brand-200 focus:border-brand-400" placeholder="e.g. Wireless Keyboard" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1.5">Category</label>
              <select className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-brand-200 focus:border-brand-400">
                {productCategories.map((c) => <option key={c}>{c}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1.5">Price ($)</label>
              <input type="number" className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-brand-200 focus:border-brand-400" placeholder="0.00" />
            </div>
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1.5">Initial Stock</label>
            <input type="number" className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-brand-200 focus:border-brand-400" placeholder="0" />
          </div>
          <p className="text-xs text-slate-400">This is a demo form — no data is actually saved.</p>
        </div>
      </Modal>
    </div>
  )
}
