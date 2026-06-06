<script setup lang="ts">
// Propriedades aceitas pelo componente
// variant — define o estilo visual do botão
// size    — controla o tamanho (padding e fonte)
// type    — atributo nativo do <button> (submit, button, reset)
// loading — exibe spinner e desabilita interação
// disabled — desabilita o botão sem mostrar spinner
const props = withDefaults(
  defineProps<{
    variant?:  'primary' | 'secondary' | 'danger' | 'ghost'
    size?:     'sm' | 'md' | 'lg'
    type?:     'button' | 'submit' | 'reset'
    loading?:  boolean
    disabled?: boolean
  }>(),
  {
    variant:  'primary',
    size:     'md',
    type:     'button',
    loading:  false,
    disabled: false,
  }
)

// Emite o evento de clique para o componente pai
const emit = defineEmits<{
  click: [event: MouseEvent]
}>()

// Mapa de classes por variante — usa as cores semânticas do tailwind.config.ts
// Design: bordas nítidas, sem shadow excessivo — visual mais arquitetural que "soft"
const variantClasses: Record<string, string> = {
  primary:   'bg-primary text-primary-foreground hover:bg-primary-hover active:bg-primary-active border-transparent',
  secondary: 'bg-transparent text-foreground border-border hover:border-foreground-subtle hover:text-foreground',
  danger:    'bg-danger text-danger-foreground hover:opacity-90 active:opacity-80 border-transparent',
  ghost:     'bg-transparent text-foreground-muted hover:text-primary border-transparent',
}

// Mapa de classes por tamanho
// tracking-wide e uppercase dão precisão tipográfica — menos "suave", mais editorial
const sizeClasses: Record<string, string> = {
  sm: 'px-3.5 py-1.5 text-xs font-bold tracking-widest uppercase rounded',
  md: 'px-5    py-2.5 text-sm font-bold tracking-wide  uppercase rounded-md',
  lg: 'px-8    py-3.5 text-sm font-bold tracking-wide  uppercase rounded-md',
}

// Classe computada final do botão — combina variante, tamanho e estados
const buttonClass = computed(() => [
  'inline-flex items-center justify-center gap-2 border transition-all duration-150 focus:outline-none focus:ring-2 focus:ring-border-focus focus:ring-offset-1 focus:ring-offset-background',
  variantClasses[props.variant],
  sizeClasses[props.size],
  (props.disabled || props.loading) ? 'opacity-40 cursor-not-allowed pointer-events-none' : 'cursor-pointer',
])
</script>

<template>
  <!--
    BaseButton — botão genérico do sistema
    Uso básico:   <BaseButton>Salvar</BaseButton>
    Com variante: <BaseButton variant="secondary">Cancelar</BaseButton>
    Submit:       <BaseButton type="submit" :loading="salvando">Enviar</BaseButton>
  -->
  <button
    :type="type"
    :disabled="disabled || loading"
    :class="buttonClass"
    @click="emit('click', $event)"
  >
    <!-- Spinner exibido durante estado de carregamento -->
    <svg
      v-if="loading"
      class="animate-spin w-4 h-4 shrink-0"
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
    >
      <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4" />
      <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z" />
    </svg>

    <!-- Conteúdo passado via slot (texto, ícones, etc.) -->
    <slot />
  </button>
</template>
