<script setup lang="ts">
// UserWelcome — barra de contexto do usuário autenticado.
// Exibe saudação personalizada por horário, e-mail do usuário e data atual.
// Fica entre o TheHeader e o conteúdo da página no layout padrão.

// useSupabaseUser() retorna reativo o usuário logado — auto-importado pelo módulo
const user = useSupabaseUser()

// Saudação dinâmica baseada no horário atual do cliente
// Atualiza automaticamente pois é computed
const saudacao = computed(() => {
  const hora = new Date().getHours()
  if (hora >= 6  && hora < 12) return 'Bom dia'
  if (hora >= 12 && hora < 18) return 'Boa tarde'
  return 'Boa noite'
})

// Data atual formatada em português do Brasil
// Ex: "sexta-feira, 6 de junho de 2025"
const dataFormatada = computed(() =>
  new Date().toLocaleDateString('pt-BR', {
    weekday: 'long',
    day:     'numeric',
    month:   'long',
    year:    'numeric',
  })
)
</script>

<template>
  <!--
    Barra fina abaixo do header — fundo levemente elevado (background-surface)
    para criar separação visual sem peso excessivo.
    O marcador quadrado laranja mantém a linguagem visual do sistema.
  -->
  <div class="w-full bg-background-surface border-b border-border">
    <div class="mx-auto max-w-7xl px-6 h-11 flex items-center justify-between gap-4">

      <!-- Lado esquerdo: saudação + e-mail do usuário -->
      <div class="flex items-center gap-2.5 min-w-0">
        <!-- Marcador laranja quadrado — elemento de identidade visual do sistema -->
        <span class="w-1.5 h-1.5 bg-primary rounded-sm shrink-0" />

        <p class="text-xs text-foreground-subtle truncate">
          {{ saudacao }},
          <!-- E-mail em destaque com cor mais clara -->
          <span class="text-foreground-muted font-medium">
            {{ user?.email }}
          </span>
        </p>
      </div>

      <!-- Lado direito: data por extenso — contexto temporal para o usuário -->
      <span class="text-xs text-foreground-subtle tracking-wide shrink-0 hidden sm:block capitalize">
        {{ dataFormatada }}
      </span>

    </div>
  </div>
</template>
