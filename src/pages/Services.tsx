import { useMemo, useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Plus, Calendar, Building2 } from 'lucide-react'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { SearchBox } from '@/components/ui/SearchBox'
import { Select } from '@/components/ui/Select'
import { Badge, serviceStatusColor } from '@/components/ui/Badge'
import { Avatar } from '@/components/ui/Avatar'
import { CardGridSkeleton } from '@/components/ui/Skeleton'
import { services as allServices } from '@/data/services'
import { formatCurrency, formatDate } from '@/utils/format'

export default function Services() {
  const [search, setSearch] = useState('')
  const [status, setStatus] = useState('All')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 500)
    return () => clearTimeout(t)
  }, [])

  const filtered = useMemo(() => {
    return allServices.filter((s) => {
      const matchesSearch = s.name.toLowerCase().includes(search.toLowerCase()) || s.client.toLowerCase().includes(search.toLowerCase())
      const matchesStatus = status === 'All' || s.status === status
      return matchesSearch && matchesStatus
    })
  }, [search, status])

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Services</h1>
          <p className="text-sm text-slate-500 mt-1">{allServices.length} service engagements</p>
        </div>
        <Button icon={<Plus className="w-4 h-4" />}>Add Service</Button>
      </div>

      <Card noPadding className="p-4">
        <div className="flex flex-col sm:flex-row gap-3">
          <SearchBox value={search} onChange={setSearch} placeholder="Search by service or client..." className="flex-1" />
          <Select
            value={status}
            onChange={setStatus}
            options={[
              { label: 'All Statuses', value: 'All' },
              { label: 'Ongoing', value: 'Ongoing' },
              { label: 'Completed', value: 'Completed' },
              { label: 'On Hold', value: 'On Hold' },
              { label: 'Not Started', value: 'Not Started' },
            ]}
          />
        </div>
      </Card>

      {loading ? (
        <CardGridSkeleton count={6} />
      ) : filtered.length === 0 ? (
        <div className="py-20 text-center text-sm text-slate-400">No services match your search.</div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((s, i) => (
            <motion.div
              key={s.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25, delay: i * 0.03 }}
              whileHover={{ y: -3 }}
            >
              <Card className="h-full flex flex-col">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <p className="text-xs font-medium text-brand-600 mb-1">{s.category}</p>
                    <h3 className="text-sm font-semibold text-slate-800 leading-snug">{s.name}</h3>
                  </div>
                  <Badge color={serviceStatusColor[s.status]}>{s.status}</Badge>
                </div>

                <div className="space-y-2 mb-4 text-xs text-slate-500">
                  <p className="flex items-center gap-1.5"><Building2 className="w-3.5 h-3.5 text-slate-400" />{s.client}</p>
                  <p className="flex items-center gap-1.5"><Calendar className="w-3.5 h-3.5 text-slate-400" />Due {formatDate(s.deadline)}</p>
                </div>

                <div className="mb-4">
                  <div className="flex justify-between text-xs mb-1.5">
                    <span className="text-slate-500">Progress</span>
                    <span className="font-medium text-slate-700">{s.progress}%</span>
                  </div>
                  <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${s.progress}%` }}
                      transition={{ duration: 0.6 }}
                      className="h-full rounded-full bg-brand-500"
                    />
                  </div>
                </div>

                <div className="flex items-center justify-between mt-auto pt-3 border-t border-slate-100">
                  <div className="flex items-center gap-2">
                    <Avatar name={s.assignedEmployee} color={s.employeeAvatarColor} size="sm" />
                    <span className="text-xs text-slate-600 truncate max-w-[100px]">{s.assignedEmployee}</span>
                  </div>
                  <span className="text-sm font-bold text-slate-800">{formatCurrency(s.price)}</span>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  )
}
