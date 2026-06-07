import type { Funcionario } from '~/types/funcionarios'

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

  // ── BUSCAR ─────────────────────────────────────────────────────────────────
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

  return { funcionarios, buscar, carregando, erro }
}
