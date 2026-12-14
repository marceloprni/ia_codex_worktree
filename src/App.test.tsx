import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import App from './App'

describe('Mari Nutricionista landing page', () => {
  it('renders one main heading and the required conversion content', () => {
    render(<App />)

    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1)
    expect(screen.getByRole('heading', { name: /sua alimentação pode funcionar/i })).toBeInTheDocument()
    expect(screen.getAllByRole('link', { name: /agendar/i }).length).toBeGreaterThan(1)
    expect(screen.getByText(/depoimentos fictícios/i)).toBeInTheDocument()
  })

  it('opens and closes an FAQ item with accessible state', async () => {
    const user = userEvent.setup()
    render(<App />)
    const question = screen.getByRole('button', { name: /a consulta pode ser online/i })

    expect(question).toHaveAttribute('aria-expanded', 'true')
    await user.click(question)
    expect(question).toHaveAttribute('aria-expanded', 'false')
  })

  it('opens and closes the mobile navigation', async () => {
    const user = userEvent.setup()
    render(<App />)
    const menuButton = screen.getByRole('button', { name: /abrir menu/i })

    await user.click(menuButton)
    expect(screen.getByRole('navigation', { name: /navegação mobile/i })).toBeInTheDocument()
    expect(menuButton).toHaveAttribute('aria-expanded', 'true')
    await user.keyboard('{Escape}')
    await waitFor(() => {
      expect(screen.queryByRole('navigation', { name: /navegação mobile/i })).not.toBeInTheDocument()
    })
    expect(menuButton).toHaveFocus()
  })
})
