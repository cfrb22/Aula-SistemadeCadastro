<script setup lang="ts">
import { Toaster } from 'vue-sonner'
</script>

<template>
  <!-- Centraliza a configuração padrão do toast do sistema.
       Uso: <component :is="Toaster" ... /> nos layouts via import direto.
       O <component :is> garante que o Vue use o objeto importado do vue-sonner
       sem conflito com o sistema de resolução de componentes do Nuxt. -->
  <component
    :is="Toaster"
    position="top-right"
    theme="dark"
    :rich-colors="true"
  />
</template>
