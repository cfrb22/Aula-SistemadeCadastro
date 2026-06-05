<template>
  <!--
    app.vue — raiz da aplicação
    NuxtRouteAnnouncer melhora a acessibilidade anunciando trocas de rota para leitores de tela.
    NuxtLayout injeta o layout definido em cada página via definePageMeta.
    NuxtPage renderiza o componente da rota ativa dentro do layout.
  -->
  <div>
    <NuxtRouteAnnouncer />
    <NuxtLayout>
      <NuxtPage />
    </NuxtLayout>
  </div>
</template>
