<script setup lang="ts">
// LogoutButton — botão de encerramento de sessão reutilizável.
// Nomeado sem prefixo "Base" (não é genérico) nem "The" (não é singleton).
// Pode ser usado no header, em menus laterais, em páginas de perfil, etc.
//
// Uso simples:    <LogoutButton />
// Com variante:   <LogoutButton variant="danger" size="md" />
// Com texto:      <LogoutButton>Encerrar sessão</LogoutButton>

const props = withDefaults(
  defineProps<{
    // Repassa as mesmas variantes do BaseButton para manter consistência visual
    variant?: 'primary' | 'secondary' | 'danger' | 'ghost'
    size?:    'sm' | 'md' | 'lg'
  }>(),
  {
    // Padrão ghost — discreto, adequado para uso no header sem competir com outros CTAs
    variant: 'ghost',
    size:    'sm',
  }
)

const auth = useAuth()
</script>

<template>
  <!--
    Usa BaseButton internamente para herdar toda a lógica de loading,
    disabled, acessibilidade e estilo — sem duplicar código.
  -->
  <BaseButton
    type="button"
    :variant="props.variant"
    :size="props.size"
    :loading="auth.carregando.value"
    @click="auth.logout()"
  >
    <!-- Slot permite customizar o texto — padrão é "Sair" -->
    <slot>Sair</slot>
  </BaseButton>
</template>
