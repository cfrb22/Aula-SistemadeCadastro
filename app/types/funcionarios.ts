// Tipos da tabela `funcionarios` do Supabase
// Reflete exatamente as colunas e tipos definidos no banco de dados.
// Atualize este arquivo sempre que a estrutura da tabela mudar.

// Representa um funcionário completo retornado pelo banco de dados
export interface Funcionario {
  id:         string       // uuid — gerado automaticamente pelo Supabase
  nome:       string       // varchar(255) — obrigatório
  cargo:      string       // varchar(100) — obrigatório
  endereco:   string | null // text — opcional (pode ser null)
  email:      string       // varchar(255) — obrigatório e único
  salario:    number       // numeric(10,2) — padrão 0.00
  created_at: string       // timestamp with time zone — preenchido automaticamente
  updated_at: string       // timestamp with time zone — atualizado via trigger
}

// Payload para criação de um novo funcionário
// Omite campos gerados automaticamente pelo banco (id, created_at, updated_at)
export type NovoFuncionario = Omit<Funcionario, 'id' | 'created_at' | 'updated_at'>

// Payload para atualização parcial de um funcionário
// Todos os campos são opcionais — envia apenas o que foi alterado
export type AtualizarFuncionario = Partial<NovoFuncionario>
