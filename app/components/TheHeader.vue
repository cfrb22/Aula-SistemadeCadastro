<script setup lang="ts">
// TheHeader — componente singleton (prefixo "The" = usado uma única vez por página)
// Contém a navegação principal do sistema.
// NuxtLink é o componente oficial do Nuxt para links internos (substitui o <a>)

// Links de navegação — adicione ou remova itens conforme as rotas do sistema
const navLinks = [
  { label: 'Início',        to: '/'             },
  { label: 'Novo Cadastro', to: '/novocadastro'  },
  { label: 'Login',         to: '/login'         },
]
</script>

<template>
  <!--
    Fundo preto (background) com borda inferior sutil para separar do conteúdo.
    sticky top-0 mantém o header visível durante o scroll da página.
  -->
  <header class="sticky top-0 z-50 w-full bg-background border-b border-border">
    <div class="mx-auto max-w-7xl px-6 h-16 flex items-center justify-between">

      <!-- Logo / Nome do sistema -->
      <NuxtLink
        to="/"
        class="text-xl font-bold text-primary tracking-tight hover:opacity-80 transition"
      >
        SistemaCadastro
      </NuxtLink>

      <!-- Navegação principal -->
      <nav class="flex items-center gap-6">
        <NuxtLink
          v-for="link in navLinks"
          :key="link.to"
          :to="link.to"
          class="text-sm font-medium text-foreground-muted hover:text-primary transition"
          active-class="text-primary"
        >
          {{ link.label }}
        </NuxtLink>
      </nav>

    </div>
  </header>
</template>
