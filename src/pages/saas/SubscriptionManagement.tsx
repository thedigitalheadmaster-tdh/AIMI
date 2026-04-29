import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Check } from 'lucide-react'

type Tier = 'community' | 'pro' | 'enterprise'

const plans = [
  {
    id: 'community' as Tier,
    name: 'Community',
    price: 'Free',
    requests: '500/day',
    features: ['Basic dashboard', 'Mock data', 'Community support'],
    color: '#06B6D4',
  },
  {
    id: 'pro' as Tier,
    name: 'Pro',
    price: '$99/mo',
    requests: '5,000/day',
    features: ['Real-time updates', 'All views', 'Email support'],
    color: '#A855F7',
  },
  {
    id: 'enterprise' as Tier,
    name: 'Enterprise',
    price: '$499/mo',
    requests: '50,000/day',
    features: ['Full integrations', 'Neo4j graphs', 'Extended history', '24/7 support'],
    color: '#F97316',
  },
]

export function SubscriptionManagement() {
  const [currentTier] = useState<Tier>('pro')

  const currentPlan = plans.find(p => p.id === currentTier)

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-mono font-bold">Subscription Management</h1>
        <p className="text-muted-foreground">Manage your subscription plan</p>
      </div>

      <Card className="bg-primary/10 border-primary">
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Current Plan</p>
              <h2 className="text-2xl font-bold" style={{ color: currentPlan?.color }}>
                {currentPlan?.name}
              </h2>
              <p className="text-muted-foreground">{currentPlan?.requests}</p>
            </div>
            <div className="px-3 py-1 rounded bg-primary/20 text-primary text-sm font-mono">
              ACTIVE
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {plans.map(plan => {
          const currentIndex = plans.findIndex(p => p.id === currentTier)
          const planIndex = plans.findIndex(p => p.id === plan.id)
          const isUpgrade = planIndex > currentIndex

          return (
            <Card
              key={plan.id}
              className={`bg-card/50 border-border ${
                currentTier === plan.id ? 'ring-2 ring-primary' : ''
              }`}
            >
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span style={{ color: plan.color }}>{plan.name}</span>
                  {currentTier === plan.id && (
                    <span className="text-xs bg-primary/20 text-primary px-2 py-1 rounded">Current</span>
                  )}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <div className="text-3xl font-bold">{plan.price}</div>
                  <div className="text-sm text-muted-foreground">{plan.requests}</div>
                </div>
                <ul className="space-y-2">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-center gap-2 text-sm">
                      <Check className="w-4 h-4 text-green-500" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <Button
                  variant={currentTier === plan.id ? 'outline' : 'default'}
                  className="w-full"
                  onClick={() => console.log(`Switch to ${plan.name}`)}
                  disabled={currentTier === plan.id}
                >
                  {currentTier === plan.id
                    ? 'Current Plan'
                    : isUpgrade
                    ? 'Upgrade'
                    : 'Downgrade'}
                </Button>
              </CardContent>
            </Card>
          )
        })}
      </div>
    </div>
  )
}