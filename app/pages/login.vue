<script setup lang="ts">
import { Toaster } from 'vue-sonner'

// layout: false — desativa completamente o layout padrão (sem header e sem footer)
// Boas práticas: páginas de autenticação ficam fora do layout principal
// pois são áreas isoladas, sem navegação e sem identidade de "usuário logado"
definePageMeta({ layout: false })
</script>

<template>
  <!--
    Layout split-screen: padrão de interfaces SaaS profissionais (Linear, Vercel, etc.)
    Esquerda: painel de marca com identidade visual e pontos de valor
    Direita:  formulário de acesso limpo e sem ruído visual
    Em telas pequenas o painel esquerdo some — só o formulário fica visível.
  -->
  <div class="min-h-screen grid lg:grid-cols-2 bg-background">
    <component :is="Toaster" position="top-right" theme="dark" :rich-colors="true" />

    <!-- ── Painel esquerdo: identidade da marca ──
         Visível apenas em desktop (hidden em mobile).
         Fundo levemente diferente (background-surface) para criar profundidade entre os painéis.
    -->
    <div class="hidden lg:flex flex-col justify-between bg-background-surface border-r border-border p-12">

      <!-- Topo: logo com o mesmo padrão visual do TheHeader -->
      <NuxtLink to="/" class="flex items-center gap-3 group w-fit">
        <span class="w-7 h-7 bg-primary rounded-sm flex items-center justify-center shrink-0">
          <span class="text-xs font-black text-black leading-none">SC</span>
        </span>
        <span class="text-sm font-bold tracking-widest uppercase text-foreground">
          SistemaCadastro
        </span>
      </NuxtLink>

      <!-- Centro: headline de impacto + lista de diferenciais
           Tipografia grande e negrito funciona como elemento visual, não só texto.
      -->
      <div class="flex flex-col gap-10">

        <!-- Linha laranja curta — elemento de marca, cria "assinatura" visual -->
        <div class="w-12 h-[3px] bg-primary" />

        <div class="flex flex-col gap-4">
          <h1 class="text-4xl font-black text-foreground leading-tight tracking-tight">
            Controle total<br />
            dos seus<br />
            <span class="text-primary">cadastros.</span>
          </h1>
          <p class="text-sm text-foreground-subtle leading-relaxed max-w-xs">
            Gerencie usuários, permissões e acessos em um único lugar, com segurança e rastreabilidade.
          </p>
        </div>

        <!-- Diferenciais com marcador laranja quadrado — mais geométrico que bullet padrão -->
        <ul class="flex flex-col gap-4">
          <li
            v-for="item in [
              'Autenticação segura com criptografia',
              'Controle de acesso por perfil de usuário',
              'Histórico completo de ações no sistema',
            ]"
            :key="item"
            class="flex items-start gap-3"
          >
            <span class="w-1.5 h-1.5 bg-primary rounded-sm mt-1.5 shrink-0" />
            <span class="text-sm text-foreground-muted">{{ item }}</span>
          </li>
        </ul>
      </div>

      <!-- Rodapé do painel com copyright -->
      <span class="text-xs text-foreground-subtle tracking-wide">
        &copy; {{ new Date().getFullYear() }} SistemaCadastro
      </span>

    </div>

    <!-- ── Painel direito: formulário ──
         Fundo preto puro (background) contrasta com o painel esquerdo.
         Centralizado vertical e horizontalmente com padding generoso.
    -->
    <div class="flex flex-col items-center justify-center bg-background p-8 lg:p-16">

      <!-- Logo visível só no mobile (painel esquerdo some em telas pequenas) -->
      <NuxtLink to="/" class="flex items-center gap-3 mb-10 lg:hidden">
        <span class="w-7 h-7 bg-primary rounded-sm flex items-center justify-center shrink-0">
          <span class="text-xs font-black text-black leading-none">SC</span>
        </span>
        <span class="text-sm font-bold tracking-widest uppercase text-foreground">
          SistemaCadastro
        </span>
      </NuxtLink>

      <LoginForm />

    </div>

  </div>
</template>
