import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { JourneyStage } from '../../components/JourneyStage'

describe('JourneyStage', () => {
  const mockProps = {
    stage: 'Awareness',
    doing: 'Searching for restaurant online',
    thinking: 'I need to book somewhere nice',
    saying: 'Let me check Little Lemon\'s website',
    feeling: 'Motivated, slightly pressured',
    opportunities: 'Clear CTA for reservations',
    color: 'bg-blue-50',
  }

  it('renders the stage name', () => {
    render(<JourneyStage {...mockProps} />)
    expect(screen.getByText('Awareness')).toBeInTheDocument()
  })

  it('displays all journey fields', () => {
    render(<JourneyStage {...mockProps} />)
    
    expect(screen.getByText('Searching for restaurant online')).toBeInTheDocument()
    expect(screen.getByText('I need to book somewhere nice')).toBeInTheDocument()
    expect(screen.getByText('"Let me check Little Lemon\'s website"')).toBeInTheDocument()
    expect(screen.getByText('Motivated, slightly pressured')).toBeInTheDocument()
    expect(screen.getByText('Clear CTA for reservations')).toBeInTheDocument()
  })

  it('applies the correct color class', () => {
    const { container } = render(<JourneyStage {...mockProps} />)
    const header = container.querySelector('[class*="bg-blue-50"]')
    expect(header).toBeInTheDocument()
  })

  it('renders section labels', () => {
    render(<JourneyStage {...mockProps} />)
    
    expect(screen.getByText('Doing')).toBeInTheDocument()
    expect(screen.getByText('Thinking')).toBeInTheDocument()
    expect(screen.getByText('Saying')).toBeInTheDocument()
    expect(screen.getByText('Feeling')).toBeInTheDocument()
    expect(screen.getByText('Opportunity')).toBeInTheDocument()
  })

  it('displays icons for each field', () => {
    const { container } = render(<JourneyStage {...mockProps} />)
    
    // Check for SVG icons
    const svgs = container.querySelectorAll('svg')
    expect(svgs.length).toBeGreaterThan(0)
  })
})
