import { toast } from 'vue-sonner'

// Wrapper do vue-sonner para auto-import do Nuxt
// Uso: const { sucesso, erro, info, aviso } = useToast()
// Ou:  const toast = useToast()  →  toast.sucesso('mensagem')
export const useToast = () => ({
  // Notificação de operação concluída com sucesso
  sucesso: (mensagem: string) => toast.success(mensagem),

  // Notificação de erro — use para falhas em operações
  erro: (mensagem: string) => toast.error(mensagem),

  // Notificação informativa neutra
  info: (mensagem: string) => toast.info(mensagem),

  // Notificação de atenção — use para alertas não críticos
  aviso: (mensagem: string) => toast.warning(mensagem),
})
