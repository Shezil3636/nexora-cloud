import { useMemo, useState, useEffect } from 'react'
import { Plus, Mail, Phone } from 'lucide-react'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { SearchBox } from '@/components/ui/SearchBox'
import { Select } from '@/components/ui/Select'
import { Table, Column } from '@/components/ui/Table'
import { Badge, customerStatusColor } from '@/components/ui/Badge'
import { Avatar } from '@/components/ui/Avatar'
import { Modal } from '@/components/ui/Modal'
import { TableRowSkeleton } from '@/components/ui/Skeleton'
import { customers as allCustomers } from '@/data/customers'
import { Customer } from '@/types'
import { formatDate, formatCurrency } from '@/utils/format'

export default function CRM() {
  const [search, setSearch] = useState('')
  const [status, setStatus] = useState('All')
  const [modalOpen, setModalOpen] = useState(false)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 500)
    return () => clearTimeout(t)
  }, [])

  const filtered = useMemo(() => {
    return allCustomers.filter((c) => {
      const matchesSearch =
        c.name.toLowerCase().includes(search.toLowerCase()) ||
        c.company.toLowerCase().includes(search.toLowerCase()) ||
        c.email.toLowerCase().includes(search.toLowerCase())
      const matchesStatus = status === 'All' || c.status === status
      return matchesSearch && matchesStatus
    })
  }, [search, status])

  const columns: Column<Customer>[] = [
    {
      key: 'name',
      header: 'Customer',
      render: (c) => (
        <div className="flex items-center gap-3">
          <Avatar name={c.name} color={c.avatarColor} size="sm" />
          <div>
            <p className="text-sm font-medium text-slate-800">{c.name}</p>
            <p className="text-xs text-slate-400">{c.id}</p>
          </div>
        </div>
      ),
    },
    { key: 'company', header: 'Company', render: (c) => <span className="text-sm text-slate-600">{c.company}</span> },
    {
      key: 'contact',
      header: 'Contact',
      render: (c) => (
        <div className="space-y-0.5">
          <p className="text-xs text-slate-600 flex items-center gap-1.5"><Mail className="w-3 h-3 text-slate-400" />{c.email}</p>
          <p className="text-xs text-slate-500 flex items-center gap-1.5"><Phone className="w-3 h-3 text-slate-400" />{c.phone}</p>
        </div>
      ),
    },
    {
      key: 'status',
      header: 'Status',
      render: (c) => <Badge color={customerStatusColor[c.status]} dot>{c.status}</Badge>,
    },
    { key: 'lastContact', header: 'Last Contact', render: (c) => <span className="text-xs text-slate-500">{formatDate(c.lastContact)}</span> },
    { key: 'spent', header: 'Total Spent', render: (c) => <span className="text-sm font-medium text-slate-700">{formatCurrency(c.totalSpent)}</span> },
  ]

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">CRM</h1>
          <p className="text-sm text-slate-500 mt-1">{allCustomers.length} customers across all segments</p>
        </div>
        <Button icon={<Plus className="w-4 h-4" />} onClick={() => setModalOpen(true)}>
          Add Customer
        </Button>
      </div>

      <Card noPadding>
        <div className="flex flex-col sm:flex-row gap-3 p-4 border-b border-slate-100">
          <SearchBox value={search} onChange={setSearch} placeholder="Search by name, company, or email..." className="flex-1" />
          <Select
            value={status}
            onChange={setStatus}
            options={[
              { label: 'All Statuses', value: 'All' },
              { label: 'Active', value: 'Active' },
              { label: 'Inactive', value: 'Inactive' },
              { label: 'Lead', value: 'Lead' },
            ]}
          />
        </div>

        {loading ? (
          <table className="w-full">
            <tbody>
              {Array.from({ length: 6 }).map((_, i) => <TableRowSkeleton key={i} columns={6} />)}
            </tbody>
          </table>
        ) : (
          <Table columns={columns} data={filtered} keyExtractor={(c) => c.id} emptyMessage="No customers match your search." />
        )}
      </Card>

      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title="Add New Customer"
        footer={
          <>
            <Button variant="secondary" onClick={() => setModalOpen(false)}>Cancel</Button>
            <Button onClick={() => setModalOpen(false)}>Save Customer</Button>
          </>
        }
      >
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1.5">Full Name</label>
              <input className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-brand-200 focus:border-brand-400" placeholder="e.g. Amara Singh" />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1.5">Company</label>
              <input className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-brand-200 focus:border-brand-400" placeholder="e.g. Bluewave Retail" />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1.5">Email</label>
              <input className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-brand-200 focus:border-brand-400" placeholder="name@company.com" />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1.5">Phone</label>
              <input className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-brand-200 focus:border-brand-400" placeholder="+1 (555) 000-0000" />
            </div>
          </div>
          <p className="text-xs text-slate-400">This is a demo form — no data is actually saved.</p>
        </div>
      </Modal>
    </div>
  )
}
