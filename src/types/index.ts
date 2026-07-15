export type CustomerStatus = 'Active' | 'Inactive' | 'Lead'

export interface Customer {
  id: string
  name: string
  company: string
  email: string
  phone: string
  status: CustomerStatus
  lastContact: string
  avatarColor: string
  totalOrders: number
  totalSpent: number
}

export type ProductStatus = 'In Stock' | 'Low Stock' | 'Out of Stock'

export interface Product {
  id: string
  name: string
  category: string
  stock: number
  price: number
  status: ProductStatus
  image: string
  sku: string
  sold: number
}

export type ServiceStatus = 'Ongoing' | 'Completed' | 'On Hold' | 'Not Started'

export interface Service {
  id: string
  name: string
  price: number
  assignedEmployee: string
  employeeAvatarColor: string
  progress: number
  status: ServiceStatus
  client: string
  deadline: string
  category: string
}

export type OrderStatus = 'Pending' | 'Processing' | 'Completed' | 'Cancelled'

export interface Order {
  id: string
  customer: string
  item: string
  type: 'Product' | 'Service'
  amount: number
  status: OrderStatus
  date: string
}

export interface Employee {
  id: string
  name: string
  department: string
  position: string
  email: string
  phone: string
  avatarColor: string
  joinDate: string
  status: 'Active' | 'On Leave'
}

export interface RevenuePoint {
  month: string
  revenue: number
  target: number
}

export interface SalesPoint {
  month: string
  products: number
  services: number
}

export interface Activity {
  id: string
  type: 'order' | 'customer' | 'employee' | 'service' | 'payment'
  message: string
  time: string
  avatarColor: string
}
