<script setup lang="ts">
import { toast } from 'vue-sonner'
import type { Funcionario } from '~/types/funcionarios'

const props = withDefaults(defineProps<{
  isNovo?:      boolean
  funcionario?: Funcionario
}>(), {
  isNovo: true,
})

const nome     = ref('')
const cargo    = ref('')
const endereco = ref('')
const email    = ref('')
const salario  = ref('')

const erros = reactive({
  nome:     '',
  cargo:    '',
  email:    '',
  salario:  '',
  endereco: '',
})

const { criar, atualizar, carregando, erro } = useFuncionarios()

// Preenche os campos quando um funcionário existente é passado via prop.
// watch com immediate=true garante o preenchimento tanto na montagem quanto
// em atualizações reativas do prop (ex.: dados carregados de forma assíncrona).
watch(() => props.funcionario, (f) => {
  if (!f) return
  nome.value     = f.nome
  cargo.value    = f.cargo
  endereco.value = f.endereco ?? ''
  email.value    = f.email
  salario.value  = String(f.salario)
}, { immediate: true })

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

  const dados = {
    nome:     nome.value.trim(),
    cargo:    cargo.value.trim(),
    email:    email.value.trim(),
    endereco: endereco.value.trim(),
    salario:  Number(salario.value),
  }

  if (props.isNovo) {
    const sucesso = await criar(dados)
    if (sucesso) {
      toast.success('Funcionário cadastrado com sucesso!')
      resetar()
    } else {
      toast.error(erro.value || 'Erro ao salvar o funcionário.')
    }
  } else {
    if (!props.funcionario?.id) return
    const sucesso = await atualizar(props.funcionario.id, dados)
    if (sucesso) {
      toast.success('Funcionário atualizado com sucesso!')
      await navigateTo('/')
    } else {
      toast.error(erro.value || 'Erro ao atualizar o funcionário.')
    }
  }
}
</script>

<template>
  <form class="flex flex-col gap-6" novalidate @submit.prevent="handleSalvar">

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

    <div class="flex justify-end pt-2">
      <BaseButton v-if="props.isNovo" type="submit" variant="primary" size="md" :loading="carregando">
        Salvar
      </BaseButton>
      <BaseButton v-else type="submit" variant="primary" size="md">
        Salvar alterações
      </BaseButton>
    </div>

  </form>
</template>
