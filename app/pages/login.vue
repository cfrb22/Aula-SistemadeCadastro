<script setup lang="ts">
// layout: false — desativa completamente o layout padrão (sem header e sem footer)
// Boas práticas: páginas de autenticação ficam fora do layout principal
// pois são áreas isoladas, sem navegação e sem identidade de "usuário logado"
definePageMeta({ layout: false })
</script>

<template>
  <!--
    A página define seu próprio fundo (bg-background) já que não herda do layout.
    min-h-screen garante que ocupe a tela inteira mesmo sem o layout.
  -->
  <div class="flex items-center justify-center min-h-screen bg-background px-4 py-12">
    <LoginForm />
  </div>
</template>
