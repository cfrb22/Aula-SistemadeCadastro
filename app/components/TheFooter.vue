<script setup lang="ts">
// TheFooter — componente singleton (prefixo "The" = usado uma única vez por página)
// Rodapé estruturado em grade com marca, navegação e informações do sistema.

// Ano atual gerado dinamicamente — copyright nunca fica desatualizado
const anoAtual = new Date().getFullYear()

// Links do rodapé agrupados por seção
// Adicione mais seções ou links conforme o sistema crescer
const colunas = [
  {
    titulo: 'Sistema',
    links: [
      { label: 'Início',        to: '/'             },
      { label: 'Novo Cadastro', to: '/novocadastro'  },
      { label: 'Entrar',        to: '/login'         },
    ],
  },
]
</script>

<template>
  <!--
    Rodapé dividido em duas partes:
    1. Área superior com grade de links (marca + colunas de navegação)
    2. Barra inferior fina com copyright e versão
  -->
  <footer class="w-full bg-background-surface border-t border-border mt-auto">

    <!-- Grade de conteúdo -->
    <div class="mx-auto max-w-7xl px-6 py-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">

      <!-- Coluna da marca — ocupa mais espaço para dar peso visual -->
      <div class="lg:col-span-2 flex flex-col gap-4">
        <!-- Marca com o mesmo padrão visual do header para consistência -->
        <div class="flex items-center gap-3">
          <span class="w-7 h-7 bg-primary rounded-sm flex items-center justify-center shrink-0">
            <span class="text-xs font-black text-black leading-none">SC</span>
          </span>
          <span class="text-sm font-bold tracking-widest uppercase text-foreground">
            SistemaCadastro
          </span>
        </div>

        <!-- Descrição curta do sistema -->
        <p class="text-sm text-foreground-subtle leading-relaxed max-w-xs">
          Plataforma de gerenciamento de cadastros com autenticação segura e controle de acesso.
        </p>
      </div>

      <!-- Colunas de navegação do rodapé -->
      <div
        v-for="coluna in colunas"
        :key="coluna.titulo"
        class="flex flex-col gap-4"
      >
        <!-- Título da seção no mesmo estilo dos labels de input — coerência tipográfica -->
        <span class="text-xs font-bold tracking-widest uppercase text-foreground-muted">
          {{ coluna.titulo }}
        </span>

        <nav class="flex flex-col gap-3">
          <NuxtLink
            v-for="link in coluna.links"
            :key="link.to"
            :to="link.to"
            class="text-sm text-foreground-subtle hover:text-primary transition-colors duration-150"
          >
            {{ link.label }}
          </NuxtLink>
        </nav>
      </div>

    </div>

    <!-- Barra inferior — divisor + copyright + versão -->
    <div class="border-t border-border">
      <div class="mx-auto max-w-7xl px-6 h-12 flex items-center justify-between">
        <span class="text-xs text-foreground-subtle tracking-wide">
          &copy; {{ anoAtual }} SistemaCadastro. Todos os direitos reservados.
        </span>
        <span class="text-xs text-foreground-subtle tracking-widest uppercase">
          v1.0.0
        </span>
      </div>
    </div>

  </footer>
</template>
