import { useMemo, useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Plus, Mail, Phone, Building } from 'lucide-react'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { SearchBox } from '@/components/ui/SearchBox'
import { Select } from '@/components/ui/Select'
import { Badge } from '@/components/ui/Badge'
import { Avatar } from '@/components/ui/Avatar'
import { CardGridSkeleton } from '@/components/ui/Skeleton'
import { employees as allEmployees, departmentList } from '@/data/employees'
import { formatDate } from '@/utils/format'

export default function Employees() {
  const [search, setSearch] = useState('')
  const [department, setDepartment] = useState('All')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 500)
    return () => clearTimeout(t)
  }, [])

  const filtered = useMemo(() => {
    return allEmployees.filter((e) => {
      const matchesSearch = e.name.toLowerCase().includes(search.toLowerCase()) || e.position.toLowerCase().includes(search.toLowerCase())
      const matchesDept = department === 'All' || e.department === department
      return matchesSearch && matchesDept
    })
  }, [search, department])

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Employees</h1>
          <p className="text-sm text-slate-500 mt-1">{allEmployees.length} team members across {departmentList.length} departments</p>
        </div>
        <Button icon={<Plus className="w-4 h-4" />}>Add Employee</Button>
      </div>

      <Card noPadding className="p-4">
        <div className="flex flex-col sm:flex-row gap-3">
          <SearchBox value={search} onChange={setSearch} placeholder="Search by name or position..." className="flex-1" />
          <Select
            value={department}
            onChange={setDepartment}
            options={[{ label: 'All Departments', value: 'All' }, ...departmentList.map((d) => ({ label: d, value: d }))]}
          />
        </div>
      </Card>

      {loading ? (
        <CardGridSkeleton count={8} />
      ) : filtered.length === 0 ? (
        <div className="py-20 text-center text-sm text-slate-400">No employees match your search.</div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {filtered.map((e, i) => (
            <motion.div
              key={e.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25, delay: i * 0.02 }}
              whileHover={{ y: -3 }}
            >
              <Card className="text-center">
                <div className="flex justify-end mb-1">
                  <Badge color={e.status === 'Active' ? 'green' : 'amber'} dot>{e.status}</Badge>
                </div>
                <div className="flex justify-center">
                  <Avatar name={e.name} color={e.avatarColor} size="lg" />
                </div>
                <h3 className="text-sm font-semibold text-slate-800 mt-3">{e.name}</h3>
                <p className="text-xs text-slate-500 mb-3">{e.position}</p>
                <div className="space-y-1.5 text-left border-t border-slate-100 pt-3">
                  <p className="text-xs text-slate-500 flex items-center gap-1.5 truncate"><Building className="w-3.5 h-3.5 text-slate-400 shrink-0" />{e.department}</p>
                  <p className="text-xs text-slate-500 flex items-center gap-1.5 truncate"><Mail className="w-3.5 h-3.5 text-slate-400 shrink-0" />{e.email}</p>
                  <p className="text-xs text-slate-500 flex items-center gap-1.5"><Phone className="w-3.5 h-3.5 text-slate-400 shrink-0" />{e.phone}</p>
                </div>
                <p className="text-[11px] text-slate-400 mt-3">Joined {formatDate(e.joinDate)}</p>
              </Card>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  )
}
