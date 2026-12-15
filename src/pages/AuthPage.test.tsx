import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, describe, expect, it } from 'vitest'
import { AuthPage } from './AuthPage'

describe('AuthPage', () => {
  afterEach(() => {
    window.history.replaceState({}, '', '/')
  })

  it('switches between login and registration modes', async () => {
    const user = userEvent.setup()
    render(<AuthPage />)

    expect(screen.getByRole('heading', { name: /que bom ter você de volta/i })).toBeInTheDocument()
    await user.click(screen.getByRole('tab', { name: /criar cadastro/i }))

    expect(screen.getByRole('heading', { name: /crie seu acesso/i })).toBeInTheDocument()
    expect(screen.getByLabelText(/nome completo/i)).toBeInTheDocument()
    expect(window.location.pathname).toBe('/cadastro')
  })

  it('shows a confirmation after a valid login submission', async () => {
    const user = userEvent.setup()
    render(<AuthPage />)

    await user.type(screen.getByLabelText(/e-mail/i), 'pessoa@email.com')
    await user.type(screen.getByPlaceholderText(/digite sua senha/i), 'senha-segura')
    await user.click(screen.getByRole('button', { name: /entrar na minha conta/i }))

    expect(screen.getByRole('status')).toHaveTextContent(/acesso recebido/i)
  })
})
