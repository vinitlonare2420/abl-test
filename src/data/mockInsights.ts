import type { Insight } from '../types/forecast'

export function getInsights(cropName: string, marketName: string, state: string): Insight[] {
  return [
    {
      id: 'summary',
      kind: 'summary',
      title: 'Market Summary',
      body: `${cropName} prices are showing upward momentum across selected ${state} markets, led by tighter arrivals in ${marketName}.`,
      tone: 'positive',
      timestamp: '2 hours ago',
    },
    {
      id: 'signal-arrivals',
      kind: 'signal',
      title: 'Arrivals declining',
      body: `Daily arrivals at ${marketName} are running below the 30-day average, tightening near-term supply.`,
      tone: 'positive',
      timestamp: '3 hours ago',
    },
    {
      id: 'signal-demand',
      kind: 'signal',
      title: 'Demand proxy increasing',
      body: 'Wholesale buyer activity indicators have picked up over the past week.',
      tone: 'positive',
      timestamp: '5 hours ago',
    },
    {
      id: 'signal-export',
      kind: 'signal',
      title: 'Export activity increasing',
      body: 'Outbound trade indicators suggest steady export demand for the crop this month.',
      tone: 'positive',
      timestamp: '6 hours ago',
    },
    {
      id: 'signal-rainfall',
      kind: 'signal',
      title: 'Rainfall expected',
      body: 'Regional forecasts point to rainfall in the coming days, which may briefly disrupt arrivals.',
      tone: 'neutral',
      timestamp: '8 hours ago',
    },
    {
      id: 'alert-price',
      kind: 'alert',
      title: `${marketName} prices increased 6.2% over the last 7 days`,
      body: 'This move outpaces the average weekly change seen over the past three months.',
      tone: 'positive',
      timestamp: '1 hour ago',
    },
    {
      id: 'alert-supply',
      kind: 'alert',
      title: 'Supply levels are below the 30-day average',
      body: 'Estimated arrivals remain tighter than usual, a factor supporting current price strength.',
      tone: 'neutral',
      timestamp: '4 hours ago',
    },
  ]
}
