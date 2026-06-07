<script setup lang="ts">
import type { Funcionario } from '~/types/funcionarios'

defineProps<{
  aberto:      boolean
  funcionario: Funcionario | null
}>()

const emit = defineEmits<{
  fechar:    []
  confirmar: []
}>()
</script>

<template>
  <BaseModal :aberto="aberto" @fechar="emit('fechar')">

    <div class="bg-background-card border border-border rounded-xl p-6 flex flex-col gap-5 shadow-2xl">

      <!-- Ícone + título -->
      <div class="flex items-start gap-4">
        <div class="flex-shrink-0 w-10 h-10 rounded-full bg-danger/10 border border-danger/20 flex items-center justify-center">
          <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5 text-danger" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
            <path stroke-linecap="round" stroke-linejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
          </svg>
        </div>
        <div>
          <h3 class="text-base font-bold text-foreground tracking-tight">Excluir funcionário</h3>
          <p class="text-sm text-foreground-subtle mt-1">
            Tem certeza que deseja excluir
            <span class="font-semibold text-foreground">{{ funcionario?.nome }}</span>?
            Esta ação não pode ser desfeita.
          </p>
        </div>
      </div>

      <!-- Ações -->
      <div class="flex justify-end gap-3 pt-1">
        <BaseButton variant="ghost" size="sm" @click="emit('fechar')">
          Cancelar
        </BaseButton>
        <BaseButton variant="danger" size="sm" @click="emit('confirmar')">
          Excluir
        </BaseButton>
      </div>

    </div>

  </BaseModal>
</template>
