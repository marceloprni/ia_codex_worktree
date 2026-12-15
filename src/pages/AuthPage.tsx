import { ArrowRight, Check, Eye, EyeOff, Leaf, LockKeyhole, Mail, UserRound } from 'lucide-react'
import { FormEvent, useState } from 'react'
import { Logo } from '../components/Logo'

type AuthMode = 'login' | 'signup'

export function AuthPage() {
  const [mode, setMode] = useState<AuthMode>(() => (
    typeof window !== 'undefined' && window.location.pathname === '/cadastro' ? 'signup' : 'login'
  ))
  const [showPassword, setShowPassword] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  const isSignup = mode === 'signup'

  function changeMode(nextMode: AuthMode) {
    setMode(nextMode)
    setSubmitted(false)
    window.history.replaceState({}, '', nextMode === 'signup' ? '/cadastro' : '/login')
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setSubmitted(true)
  }

  return (
    <main className="auth-page">
      <a className="skip-link" href="#auth-form">Pular para o formulário</a>
      <section className="auth-shell" aria-label={isSignup ? 'Criar cadastro' : 'Entrar na sua conta'}>
        <div className="auth-brand-panel">
          <div className="auth-brand-panel__top">
            <Logo light href="/" />
            <a className="auth-back-link" href="/">Voltar para o site</a>
          </div>
          <div className="auth-brand-panel__content">
            <p className="auth-kicker"><Leaf size={15} aria-hidden="true" /> Seu ritmo, seu cuidado</p>
            <h1>Um cuidado que começa onde você está.</h1>
            <p>Tenha suas orientações, consultas e próximos passos sempre por perto.</p>
          </div>
          <div className="auth-brand-panel__photo" aria-hidden="true">
            <img src="/images/mari-about.webp" alt="" />
            <span>Nutrição possível para a vida real.</span>
          </div>
        </div>

        <div className="auth-form-panel">
          <div className="auth-form-wrap">
            <div className="auth-mobile-logo"><Logo href="/" /></div>
            <div className="auth-heading">
              <p className="eyebrow">Área do paciente</p>
              <h2>{isSignup ? 'Crie seu acesso' : 'Que bom ter você de volta'}</h2>
              <p>{isSignup ? 'Preencha seus dados para começar seu acompanhamento.' : 'Entre para continuar seu acompanhamento com a Mari.'}</p>
            </div>

            <div className="auth-tabs" role="tablist" aria-label="Acesso à conta">
              <button type="button" role="tab" aria-selected={!isSignup} className={!isSignup ? 'is-active' : ''} onClick={() => changeMode('login')}>Entrar</button>
              <button type="button" role="tab" aria-selected={isSignup} className={isSignup ? 'is-active' : ''} onClick={() => changeMode('signup')}>Criar cadastro</button>
            </div>

            {submitted ? (
              <div className="auth-success" role="status">
                <span className="auth-success__icon"><Check size={22} /></span>
                <h3>{isSignup ? 'Cadastro pronto para continuar.' : 'Acesso recebido.'}</h3>
                <p>Esta é uma demonstração visual. Em um produto conectado, você seguiria para o seu espaço de acompanhamento.</p>
                <button type="button" className="button button--secondary" onClick={() => setSubmitted(false)}>Voltar ao formulário</button>
              </div>
            ) : (
              <form id="auth-form" className="auth-form" onSubmit={handleSubmit}>
                {isSignup ? (
                  <label className="auth-field" htmlFor="auth-name">
                    <span>Nome completo</span>
                    <span className="auth-input"><UserRound size={17} aria-hidden="true" /><input id="auth-name" name="name" type="text" placeholder="Como podemos chamar você?" autoComplete="name" required /></span>
                  </label>
                ) : null}
                <label className="auth-field" htmlFor="auth-email">
                  <span>E-mail</span>
                  <span className="auth-input"><Mail size={17} aria-hidden="true" /><input id="auth-email" name="email" type="email" placeholder="voce@email.com" autoComplete="email" required /></span>
                </label>
                <label className="auth-field" htmlFor="auth-password">
                  <span>Senha</span>
                  <span className="auth-input"><LockKeyhole size={17} aria-hidden="true" /><input id="auth-password" name="password" type={showPassword ? 'text' : 'password'} placeholder="Digite sua senha" autoComplete={isSignup ? 'new-password' : 'current-password'} minLength={6} required /><button type="button" className="auth-password-toggle" aria-label={showPassword ? 'Ocultar senha' : 'Mostrar senha'} onClick={() => setShowPassword((value) => !value)}>{showPassword ? <EyeOff size={17} /> : <Eye size={17} />}</button></span>
                </label>
                {isSignup ? (
                  <label className="auth-check"><input type="checkbox" required /><span>Concordo com os termos de uso e a política de privacidade.</span></label>
                ) : <a className="auth-forgot" href="mailto:contato@marinutricionista.com?subject=Recuperar acesso">Esqueci minha senha</a>}
                <button className="button button--primary auth-submit" type="submit">{isSignup ? 'Criar meu acesso' : 'Entrar na minha conta'} <ArrowRight size={17} /></button>
              </form>
            )}

            <p className="auth-help">{isSignup ? 'Já tem uma conta?' : 'Ainda não tem uma conta?'} <button type="button" onClick={() => changeMode(isSignup ? 'login' : 'signup')}>{isSignup ? 'Entrar' : 'Criar cadastro'}</button></p>
          </div>
        </div>
      </section>
    </main>
  )
}
