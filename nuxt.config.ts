// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: false },
  ssr: false,

  modules: [
    '@nuxtjs/tailwindcss',
    '@nuxtjs/supabase',
  ],

  supabase: {
    // Mapeia as variáveis SUPABASE_URL e SUPABASE_KEY do .env para o módulo.
    // O módulo espera NUXT_PUBLIC_SUPABASE_URL por padrão, mas aqui usamos
    // os nomes definidos no .env do projeto para manter consistência.
    url: process.env.SUPABASE_URL ?? '',
    key: process.env.SUPABASE_KEY ?? '',

    // Desabilita redirecionamentos automáticos do módulo.
    // Os redirecionamentos são feitos manualmente no composable useAuth.
    redirect: false,
  },
})
