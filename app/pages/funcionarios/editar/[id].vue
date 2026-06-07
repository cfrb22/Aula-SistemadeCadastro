<script setup lang="ts">
import type { Funcionario } from '~/types/funcionarios'

definePageMeta({ layout: 'default' })

const route = useRoute()
const id    = route.params.id as string

const { buscarPorId, carregando, erro } = useFuncionarios()

const funcionario = ref<Funcionario | null>(null)

onMounted(async () => {
  funcionario.value = await buscarPorId(id)
})
</script>

<template>
  <div class="max-w-3xl mx-auto px-6 py-10">

    <!-- Cabeçalho com link de volta -->
    <div class="mb-8 flex items-start justify-between">
      <div>
        <h1 class="text-2xl font-black text-foreground tracking-tight">Editar Funcionário</h1>
        <p class="text-sm text-foreground-subtle mt-1">Altere os dados do colaborador e salve as mudanças.</p>
      </div>
      <NuxtLink
        to="/"
        class="flex items-center gap-2 text-xs font-bold tracking-widest uppercase text-foreground-subtle hover:text-foreground transition-colors mt-1"
      >
        <svg xmlns="http://www.w3.org/2000/svg" class="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5">
          <path stroke-linecap="round" stroke-linejoin="round" d="M15 19l-7-7 7-7" />
        </svg>
        Voltar
      </NuxtLink>
    </div>

    <!-- Estado: carregando -->
    <div v-if="carregando" class="flex items-center justify-center py-20 gap-3 text-foreground-subtle">
      <svg class="animate-spin h-5 w-5 text-primary" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
        <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4" />
        <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
      </svg>
      <span class="text-sm tracking-wide">Carregando dados do funcionário...</span>
    </div>

    <!-- Estado: funcionário não encontrado -->
    <div
      v-else-if="erro || !funcionario"
      class="border border-danger/30 rounded-lg px-5 py-6 flex flex-col gap-3 bg-background-card"
    >
      <p class="text-sm text-danger font-medium">Funcionário não encontrado.</p>
      <p class="text-xs text-foreground-subtle">
        {{ erro || 'O ID informado não corresponde a nenhum registro.' }}
      </p>
      <NuxtLink
        to="/"
        class="text-xs font-bold tracking-widest uppercase text-primary hover:text-primary-hover transition-colors"
      >
        ← Voltar para a lista
      </NuxtLink>
    </div>

    <!-- Formulário preenchido com os dados do funcionário -->
    <div v-else class="bg-background-card border border-border rounded-lg p-6">

      <!-- Identificação do registro sendo editado -->
      <div class="mb-6 pb-5 border-b border-border flex items-center justify-between">
        <div>
          <p class="text-base font-bold text-foreground">{{ funcionario.nome }}</p>
          <p class="text-xs text-foreground-subtle mt-0.5">{{ funcionario.cargo }}</p>
        </div>
        <span class="text-[10px] font-mono text-foreground-subtle border border-border/50 rounded px-2 py-1 bg-background">
          ID: {{ funcionario.id.slice(0, 8) }}…
        </span>
      </div>

      <FuncionarioForm :is-novo="false" :funcionario="funcionario" />

    </div>

  </div>
</template>
