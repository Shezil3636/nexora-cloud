import { useState } from 'react'
import { Building2, User, Bell, Palette, Globe, Boxes } from 'lucide-react'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Avatar } from '@/components/ui/Avatar'
import { cn } from '@/utils/cn'

const tabs = [
  { key: 'company', label: 'Company Profile', icon: Building2 },
  { key: 'profile', label: 'User Profile', icon: User },
  { key: 'notifications', label: 'Notifications', icon: Bell },
  { key: 'appearance', label: 'Appearance', icon: Palette },
  { key: 'language', label: 'Language & Region', icon: Globe },
]

export default function Settings() {
  const [active, setActive] = useState('company')
  const [notifSettings, setNotifSettings] = useState({
    orderUpdates: true,
    newCustomers: true,
    lowStock: true,
    weeklyDigest: false,
    marketing: false,
  })

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Settings</h1>
        <p className="text-sm text-slate-500 mt-1">Manage your company, profile, and application preferences.</p>
      </div>

      <div className="flex flex-col lg:flex-row gap-5">
        {/* Tabs */}
        <div className="lg:w-64 shrink-0">
          <Card noPadding className="p-2">
            {tabs.map((tab) => (
              <button
                key={tab.key}
                onClick={() => setActive(tab.key)}
                className={cn(
                  'w-full flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors text-left',
                  active === tab.key ? 'bg-brand-50 text-brand-700' : 'text-slate-500 hover:bg-slate-50'
                )}
              >
                <tab.icon className="w-4 h-4" />
                {tab.label}
              </button>
            ))}
          </Card>
        </div>

        {/* Content */}
        <div className="flex-1">
          {active === 'company' && (
            <Card>
              <div className="flex items-center gap-4 mb-6 pb-6 border-b border-slate-100">
                <div className="w-16 h-16 rounded-2xl bg-brand-600 flex items-center justify-center">
                  <Boxes className="w-8 h-8 text-white" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-slate-800">Nexora Technologies</p>
                  <p className="text-xs text-slate-400">Logo shown across the app</p>
                </div>
                <Button variant="secondary" size="sm" className="ml-auto">Change Logo</Button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Field label="Company Name" defaultValue="Nexora Technologies" />
                <Field label="Product Name" defaultValue="Nexora ERP" />
                <Field label="Tagline" defaultValue="One Platform. Every Business." className="sm:col-span-2" />
                <Field label="Business Email" defaultValue="contact@nexoratech.com" />
                <Field label="Phone" defaultValue="+1 (415) 555-0199" />
                <Field label="Industry" defaultValue="Software & IT Services" />
                <Field label="Website" defaultValue="www.nexoratech.com" />
              </div>
              <div className="flex justify-end mt-6 pt-6 border-t border-slate-100">
                <Button>Save Changes</Button>
              </div>
            </Card>
          )}

          {active === 'profile' && (
            <Card>
              <div className="flex items-center gap-4 mb-6 pb-6 border-b border-slate-100">
                <Avatar name="Shezil Ahmed" size="lg" />
                <div>
                  <p className="text-sm font-semibold text-slate-800">Shezil Ahmed</p>
                  <p className="text-xs text-slate-400">Administrator</p>
                </div>
                <Button variant="secondary" size="sm" className="ml-auto">Change Photo</Button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Field label="Full Name" defaultValue="Shezil Ahmed" />
                <Field label="Role" defaultValue="Administrator" />
                <Field label="Email" defaultValue="shezil@nexoratech.com" />
                <Field label="Phone" defaultValue="+1 (415) 555-0142" />
              </div>
              <div className="flex justify-end mt-6 pt-6 border-t border-slate-100">
                <Button>Save Changes</Button>
              </div>
            </Card>
          )}

          {active === 'notifications' && (
            <Card>
              <h3 className="text-sm font-semibold text-slate-800 mb-1">Notification Preferences</h3>
              <p className="text-xs text-slate-400 mb-5">Choose what you want to be notified about.</p>
              <div className="space-y-1">
                {[
                  { key: 'orderUpdates', label: 'Order Updates', desc: 'Get notified when order status changes' },
                  { key: 'newCustomers', label: 'New Customers', desc: 'Alert when a new customer or lead is added' },
                  { key: 'lowStock', label: 'Low Stock Alerts', desc: 'Notify when product stock runs low' },
                  { key: 'weeklyDigest', label: 'Weekly Digest', desc: 'A summary email every Monday morning' },
                  { key: 'marketing', label: 'Product Updates', desc: 'News about new Nexora ERP features' },
                ].map((item) => (
                  <div key={item.key} className="flex items-center justify-between py-3 border-b border-slate-50 last:border-0">
                    <div>
                      <p className="text-sm font-medium text-slate-700">{item.label}</p>
                      <p className="text-xs text-slate-400">{item.desc}</p>
                    </div>
                    <Toggle
                      checked={notifSettings[item.key as keyof typeof notifSettings]}
                      onChange={(v) => setNotifSettings((s) => ({ ...s, [item.key]: v }))}
                    />
                  </div>
                ))}
              </div>
            </Card>
          )}

          {active === 'appearance' && (
            <Card>
              <h3 className="text-sm font-semibold text-slate-800 mb-1">Appearance</h3>
              <p className="text-xs text-slate-400 mb-5">Customize how Nexora ERP looks for you.</p>
              <div className="grid grid-cols-2 gap-4">
                <div className="border-2 border-brand-500 rounded-xl p-4 cursor-pointer">
                  <div className="h-16 rounded-lg bg-white border border-slate-200 mb-3" />
                  <p className="text-sm font-medium text-slate-700 text-center">Light</p>
                </div>
                <div className="border-2 border-slate-200 rounded-xl p-4 cursor-pointer opacity-50">
                  <div className="h-16 rounded-lg bg-slate-800 mb-3" />
                  <p className="text-sm font-medium text-slate-700 text-center">Dark (coming soon)</p>
                </div>
              </div>
            </Card>
          )}

          {active === 'language' && (
            <Card>
              <h3 className="text-sm font-semibold text-slate-800 mb-1">Language & Region</h3>
              <p className="text-xs text-slate-400 mb-5">Set your preferred language and regional format.</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-slate-600 mb-1.5">Language</label>
                  <select className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-brand-200 focus:border-brand-400">
                    <option>English (United States)</option>
                    <option>English (United Kingdom)</option>
                    <option>Hindi</option>
                    <option>Arabic</option>
                    <option>Spanish</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-600 mb-1.5">Timezone</label>
                  <select className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-brand-200 focus:border-brand-400">
                    <option>(GMT-05:00) Eastern Time</option>
                    <option>(GMT+00:00) London</option>
                    <option>(GMT+05:30) Chennai, India</option>
                    <option>(GMT+04:00) Dubai</option>
                  </select>
                </div>
              </div>
              <div className="flex justify-end mt-6 pt-6 border-t border-slate-100">
                <Button>Save Changes</Button>
              </div>
            </Card>
          )}
        </div>
      </div>
    </div>
  )
}

function Field({ label, defaultValue, className }: { label: string; defaultValue: string; className?: string }) {
  return (
    <div className={className}>
      <label className="block text-xs font-medium text-slate-600 mb-1.5">{label}</label>
      <input
        defaultValue={defaultValue}
        className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-brand-200 focus:border-brand-400"
      />
    </div>
  )
}

function Toggle({ checked, onChange }: { checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <button
      onClick={() => onChange(!checked)}
      className={cn(
        'w-10 h-6 rounded-full relative transition-colors shrink-0',
        checked ? 'bg-brand-600' : 'bg-slate-200'
      )}
    >
      <span
        className={cn(
          'absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-white shadow transition-transform',
          checked && 'translate-x-4'
        )}
      />
    </button>
  )
}
