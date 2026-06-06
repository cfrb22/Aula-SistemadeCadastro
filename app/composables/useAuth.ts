// useAuth — composable central de autenticação do sistema
// Centraliza toda a lógica de auth para que as páginas e componentes
// não precisem interagir diretamente com o Supabase.
// Uso: const auth = useAuth()
export const useAuth = () => {
  // useSupabaseClient() é auto-importado pelo módulo @nuxtjs/supabase
  const supabase = useSupabaseClient()

  // Estado reativo compartilhado entre chamadas
  const carregando = ref(false)
  const erro       = ref('')

  // ── LOGIN ──────────────────────────────────────────────────────────────────
  // Autentica o usuário com e-mail e senha via Supabase Auth.
  // Em caso de sucesso, força reload para garantir que o middleware
  // encontre a sessão já inicializada (evita loop de redirect).
  const login = async (email: string, senha: string) => {
    carregando.value = true
    erro.value       = ''

    const { error } = await supabase.auth.signInWithPassword({
      email,
      password: senha,
    })

    carregando.value = false

    if (error) {
      erro.value = traduzirErro(error.message)
      return
    }

    reloadNuxtApp({ path: '/' })
  }

  // ── CRIAR CONTA ────────────────────────────────────────────────────────────
  // Cadastra um novo usuário com e-mail e senha via Supabase Auth.
  // Requer que a confirmação de e-mail esteja DESATIVADA no Supabase:
  // Authentication → Providers → Email → desativar "Confirm email"
  // Com isso, o Supabase já retorna a sessão no signUp e o usuário
  // é redirecionado direto para a home, igual ao fluxo de login.
  const criarConta = async (email: string, senha: string) => {
    carregando.value = true
    erro.value       = ''

    const { error } = await supabase.auth.signUp({
      email,
      password: senha,
    })

    carregando.value = false

    if (error) {
      erro.value = traduzirErro(error.message)
      return
    }

    reloadNuxtApp({ path: '/' })
  }

  // ── LOGOUT ─────────────────────────────────────────────────────────────────
  // Encerra a sessão do usuário e redireciona para o login.
  // Usa reloadNuxtApp para garantir que o estado da sessão seja
  // completamente limpo antes do middleware ser executado novamente.
  const logout = async () => {
    carregando.value = true
    await supabase.auth.signOut()
    reloadNuxtApp({ path: '/login' })
  }

  return { login, criarConta, logout, carregando, erro }
}

// ── UTILITÁRIO INTERNO ─────────────────────────────────────────────────────
// Traduz as mensagens de erro do Supabase (que chegam em inglês) para pt-BR.
// Adicione novos casos conforme surgirem durante os testes.
function traduzirErro(mensagem: string): string {
  const tabela: Record<string, string> = {
    'Invalid login credentials':   'E-mail ou senha incorretos.',
    'Email not confirmed':         'E-mail não confirmado. Verifique sua caixa de entrada.',
    'Too many requests':           'Muitas tentativas. Aguarde alguns minutos e tente novamente.',
    'User already registered':     'Este e-mail já está cadastrado.',
    'Password should be at least': 'A senha deve ter no mínimo 6 caracteres.',
  }

  const chaveExata = tabela[mensagem]
  if (chaveExata) return chaveExata

  const chaveParcial = Object.keys(tabela).find(k => mensagem.includes(k))
  if (chaveParcial) return tabela[chaveParcial]

  // Retorna o erro original para facilitar o debug — traduza conforme aparecerem novos casos
  return mensagem
}
