import { Service, ServiceStatus } from '@/types'
import { employees } from './employees'
import { customers } from './customers'

const serviceCatalog = [
  { name: 'Website Development', category: 'Web' },
  { name: 'Mobile App Development', category: 'Mobile' },
  { name: 'Digital Marketing Campaign', category: 'Marketing' },
  { name: 'Cloud Migration', category: 'Infrastructure' },
  { name: 'ERP Implementation', category: 'Enterprise Software' },
  { name: 'UI/UX Redesign', category: 'Design' },
  { name: 'SEO Optimization', category: 'Marketing' },
  { name: 'Data Analytics Setup', category: 'Data' },
  { name: 'IT Infrastructure Audit', category: 'Infrastructure' },
  { name: 'E-commerce Platform Build', category: 'Web' },
  { name: 'API Integration Services', category: 'Engineering' },
  { name: 'Cybersecurity Assessment', category: 'Security' },
  { name: 'CRM Customization', category: 'Enterprise Software' },
  { name: 'Brand Identity Design', category: 'Design' },
  { name: 'Payroll System Setup', category: 'Enterprise Software' },
  { name: 'Social Media Management', category: 'Marketing' },
  { name: 'DevOps Pipeline Setup', category: 'Infrastructure' },
  { name: 'Legacy System Migration', category: 'Engineering' },
  { name: 'Customer Support Portal', category: 'Web' },
  { name: 'Business Intelligence Dashboard', category: 'Data' },
]

const statuses: ServiceStatus[] = ['Ongoing', 'Completed', 'On Hold', 'Not Started']

function seededRandom(seed: number) {
  let s = seed
  return () => {
    s = (s * 9301 + 49297) % 233280
    return s / 233280
  }
}

function daysFromNow(n: number): string {
  const d = new Date()
  d.setDate(d.getDate() + n)
  return d.toISOString()
}

export const services: Service[] = serviceCatalog.map((s, i) => {
  const rand = seededRandom(i + 701)
  const emp = employees[Math.floor(rand() * employees.length)]
  const client = customers[Math.floor(rand() * customers.length)]
  const status = statuses[Math.floor(rand() * statuses.length)]
  const progress = status === 'Completed' ? 100 : status === 'Not Started' ? 0 : Math.floor(rand() * 85) + 5

  return {
    id: `SRV-${String(4000 + i)}`,
    name: s.name,
    category: s.category,
    price: Math.floor(rand() * 45000) + 2500,
    assignedEmployee: emp.name,
    employeeAvatarColor: emp.avatarColor,
    progress,
    status,
    client: client.company,
    deadline: daysFromNow(Math.floor(rand() * 90) - 10),
  }
})
