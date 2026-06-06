<script setup lang="ts">
// TheHeader — componente singleton (prefixo "The" = usado uma única vez por página)
// Contém a navegação principal do sistema.
// NuxtLink é o componente oficial do Nuxt para links internos (substitui o <a>)

// Links de navegação internos — adicione ou remova conforme as rotas do sistema
const navLinks = [
  { label: 'Início',        to: '/'            },
  { label: 'Novo Cadastro', to: '/novocadastro' },
]

// useSupabaseUser() retorna reativo o usuário logado (null se não autenticado)
// Usado para alternar entre o botão "Entrar" e o LogoutButton
const user = useSupabaseUser()
</script>

<template>
  <!--
    backdrop-blur + bg-background/90 cria o efeito de "vidro fosco" no scroll —
    o conteúdo por trás fica levemente visível, padrão de interfaces profissionais modernas.
    A linha laranja no topo é a assinatura visual da marca.
  -->
  <header class="sticky top-0 z-50 w-full bg-background/90 backdrop-blur-md border-b border-border">

    <!-- Linha laranja de identidade no topo — 2px, marca o sistema como "ativo" -->
    <div class="absolute top-0 left-0 right-0 h-[2px] bg-primary" />

    <div class="mx-auto max-w-7xl px-6 h-16 flex items-center justify-between">

      <!-- Marca / Logo -->
      <NuxtLink to="/" class="flex items-center gap-3 group">
        <span class="w-7 h-7 bg-primary rounded-sm flex items-center justify-center shrink-0">
          <span class="text-xs font-black text-black leading-none">SC</span>
        </span>
        <span class="text-sm font-bold tracking-widest uppercase text-foreground group-hover:text-primary transition-colors duration-150">
          SistemaCadastro
        </span>
      </NuxtLink>

      <!-- Navegação + ação de acesso -->
      <div class="flex items-center gap-8">

        <!-- Links de navegação com underline animado no hover -->
        <nav class="hidden sm:flex items-center gap-8">
          <NuxtLink
            v-for="link in navLinks"
            :key="link.to"
            :to="link.to"
            class="text-xs font-bold tracking-widest uppercase text-foreground-subtle hover:text-foreground transition-colors duration-150 relative after:absolute after:bottom-[-2px] after:left-0 after:w-0 after:h-[1px] after:bg-primary after:transition-all after:duration-200 hover:after:w-full"
            active-class="text-primary after:w-full"
          >
            {{ link.label }}
          </NuxtLink>
        </nav>

        <!-- Botão condicional:
             - Usuário logado   → LogoutButton (encerra sessão)
             - Usuário deslogado → link para /login
             O middleware garante que o header só aparece para usuários logados,
             mas a checagem aqui mantém o comportamento correto em qualquer contexto.
        -->
        <LogoutButton v-if="user" />
        <NuxtLink v-else to="/login">
          <BaseButton size="sm" variant="primary">Entrar</BaseButton>
        </NuxtLink>

      </div>
    </div>
  </header>
</template>
