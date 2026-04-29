import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { CreditCard, Download, CheckCircle } from 'lucide-react'

const invoices = [
  { id: 'INV-2026-0428', date: '2026-04-28', amount: '$99.00', status: 'Paid' },
  { id: 'INV-2026-0328', date: '2026-03-28', amount: '$99.00', status: 'Paid' },
  { id: 'INV-2026-0228', date: '2026-02-28', amount: '$99.00', status: 'Paid' },
  { id: 'INV-2026-0128', date: '2026-01-28', amount: '$99.00', status: 'Paid' },
  { id: 'INV-2025-1228', date: '2025-12-28', amount: '$99.00', status: 'Paid' },
]

export function BillingInvoices() {
  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-mono font-bold">Billing & Invoices</h1>
        <p className="text-muted-foreground">Manage your billing and view invoices</p>
      </div>

      <Card className="bg-card/50 border-border">
        <CardHeader>
          <CardTitle className="text-sm">Payment Method</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center gap-3">
            <div className="w-12 h-8 bg-gradient-to-r from-blue-600 to-blue-800 rounded flex items-center justify-center">
              <CreditCard className="w-5 h-5 text-white" />
            </div>
            <div>
              <div className="font-medium">Visa ending in 4242</div>
              <div className="text-sm text-muted-foreground">Expires 12/2027</div>
            </div>
          </div>
          <Button variant="outline" className="mt-4">Update Payment Method</Button>
        </CardContent>
      </Card>

      <Card className="bg-card/50 border-border">
        <CardHeader>
          <CardTitle className="text-sm">Current Subscription</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between">
            <div>
              <div className="text-lg font-semibold">Pro Plan</div>
              <div className="text-muted-foreground">$99/month • Billed monthly</div>
            </div>
            <div className="text-right">
              <div className="text-2xl font-bold">$99.00</div>
              <div className="text-sm text-muted-foreground">Next billing: May 28, 2026</div>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="bg-card/50 border-border">
        <CardHeader>
          <CardTitle className="text-sm">Invoice History</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="text-left text-sm text-muted-foreground border-b border-border">
                  <th className="pb-3">Date</th>
                  <th className="pb-3">Invoice</th>
                  <th className="pb-3">Amount</th>
                  <th className="pb-3">Status</th>
                  <th className="pb-3">Action</th>
                </tr>
              </thead>
              <tbody>
                {invoices.map(invoice => (
                  <tr key={invoice.id} className="border-b border-border/50">
                    <td className="py-3">{invoice.date}</td>
                    <td className="py-3 font-mono text-sm">{invoice.id}</td>
                    <td className="py-3">{invoice.amount}</td>
                    <td className="py-3">
                      <span className="flex items-center gap-1 text-green-500 text-sm">
                        <CheckCircle className="w-3 h-3" />
                        {invoice.status}
                      </span>
                    </td>
                    <td className="py-3">
                      <Button variant="ghost" size="sm">
                        <Download className="w-4 h-4" />
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}