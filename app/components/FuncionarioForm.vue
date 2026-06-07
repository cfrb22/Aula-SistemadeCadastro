<script setup lang="ts">
import { toast } from 'vue-sonner'

// Prop que define o modo do formulário:
// isNovo=true  → criação de novo funcionário (padrão)
// isNovo=false → edição de funcionário existente
const props = withDefaults(defineProps<{
  isNovo?: boolean
}>(), {
  isNovo: true,
})

// Campos editáveis — refletem os campos de NovoFuncionario em tipos/funcionarios.ts
// Os campos id, created_at e updated_at são gerados automaticamente pelo banco
const nome     = ref('')
const cargo    = ref('')
const endereco = ref('')
const email    = ref('')
const salario  = ref('')

// Erros por campo — exibidos abaixo de cada BaseInput via prop :error
const erros = reactive({
  nome:     '',
  cargo:    '',
  email:    '',
  salario:  '',
  endereco: '',
})

const { criar, carregando, erro } = useFuncionarios()

// Valida todos os campos antes de enviar ao Supabase.
// Retorna true se tudo estiver OK, false caso haja erros.
const validar = (): boolean => {
  erros.nome     = nome.value.trim()     ? '' : 'Nome é obrigatório.'
  erros.cargo    = cargo.value.trim()    ? '' : 'Cargo é obrigatório.'
  erros.endereco = endereco.value.trim() ? '' : 'Endereço é obrigatório.'
  erros.salario  = salario.value         ? '' : 'Salário é obrigatório.'

  if (!email.value.trim()) {
    erros.email = 'E-mail é obrigatório.'
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)) {
    erros.email = 'Informe um e-mail válido.'
  } else {
    erros.email = ''
  }

  return Object.values(erros).every(e => e === '')
}

// Limpa todos os campos e erros após salvar com sucesso
const resetar = () => {
  nome.value     = ''
  cargo.value    = ''
  endereco.value = ''
  email.value    = ''
  salario.value  = ''

  Object.keys(erros).forEach(k => (erros as Record<string, string>)[k] = '')
}

const handleSalvar = async () => {
  if (!validar()) return

  const sucesso = await criar({
    nome:     nome.value.trim(),
    cargo:    cargo.value.trim(),
    email:    email.value.trim(),
    endereco: endereco.value.trim(),
    salario:  Number(salario.value),
  })

  if (sucesso) {
    toast.success('Funcionário cadastrado com sucesso!')
    resetar()
  } else {
    toast.error(erro.value || 'Erro ao salvar o funcionário.')
  }
}
</script>

<template>
  <form class="flex flex-col gap-6" novalidate @submit.prevent="handleSalvar">

    <!-- Grade de campos — 2 colunas em telas médias -->
    <div class="grid grid-cols-1 md:grid-cols-2 gap-4">

      <BaseInput
        v-model="nome"
        id="func-nome"
        label="Nome"
        type="text"
        placeholder="Nome completo do funcionário"
        :error="erros.nome"
      />

      <BaseInput
        v-model="cargo"
        id="func-cargo"
        label="Cargo"
        type="text"
        placeholder="Ex: Analista, Gerente, Desenvolvedor..."
        :error="erros.cargo"
      />

      <BaseInput
        v-model="email"
        id="func-email"
        label="E-mail"
        type="email"
        placeholder="colaborador@empresa.com"
        :error="erros.email"
      />

      <BaseInput
        v-model="salario"
        id="func-salario"
        label="Salário (R$)"
        type="number"
        placeholder="0.00"
        :error="erros.salario"
      />

      <!-- Endereço ocupa as 2 colunas por ser um campo mais longo -->
      <div class="md:col-span-2">
        <BaseInput
          v-model="endereco"
          id="func-endereco"
          label="Endereço"
          type="text"
          placeholder="Rua, número, complemento, cidade — UF"
          :error="erros.endereco"
        />
      </div>

    </div>

    <!-- Botão condicional: Salvar (novo) ou Editar (existente) -->
    <div class="flex justify-end pt-2">
      <BaseButton v-if="props.isNovo" type="submit" variant="primary" size="md" :loading="carregando">
        Salvar
      </BaseButton>
      <BaseButton v-else type="submit" variant="secondary" size="md" :loading="carregando">
        Editar
      </BaseButton>
    </div>

  </form>
</template>
