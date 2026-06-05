<script setup lang="ts">
// TheFooter — componente singleton (prefixo "The" = usado uma única vez por página)
// Rodapé fixo na base do layout.

// Ano atual gerado dinamicamente para o copyright nunca ficar desatualizado
const anoAtual = new Date().getFullYear()
</script>

<template>
  <!--
    Fundo levemente elevado (background-surface) para distinguir do fundo da página.
    Borda superior sutil para separar do conteúdo acima.
  -->
  <footer class="w-full bg-background-surface border-t border-border mt-auto">
    <div class="mx-auto max-w-7xl px-6 h-14 flex items-center justify-between">

      <!-- Copyright -->
      <span class="text-sm text-foreground-subtle">
        &copy; {{ anoAtual }} SistemaCadastro. Todos os direitos reservados.
      </span>

      <!-- Versão do sistema — útil para suporte e debug -->
      <span class="text-sm text-foreground-subtle">
        v1.0.0
      </span>

    </div>
  </footer>
</template>
