// Middleware global de autenticação — o sufixo ".global" faz o Nuxt
// executar este middleware automaticamente em TODAS as trocas de rota,
// sem precisar declarar nada nas páginas.

// Lista de rotas que não exigem autenticação.
// Adicione aqui qualquer rota pública futura (ex: /sobre, /termos).
const ROTAS_PUBLICAS = ['/login']

export default defineNuxtRouteMiddleware((to) => {
  // useSupabaseUser() retorna reativo o usuário autenticado (ou null se não logado)
  // Auto-importado pelo módulo @nuxtjs/supabase
  const user = useSupabaseUser()

  const eRotaPublica = ROTAS_PUBLICAS.includes(to.path)

  // Usuário logado tentando acessar rota pública (ex: voltar para /login)
  // → redireciona direto para a home
  if (user.value && eRotaPublica) {
    return navigateTo('/')
  }

  // Usuário não logado tentando acessar rota protegida
  // → redireciona para o login
  if (!user.value && !eRotaPublica) {
    return navigateTo('/login')
  }
})
