<script setup lang="ts">
// Controla qual aba está ativa no momento
// 'entrar'      → formulário de login (email + senha)
// 'criar-conta' → formulário de cadastro (email + senha + confirmar senha)
const abaAtiva = ref<'entrar' | 'criar-conta'>('entrar')

// Campos do formulário de login
const loginEmail = ref('')
const loginSenha  = ref('')

// Campos do formulário de cadastro
const cadastroEmail          = ref('')
const cadastroSenha          = ref('')
const cadastroConfirmarSenha = ref('')
</script>

<template>
  <!--
    LoginForm — formulário de autenticação com duas abas.
    Não possui lógica de envio ainda, apenas estrutura visual.
    Os campos usam BaseInput e os botões usam BaseButton.
  -->
  <div class="w-full max-w-md bg-background-card border border-border rounded-2xl shadow-2xl overflow-hidden">

    <!-- ── Abas ── -->
    <!--
      Cada aba altera a variável abaAtiva.
      A aba ativa recebe borda inferior laranja (primary) e texto em destaque.
      A aba inativa fica em texto muted para criar hierarquia visual.
    -->
    <div class="flex border-b border-border">
      <button
        class="flex-1 py-4 text-sm font-semibold transition-all duration-150 focus:outline-none"
        :class="abaAtiva === 'entrar'
          ? 'text-primary border-b-2 border-primary bg-background-card'
          : 'text-foreground-muted hover:text-foreground bg-background-surface'"
        @click="abaAtiva = 'entrar'"
      >
        Entrar
      </button>

      <button
        class="flex-1 py-4 text-sm font-semibold transition-all duration-150 focus:outline-none"
        :class="abaAtiva === 'criar-conta'
          ? 'text-primary border-b-2 border-primary bg-background-card'
          : 'text-foreground-muted hover:text-foreground bg-background-surface'"
        @click="abaAtiva = 'criar-conta'"
      >
        Criar Conta
      </button>
    </div>

    <!-- ── Conteúdo das abas ── -->
    <div class="p-8">

      <!-- ── Aba: Entrar ── -->
      <!--
        Exibido quando abaAtiva === 'entrar'.
        Campos: e-mail e senha.
      -->
      <form v-if="abaAtiva === 'entrar'" class="flex flex-col gap-5" novalidate>
        <div>
          <h2 class="text-xl font-bold text-foreground">Bem-vindo de volta</h2>
          <p class="text-sm text-foreground-muted mt-1">Entre com suas credenciais para acessar.</p>
        </div>

        <BaseInput
          v-model="loginEmail"
          id="login-email"
          label="E-mail"
          type="email"
          placeholder="seu@email.com"
        />

        <BaseInput
          v-model="loginSenha"
          id="login-senha"
          label="Senha"
          type="password"
          placeholder="••••••••"
        />

        <BaseButton type="submit" variant="primary" size="md" class="w-full mt-1">
          Entrar
        </BaseButton>
      </form>

      <!-- ── Aba: Criar Conta ── -->
      <!--
        Exibido quando abaAtiva === 'criar-conta'.
        Campos: e-mail, senha e confirmação de senha.
      -->
      <form v-else class="flex flex-col gap-5" novalidate>
        <div>
          <h2 class="text-xl font-bold text-foreground">Crie sua conta</h2>
          <p class="text-sm text-foreground-muted mt-1">Preencha os dados abaixo para se cadastrar.</p>
        </div>

        <BaseInput
          v-model="cadastroEmail"
          id="cadastro-email"
          label="E-mail"
          type="email"
          placeholder="seu@email.com"
        />

        <BaseInput
          v-model="cadastroSenha"
          id="cadastro-senha"
          label="Senha"
          type="password"
          placeholder="••••••••"
        />

        <BaseInput
          v-model="cadastroConfirmarSenha"
          id="cadastro-confirmar-senha"
          label="Confirmar Senha"
          type="password"
          placeholder="••••••••"
        />

        <BaseButton type="submit" variant="primary" size="md" class="w-full mt-1">
          Criar Conta
        </BaseButton>
      </form>

    </div>
  </div>
</template>
