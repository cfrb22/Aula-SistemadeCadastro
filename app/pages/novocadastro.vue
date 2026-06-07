<script setup lang="ts">
// Define que esta página usa o layout padrão (app/layouts/default.vue)
definePageMeta({ layout: 'default' })
</script>

<template>
  <div class="max-w-3xl mx-auto px-6 py-10">

    <div class="mb-8">
      <h1 class="text-2xl font-black text-foreground tracking-tight">Novo Funcionário</h1>
      <p class="text-sm text-foreground-subtle mt-1">Preencha os dados para cadastrar um novo colaborador.</p>
    </div>

    <!-- isNovo=true: modo criação — exibe botão Salvar -->
    <div class="bg-background-card border border-border rounded-lg p-6">
      <FuncionarioForm :is-novo="true" />
    </div>

  </div>
</template>
