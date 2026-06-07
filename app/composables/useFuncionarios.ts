import type { Funcionario, NovoFuncionario, AtualizarFuncionario } from '~/types/funcionarios'

// useFuncionarios — composable central para operações na tabela `funcionarios`
// Centraliza toda a comunicação com o Supabase para que as páginas
// não precisem interagir diretamente com o banco de dados.
// Uso: const { funcionarios, buscar, carregando, erro } = useFuncionarios()
export const useFuncionarios = () => {
  // useSupabaseClient() é auto-importado pelo módulo @nuxtjs/supabase
  const supabase = useSupabaseClient()

  // Lista reativa de funcionários — atualizada após cada busca
  const funcionarios = ref<Funcionario[]>([])

  // Estado de carregamento — use para exibir spinners ou desabilitar ações
  const carregando = ref(false)

  // Mensagem de erro da última operação — vazia se sem erro
  const erro = ref('')

  // ── BUSCAR TODOS ───────────────────────────────────────────────────────────
  // Carrega todos os funcionários da tabela ordenados por nome.
  // Popula o ref `funcionarios` com o resultado.
  const buscar = async () => {
    carregando.value = true
    erro.value       = ''

    const { data, error } = await supabase
      .from('funcionarios')
      .select('*')
      .order('nome', { ascending: true })

    carregando.value = false

    if (error) {
      erro.value = error.message
      return
    }

    funcionarios.value = (data as Funcionario[]) ?? []
  }

  // ── BUSCAR POR ID ──────────────────────────────────────────────────────────
  // Retorna um único funcionário pelo seu UUID.
  // Retorna null e popula `erro` se não encontrado ou em caso de falha.
  const buscarPorId = async (id: string): Promise<Funcionario | null> => {
    carregando.value = true
    erro.value       = ''

    const { data, error } = await supabase
      .from('funcionarios')
      .select('*')
      .eq('id', id)
      .single()

    carregando.value = false

    if (error) {
      erro.value = error.message
      return null
    }

    return data as Funcionario
  }

  // ── CRIAR ──────────────────────────────────────────────────────────────────
  // Insere um novo funcionário na tabela.
  // Retorna true em caso de sucesso ou false em caso de erro.
  // O chamador decide o que fazer com o resultado (toast, reset, etc.)
  const criar = async (dados: NovoFuncionario): Promise<boolean> => {
    carregando.value = true
    erro.value       = ''

    const { error } = await supabase
      .from('funcionarios')
      .insert(dados as any)

    carregando.value = false

    if (error) {
      erro.value = traduzirErro(error.message)
      return false
    }

    return true
  }

  // ── ATUALIZAR ──────────────────────────────────────────────────────────────
  // Atualiza os campos de um funcionário existente pelo seu UUID.
  // Retorna true em caso de sucesso ou false em caso de erro.
  const atualizar = async (id: string, dados: AtualizarFuncionario): Promise<boolean> => {
    carregando.value = true
    erro.value       = ''

    const { error } = await (supabase.from('funcionarios') as any)
      .update(dados)
      .eq('id', id)

    carregando.value = false

    if (error) {
      erro.value = traduzirErro(error.message)
      return false
    }

    return true
  }

  // ── EXCLUIR ────────────────────────────────────────────────────────────────
  // Remove permanentemente um funcionário pelo seu UUID.
  // Retorna true em caso de sucesso ou false em caso de erro.
  const excluir = async (id: string): Promise<boolean> => {
    carregando.value = true
    erro.value       = ''

    const { error } = await supabase
      .from('funcionarios')
      .delete()
      .eq('id', id)

    carregando.value = false

    if (error) {
      erro.value = traduzirErro(error.message)
      return false
    }

    return true
  }

  return { funcionarios, buscar, buscarPorId, criar, atualizar, excluir, carregando, erro }
}

// Traduz erros técnicos do Supabase para mensagens legíveis em pt-BR.
// Adicione novos casos conforme surgirem durante o uso do sistema.
function traduzirErro(mensagem: string): string {
  const tabela: Record<string, string> = {
    'duplicate key value violates unique constraint "funcionarios_email_key"':
      'Este e-mail já está cadastrado para outro funcionário.',
    'null value in column "nome"':
      'O nome do funcionário é obrigatório.',
    'null value in column "cargo"':
      'O cargo do funcionário é obrigatório.',
    'null value in column "email"':
      'O e-mail do funcionário é obrigatório.',
    'value too long for type character varying':
      'Um dos campos excede o limite de caracteres permitido.',
    'invalid input syntax for type numeric':
      'O salário informado não é um número válido.',
  }

  const chaveExata = tabela[mensagem]
  if (chaveExata) return chaveExata

  const chaveParcial = Object.keys(tabela).find(k => mensagem.includes(k))
  if (chaveParcial) return tabela[chaveParcial]!

  return 'Erro ao processar a operação. Tente novamente.'
}
