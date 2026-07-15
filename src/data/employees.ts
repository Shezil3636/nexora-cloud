import { Employee } from '@/types'

const names = [
  'Arjun Mehta', 'Sarah Collins', 'David Kim', 'Priya Raman', 'Michael Torres',
  'Emily Zhang', 'Rahul Verma', 'Jessica Adams', 'Kevin Brooks', 'Ananya Iyer',
  'Chris Patterson', 'Laura Bennett', 'Sanjay Gupta', 'Rachel Diaz', 'Tom Hughes',
  'Neha Kapoor', 'Brian Foster', 'Megan Ross', 'Vikram Rao', 'Alicia Moore',
  'Jordan Lee', 'Divya Nair', 'Steven Clarke', 'Hannah Price', 'Karan Malhotra',
  'Grace Coleman', 'Andrew Simmons', 'Pooja Shah', 'Eric Watson', 'Natasha Fox',
]

const departments = ['Sales', 'Engineering', 'Marketing', 'Human Resources', 'Finance', 'Customer Support', 'Operations', 'IT']

const positions: Record<string, string[]> = {
  Sales: ['Sales Executive', 'Sales Manager', 'Account Manager', 'Business Development Lead'],
  Engineering: ['Frontend Developer', 'Backend Developer', 'DevOps Engineer', 'QA Engineer', 'Engineering Lead'],
  Marketing: ['Marketing Specialist', 'Content Strategist', 'SEO Analyst', 'Marketing Manager'],
  'Human Resources': ['HR Executive', 'Talent Acquisition Lead', 'HR Manager'],
  Finance: ['Financial Analyst', 'Accountant', 'Finance Manager'],
  'Customer Support': ['Support Specialist', 'Customer Success Manager', 'Support Team Lead'],
  Operations: ['Operations Analyst', 'Operations Manager', 'Logistics Coordinator'],
  IT: ['IT Support Specialist', 'System Administrator', 'Network Engineer'],
}

const colors = ['bg-brand-500', 'bg-emerald-500', 'bg-amber-500', 'bg-rose-500', 'bg-violet-500', 'bg-cyan-500', 'bg-orange-500', 'bg-teal-500']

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

export const employees: Employee[] = Array.from({ length: 30 }, (_, i) => {
  const rand = seededRandom(i + 501)
  const name = names[i]
  const department = departments[i % departments.length]
  const posList = positions[department]
  const position = posList[Math.floor(rand() * posList.length)]
  const emailName = name.toLowerCase().replace(' ', '.')

  return {
    id: `EMP-${String(3000 + i)}`,
    name,
    department,
    position,
    email: `${emailName}@nexoratech.com`,
    phone: `+1 (${300 + (i % 6) * 13}) ${200 + i * 4}-${2000 + i * 11}`,
    avatarColor: colors[i % colors.length],
    joinDate: daysAgo(Math.floor(rand() * 1000) + 60),
    status: rand() > 0.9 ? 'On Leave' : 'Active',
  }
})

export const departmentList = departments
