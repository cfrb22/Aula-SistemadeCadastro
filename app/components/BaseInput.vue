<script setup lang="ts">
// v-model é implementado via defineModel (API oficial Vue 3.4+)
// Isso substitui o padrão manual de modelValue + emit('update:modelValue')
const model = defineModel<string>({ default: '' })

// Propriedades aceitas pelo componente
// label       — texto do rótulo exibido acima do campo
// placeholder — texto de dica dentro do campo
// type        — tipo nativo do <input> (text, email, password, etc.)
// error       — mensagem de erro exibida abaixo do campo (deixa a borda vermelha)
// disabled    — desabilita o campo
// id          — id do input, usado para ligar o <label> ao campo via htmlFor
const props = defineProps<{
  label?:       string
  placeholder?: string
  type?:        'text' | 'email' | 'password' | 'number' | 'tel' | 'url' | 'search'
  error?:       string
  disabled?:    boolean
  id?:          string
}>()

// Controla se a senha está visível ou oculta
// Só é usado quando type === 'password'
const senhaVisivel = ref(false)

// Tipo efetivo do input — quando é senha e o usuário clicou no olho, vira 'text'
const tipoEfetivo = computed(() => {
  if (props.type === 'password') {
    return senhaVisivel.value ? 'text' : 'password'
  }
  return props.type ?? 'text'
})
</script>

<template>
  <!--
    BaseInput — campo de formulário genérico do sistema
    Uso básico:   <BaseInput v-model="email" label="E-mail" type="email" />
    Com erro:     <BaseInput v-model="senha" label="Senha" :error="erros.senha" />
    Senha:        <BaseInput v-model="senha" label="Senha" type="password" />
                  → exibe automaticamente o ícone de olho para revelar/ocultar
    Desabilitado: <BaseInput v-model="valor" disabled />
  -->
  <div class="flex flex-col gap-1.5 w-full">

    <!-- Rótulo — label em uppercase tracking-wide para estética editorial/profissional -->
    <label
      v-if="label"
      :for="id"
      class="text-xs font-bold tracking-widest uppercase text-foreground-muted"
    >
      {{ label }}
    </label>

    <!--
      Wrapper relativo para posicionar o botão do olho dentro do campo.
      O padding-right extra (pr-11) evita que o texto digitado fique sob o ícone.
    -->
    <div class="relative w-full">
      <input
        :id="id"
        v-model="model"
        :type="tipoEfetivo"
        :placeholder="placeholder"
        :disabled="disabled"
        :class="[
          'w-full rounded-md px-4 py-3 text-sm bg-background-surface text-foreground placeholder:text-foreground-subtle',
          'border outline-none transition-all duration-150',
          'focus:ring-2 focus:ring-border-focus focus:ring-offset-1 focus:ring-offset-background',
          error
            ? 'border-danger focus:ring-danger'
            : 'border-border hover:border-foreground-subtle focus:border-border-focus',
          disabled ? 'opacity-40 cursor-not-allowed' : '',
          type === 'password' ? 'pr-11' : '',
        ]"
      />

      <!--
        Botão de mostrar/ocultar senha — só aparece quando type === 'password'.
        type="button" evita que ele acione o submit do formulário pai.
        tabindex="-1" para não atrapalhar a navegação por teclado.
      -->
      <button
        v-if="type === 'password'"
        type="button"
        tabindex="-1"
        class="absolute inset-y-0 right-0 flex items-center px-3 text-foreground-subtle hover:text-primary transition-colors"
        :aria-label="senhaVisivel ? 'Ocultar senha' : 'Mostrar senha'"
        @click="senhaVisivel = !senhaVisivel"
      >
        <!-- Olho aberto — exibido quando a senha está oculta -->
        <svg
          v-if="!senhaVisivel"
          xmlns="http://www.w3.org/2000/svg"
          class="w-4 h-4"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          stroke-width="1.75"
        >
          <path stroke-linecap="round" stroke-linejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.477 0 8.268 2.943 9.542 7-1.274 4.057-5.065 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
          <circle cx="12" cy="12" r="3" stroke="currentColor" stroke-width="1.75" />
        </svg>

        <!-- Olho fechado (riscado) — exibido quando a senha está visível -->
        <svg
          v-else
          xmlns="http://www.w3.org/2000/svg"
          class="w-4 h-4"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          stroke-width="1.75"
        >
          <path stroke-linecap="round" stroke-linejoin="round" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.477 0-8.268-2.943-9.542-7a9.97 9.97 0 012.58-4.155M6.938 6.938A9.96 9.96 0 0112 5c4.477 0 8.268 2.943 9.542 7a9.974 9.974 0 01-4.02 5.273M3 3l18 18" />
        </svg>
      </button>
    </div>

    <!-- Mensagem de erro — só renderiza quando a prop error é informada -->
    <span
      v-if="error"
      class="text-xs text-danger tracking-wide"
    >
      {{ error }}
    </span>

  </div>
</template>
