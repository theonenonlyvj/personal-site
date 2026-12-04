import { screen, fireEvent } from '@testing-library/react'
import App from '../App'
import { renderWithRouter } from '../test-utils'
import { DAY_ZERO, STAFF, TIMELINE, daysSince } from '../data/ga2ramos'

test('day count starts at day zero and counts whole days', () => {
  expect(daysSince(DAY_ZERO, new Date(2026, 5, 7, 23, 59))).toBe(0)
  expect(daysSince(DAY_ZERO, new Date(2026, 11, 3, 9, 0))).toBe(179)
})

test('the Ga2RamOS page renders its thesis and says what it is', () => {
  renderWithRouter(<App />, { route: '/ga2ramos' })
  expect(screen.getByRole('heading', { level: 1, name: /rich people have staff/i })).toBeInTheDocument()
  expect(screen.getByRole('heading', { name: /what it is made of/i })).toBeInTheDocument()
  expect(screen.getByText(/is this just muse or a dot/i)).toBeInTheDocument()
})

test('picking a staff role shows that role', () => {
  renderWithRouter(<App />, { route: '/ga2ramos' })
  const shopping = STAFF.find(s => s.name === 'Shopping')!
  fireEvent.click(screen.getByRole('button', { name: /shopping/i }))
  expect(screen.getByText(shopping.what)).toBeInTheDocument()
})

test('breaking Claude moves every role to the other brand', () => {
  renderWithRouter(<App />, { route: '/ga2ramos' })
  fireEvent.click(screen.getByRole('button', { name: /claude.*click to break/i }))
  expect(screen.getAllByText(/← moved/)).toHaveLength(4)
  expect(screen.getAllByText('gpt-6.1-sol').length).toBeGreaterThanOrEqual(4)
})

test('the timeline is in date order and starts on June 7', () => {
  expect(TIMELINE[0][0]).toBe('Jun 7')
  const order = TIMELINE.map(([d]) => new Date(`${d} 2026`).getTime())
  expect([...order].sort((a, b) => a - b)).toEqual(order)
})

test('the home page card links to the page on this site', () => {
  renderWithRouter(<App />, { route: '/' })
  expect(screen.getByRole('link', { name: /see how it runs/i })).toHaveAttribute('href', '/ga2ramos')
})

test('product calls section lists dated decisions', () => {
  renderWithRouter(<App />, { route: '/ga2ramos' })
  expect(screen.getByRole('heading', { name: /eight decisions, with dates/i })).toBeInTheDocument()
  expect(screen.getByText(/cut a feature its user didn't want/i)).toBeInTheDocument()
})

test('impact section shows measured outcomes', () => {
  renderWithRouter(<App />, { route: '/ga2ramos' })
  expect(screen.getByRole('heading', { name: /what changed, counted from our chat history/i })).toBeInTheDocument()
  expect(screen.getAllByText('108 of 109').length).toBeGreaterThan(0)
})
