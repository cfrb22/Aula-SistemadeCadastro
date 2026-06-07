<script setup lang="ts">
defineProps<{
  aberto: boolean
}>()

const emit = defineEmits<{
  fechar: []
}>()
</script>

<template>
  <Teleport to="body">
    <Transition
      enter-active-class="transition-opacity duration-200"
      enter-from-class="opacity-0"
      enter-to-class="opacity-100"
      leave-active-class="transition-opacity duration-150"
      leave-from-class="opacity-100"
      leave-to-class="opacity-0"
    >
      <div
        v-if="aberto"
        class="fixed inset-0 z-50 flex items-center justify-center p-4"
      >
        <!-- Backdrop — clique fora fecha o modal -->
        <div
          class="absolute inset-0 bg-black/60 backdrop-blur-sm"
          @click="emit('fechar')"
        />

        <!-- Container do modal — fica acima do backdrop -->
        <div class="relative z-10 w-full max-w-md">
          <slot />
        </div>

      </div>
    </Transition>
  </Teleport>
</template>
