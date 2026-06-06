<script setup lang="ts">
// Controla qual aba está ativa no momento
const abaAtiva = ref<'entrar' | 'criar-conta'>('entrar')

// Campos do formulário de login
const loginEmail = ref('')
const loginSenha = ref('')

// Campos do formulário de cadastro
const cadastroEmail          = ref('')
const cadastroSenha          = ref('')
const cadastroConfirmarSenha = ref('')

// Composable de autenticação — centraliza login, criarConta e logout
const auth = useAuth()

// Aciona o login ao submeter o formulário
const handleLogin = () => {
  auth.login(loginEmail.value, loginSenha.value)
}

// Aciona o cadastro ao submeter o formulário
// Valida se as senhas conferem antes de chamar o Supabase
const handleCriarConta = () => {
  auth.erro.value = ''

  // Validação local: senhas devem ser iguais antes de enviar ao servidor
  if (cadastroSenha.value !== cadastroConfirmarSenha.value) {
    auth.erro.value = 'As senhas não coincidem.'
    return
  }

  auth.criarConta(cadastroEmail.value, cadastroSenha.value)
}
</script>

<template>
  <div class="w-full max-w-sm">

    <!-- ── Seletor de abas (segmented control) ── -->
    <div class="bg-background-surface border border-border rounded-md p-1 flex mb-8">
      <button
        class="flex-1 py-2 text-xs font-bold tracking-widest uppercase rounded transition-all duration-150 focus:outline-none"
        :class="abaAtiva === 'entrar'
          ? 'bg-background-card text-foreground border border-border'
          : 'text-foreground-subtle hover:text-foreground-muted'"
        @click="abaAtiva = 'entrar'; auth.erro.value = ''"
      >
        Entrar
      </button>

      <button
        class="flex-1 py-2 text-xs font-bold tracking-widest uppercase rounded transition-all duration-150 focus:outline-none"
        :class="abaAtiva === 'criar-conta'
          ? 'bg-background-card text-foreground border border-border'
          : 'text-foreground-subtle hover:text-foreground-muted'"
        @click="abaAtiva = 'criar-conta'; auth.erro.value = ''"
      >
        Criar conta
      </button>
    </div>

    <!-- ── Aba: Entrar ── -->
    <form v-if="abaAtiva === 'entrar'" class="flex flex-col gap-6" novalidate @submit.prevent="handleLogin">

      <div class="flex flex-col gap-1">
        <h2 class="text-2xl font-black text-foreground tracking-tight">Bem-vindo de volta.</h2>
        <p class="text-sm text-foreground-subtle">Entre com suas credenciais para continuar.</p>
      </div>

      <div class="flex flex-col gap-4">
        <BaseInput v-model="loginEmail" id="login-email" label="E-mail" type="email" placeholder="seu@email.com" />
        <BaseInput v-model="loginSenha" id="login-senha" label="Senha"  type="password" placeholder="••••••••" />
      </div>

      <div class="flex justify-end -mt-2">
        <a href="#" class="text-xs text-foreground-subtle hover:text-primary transition-colors tracking-wide">
          Esqueci minha senha
        </a>
      </div>

      <p v-if="auth.erro.value" class="text-xs text-danger tracking-wide -mt-2 text-center">
        {{ auth.erro.value }}
      </p>

      <BaseButton type="submit" variant="primary" size="md" class="w-full" :loading="auth.carregando.value">
        Entrar
      </BaseButton>

    </form>

    <!-- ── Aba: Criar Conta ── -->
    <form v-else class="flex flex-col gap-6" novalidate @submit.prevent="handleCriarConta">

      <div class="flex flex-col gap-1">
        <h2 class="text-2xl font-black text-foreground tracking-tight">Crie sua conta.</h2>
        <p class="text-sm text-foreground-subtle">Preencha os dados abaixo para começar.</p>
      </div>

      <div class="flex flex-col gap-4">
        <BaseInput v-model="cadastroEmail"          id="cadastro-email"           label="E-mail"          type="email"    placeholder="seu@email.com" />
        <BaseInput v-model="cadastroSenha"          id="cadastro-senha"           label="Senha"           type="password" placeholder="••••••••" />
        <BaseInput v-model="cadastroConfirmarSenha" id="cadastro-confirmar-senha" label="Confirmar Senha"  type="password" placeholder="••••••••" />
      </div>

      <p v-if="auth.erro.value" class="text-xs text-danger tracking-wide -mt-2 text-center">
        {{ auth.erro.value }}
      </p>

      <BaseButton type="submit" variant="primary" size="md" class="w-full" :loading="auth.carregando.value">
        Criar conta
      </BaseButton>

    </form>

  </div>
</template>
