import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Check, X } from 'lucide-react'

const plans = [
  { id: 'community', name: 'Community', price: 'Free', requests: '500/day', color: '#06B6D4' },
  { id: 'pro', name: 'Pro', price: '$99/mo', requests: '5,000/day', color: '#A855F7', current: true },
  { id: 'enterprise', name: 'Enterprise', price: '$499/mo', requests: '50,000/day', color: '#F97316' },
]

const features = [
  { name: 'Daily Requests', community: '500', pro: '5,000', enterprise: '50,000' },
  { name: 'IOC Feed', community: true, pro: true, enterprise: true },
  { name: 'Swarm Visualizer', community: true, pro: true, enterprise: true },
  { name: 'HITL Governance', community: false, pro: true, enterprise: true },
  { name: 'Defense Depth', community: false, pro: true, enterprise: true },
  { name: 'Agent Performance', community: 'Basic', pro: 'Full', enterprise: 'Full' },
  { name: 'Integrations', community: '0', pro: '2', enterprise: 'Unlimited' },
  { name: 'Neo4j Graphs', community: false, pro: false, enterprise: true },
  { name: 'Extended History', community: '7 days', pro: '30 days', enterprise: 'Unlimited' },
  { name: 'Priority Support', community: false, pro: 'Email', enterprise: '24/7' },
]

export function PricingPage() {
  return (
    <div className="p-6 space-y-8">
      <div className="text-center">
        <h1 className="text-3xl font-mono font-bold">Pricing</h1>
        <p className="text-muted-foreground mt-2">Choose the plan that fits your needs</p>
      </div>

      {/* Pricing Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {plans.map(plan => (
          <Card key={plan.id} className={`bg-card/50 border-border ${
            plan.current ? 'ring-2 ring-primary' : ''
          }`}>
            <CardHeader>
              <CardTitle className="text-xl" style={{ color: plan.color }}>
                {plan.name}
              </CardTitle>
              {plan.current && (
                <span className="text-xs bg-primary/20 text-primary px-2 py-1 rounded w-fit">
                  Current Plan
                </span>
              )}
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <span className="text-4xl font-bold">{plan.price}</span>
                <span className="text-muted-foreground">/month</span>
              </div>
              <div className="text-muted-foreground">{plan.requests}</div>
              <Button 
                className="w-full"
                variant={plan.current ? 'outline' : 'default'}
                style={!plan.current ? { backgroundColor: plan.color } : {}}
              >
                {plan.current ? 'Current Plan' : plan.id === 'enterprise' ? 'Contact Sales' : 'Get Started'}
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Feature Comparison */}
      <Card className="bg-card/50 border-border">
        <CardHeader>
          <CardTitle className="text-lg">Feature Comparison</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="text-left border-b border-border">
                  <th className="pb-3">Feature</th>
                  <th className="pb-3 text-center" style={{ color: '#06B6D4' }}>Community</th>
                  <th className="pb-3 text-center" style={{ color: '#A855F7' }}>Pro</th>
                  <th className="pb-3 text-center" style={{ color: '#F97316' }}>Enterprise</th>
                </tr>
              </thead>
              <tbody>
                {features.map(feature => (
                  <tr key={feature.name} className="border-b border-border/50">
                    <td className="py-3">{feature.name}</td>
                    <td className="py-3 text-center">
                      {typeof feature.community === 'boolean' ? (
                        feature.community ? <Check className="w-5 h-5 text-green-500 mx-auto" /> : <X className="w-5 h-5 text-muted-foreground mx-auto" />
                      ) : <span className="text-muted-foreground">{feature.community}</span>}
                    </td>
                    <td className="py-3 text-center">
                      {typeof feature.pro === 'boolean' ? (
                        feature.pro ? <Check className="w-5 h-5 text-green-500 mx-auto" /> : <X className="w-5 h-5 text-muted-foreground mx-auto" />
                      ) : <span className="text-muted-foreground">{feature.pro}</span>}
                    </td>
                    <td className="py-3 text-center">
                      {typeof feature.enterprise === 'boolean' ? (
                        feature.enterprise ? <Check className="w-5 h-5 text-green-500 mx-auto" /> : <X className="w-5 h-5 text-muted-foreground mx-auto" />
                      ) : <span className="text-muted-foreground">{feature.enterprise}</span>}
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