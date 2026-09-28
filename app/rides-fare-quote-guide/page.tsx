import type { Metadata } from 'next'
import {
  Accepted,
  Adjustments,
  Components,
  Concepts,
  Definitions,
  Lifecycle,
  Pricing,
  Questions,
  Ready,
  Receipt,
} from '@/components/rides-fare-quote-guide'

export const metadata: Metadata = {
  title: 'Ride Fare Quote Guide | Zoiko Rides',
  description:
    'Learn how ride fares and quotes work with Zoiko Rides. Understand pricing, fare calculations, quotes, currency, availability, and what affects ride prices.',
};

export default function Page() {
  return (
    <main>
      <Pricing />
      <Concepts />
      <Components />
      <Lifecycle />
      <Accepted />
      <Adjustments />
      <Definitions />
      <Receipt />
      <Questions />
      <Ready />
    </main>
  )
}