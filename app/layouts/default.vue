<template>
  <!--
    Layout padrão do sistema — aplicado automaticamente a todas as páginas
    que declararem definePageMeta({ layout: 'default' }).

    Estrutura em coluna com altura mínima de tela cheia:
    - TheToaster → notificações toast (singleton, configurado em TheToaster.vue)
    - TheHeader  → topo (navegação)
    - <slot />   → conteúdo da página (injetado automaticamente pelo Nuxt)
    - TheFooter  → base (rodapé)

    flex-col + min-h-screen garante que o rodapé sempre fique no fundo,
    mesmo em páginas com pouco conteúdo.
  -->
  <div class="flex flex-col min-h-screen bg-background">
    <TheToaster />
    <TheHeader />

    <!-- Barra de boas-vindas com contexto do usuário logado -->
    <UserWelcome />

    <main class="flex-1">
      <!-- Slot principal — o Nuxt injeta aqui o conteúdo da página ativa -->
      <slot />
    </main>

    <TheFooter />
  </div>
</template>
