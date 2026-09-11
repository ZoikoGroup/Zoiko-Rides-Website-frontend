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