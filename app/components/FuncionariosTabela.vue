<script setup lang="ts">
// Composable que gerencia os dados da tabela funcionarios no Supabase
const { funcionarios, buscar, carregando, erro } = useFuncionarios()

// Busca os dados assim que o componente é montado na tela
onMounted(() => buscar())
</script>

<template>
  <div class="w-full">

    <!-- ── Cabeçalho da seção ── -->
    <div class="flex items-center justify-between mb-6">
      <div>
        <h2 class="text-xl font-black text-foreground tracking-tight">Funcionários</h2>
        <p class="text-sm text-foreground-subtle mt-0.5">Lista de todos os colaboradores cadastrados.</p>
      </div>

      <!-- Contador de registros — aparece quando há dados -->
      <span
        v-if="funcionarios.length > 0"
        class="text-xs font-bold tracking-widest uppercase text-foreground-subtle bg-background-surface border border-border rounded px-3 py-1"
      >
        {{ funcionarios.length }} {{ funcionarios.length === 1 ? 'registro' : 'registros' }}
      </span>
    </div>

    <!-- ── Estado: carregando ── -->
    <div v-if="carregando" class="flex items-center justify-center py-16 text-foreground-subtle gap-3">
      <!-- Spinner animado -->
      <svg class="animate-spin h-5 w-5 text-primary" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
        <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4" />
        <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
      </svg>
      <span class="text-sm tracking-wide">Carregando funcionários...</span>
    </div>

    <!-- ── Estado: erro ── -->
    <div v-else-if="erro" class="bg-background-surface border border-danger/30 rounded-lg px-5 py-4">
      <p class="text-sm text-danger font-medium tracking-wide">Erro ao carregar os dados:</p>
      <p class="text-xs text-foreground-subtle mt-1">{{ erro }}</p>
      <button
        class="mt-3 text-xs font-bold tracking-widest uppercase text-primary hover:text-primary-hover transition-colors"
        @click="buscar"
      >
        Tentar novamente
      </button>
    </div>

    <!-- ── Estado: vazio ── -->
    <div v-else-if="funcionarios.length === 0" class="flex flex-col items-center justify-center py-16 text-center gap-2">
      <p class="text-foreground-subtle text-sm tracking-wide">Nenhum funcionário cadastrado ainda.</p>
    </div>

    <!-- ── Tabela de dados ── -->
    <div v-else class="bg-background-card border border-border rounded-lg overflow-hidden">
      <table class="w-full text-sm">

        <!-- Cabeçalho da tabela -->
        <thead>
          <tr class="border-b border-border bg-background-surface">
            <th class="text-left px-5 py-3 text-xs font-bold tracking-widest uppercase text-foreground-subtle">
              Nome
            </th>
            <th class="text-left px-5 py-3 text-xs font-bold tracking-widest uppercase text-foreground-subtle">
              Cargo
            </th>
            <th class="text-left px-5 py-3 text-xs font-bold tracking-widest uppercase text-foreground-subtle">
              E-mail
            </th>
          </tr>
        </thead>

        <!-- Linhas de dados -->
        <tbody>
          <tr
            v-for="funcionario in funcionarios"
            :key="funcionario.id"
            class="border-b border-border last:border-b-0 hover:bg-background-surface transition-colors duration-100"
          >
            <td class="px-5 py-4 font-medium text-foreground">
              {{ funcionario.nome }}
            </td>
            <td class="px-5 py-4 text-foreground-muted">
              {{ funcionario.cargo }}
            </td>
            <td class="px-5 py-4 text-foreground-subtle">
              {{ funcionario.email }}
            </td>
          </tr>
        </tbody>

      </table>
    </div>

  </div>
</template>
