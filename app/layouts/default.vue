<script setup lang="ts">
import { Toaster } from 'vue-sonner'
</script>

<template>
  <!--
    Layout padrão do sistema — aplicado automaticamente a todas as páginas
    que declararem definePageMeta({ layout: 'default' }).

    Estrutura em coluna com altura mínima de tela cheia:
    - Toaster   → notificações toast (vue-sonner, importado direto aqui)
    - TheHeader → topo (navegação)
    - <slot />  → conteúdo da página (injetado automaticamente pelo Nuxt)
    - TheFooter → base (rodapé)

    flex-col + min-h-screen garante que o rodapé sempre fique no fundo,
    mesmo em páginas com pouco conteúdo.
  -->
  <div class="flex flex-col min-h-screen bg-background">

    <!-- Importado com <script setup> acima para garantir que o Nuxt
         use o objeto do vue-sonner e não tente resolver por nome global -->
    <component :is="Toaster" position="top-right" theme="dark" :rich-colors="true" />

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
