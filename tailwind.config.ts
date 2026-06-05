import type { Config } from 'tailwindcss'

export default {
  // Define quais arquivos o Tailwind vai escanear para gerar apenas as classes usadas
  content: [
    './app/**/*.{vue,ts,tsx}',
  ],

  theme: {
    extend: {
      colors: {

        // -------------------------------------------------------
        // PALETA BASE — Laranja
        // Escala completa do laranja, do mais claro (50) ao mais escuro (950).
        // Use diretamente quando precisar de um tom específico fora das semânticas,
        // ex: bg-orange-100 para um fundo suave, text-orange-500 para o laranja principal.
        // -------------------------------------------------------
        orange: {
          50:  '#fff4e6', // quase branco, ideal para fundos de destaque muito suave
          100: '#ffe8cc', // fundo de badges, tooltips
          200: '#ffd199', // bordas suaves
          300: '#ffb866', // ícones decorativos
          400: '#ff9f33', // hover de elementos secundários
          500: '#ff8500', // laranja principal — cor de identidade do sistema
          600: '#e07500', // hover do botão primário
          700: '#b85f00', // active/pressed do botão primário
          800: '#8f4a00', // textos sobre fundo laranja claro
          900: '#663400', // textos de alta legibilidade sobre laranja claro
          950: '#3d1e00', // quase preto alaranjado, raramente usado
        },

        // -------------------------------------------------------
        // PALETA BASE — Preto
        // Variações de preto para criar profundidade visual (camadas de UI).
        // Não é uma escala numérica: cada variante tem um papel específico.
        // -------------------------------------------------------
        black: {
          DEFAULT: '#0a0a0a', // preto puro do sistema (fundo raiz)
          soft:    '#111111', // uma camada acima do fundo raiz
          muted:   '#1a1a1a', // cards e containers
          card:    '#222222', // cards elevados / modais
          border:  '#2e2e2e', // bordas e divisores
        },

        // -------------------------------------------------------
        // COR PRIMÁRIA — Laranja vivo
        // Usada em: botões principais, links, badges de destaque, ícones de ação.
        // Regra: sempre que algo precisa chamar atenção, use primary.
        // -------------------------------------------------------
        primary: {
          DEFAULT:    '#ff8500', // cor base — use em bg-primary, text-primary
          hover:      '#e07500', // estado hover — use em hover:bg-primary-hover
          active:     '#b85f00', // estado clicado — use em active:bg-primary-active
          subtle:     '#fff4e6', // fundo suave para alertas/badges laranja
          foreground: '#0a0a0a', // cor do texto sobre fundo primário (preto para contraste)
        },

        // -------------------------------------------------------
        // COR SECUNDÁRIA — Preto suave
        // Usada em: botões secundários, tags, elementos de apoio sem destaque forte.
        // Regra: alternativa ao primário quando a ação é menos importante.
        // -------------------------------------------------------
        secondary: {
          DEFAULT:    '#1a1a1a', // cor base
          hover:      '#2e2e2e', // estado hover
          active:     '#111111', // estado clicado
          subtle:     '#3a3a3a', // variante mais clara para elementos internos
          foreground: '#ff8500', // texto sobre fundo secundário usa laranja para contraste
        },

        // -------------------------------------------------------
        // FUNDO (BACKGROUND)
        // Sistema de camadas: cada variante representa uma "altitude" diferente na UI.
        // DEFAULT < surface < card < overlay (do mais fundo ao mais elevado)
        // -------------------------------------------------------
        background: {
          DEFAULT: '#0a0a0a', // fundo da página inteira (body/root)
          surface: '#111111', // seções, sidebars, áreas de conteúdo
          card:    '#1a1a1a', // cards, painéis, formulários
          overlay: '#222222', // modais, dropdowns, popovers
        },

        // -------------------------------------------------------
        // TEXTO (FOREGROUND)
        // Hierarquia visual de texto: DEFAULT é o principal, muted é secundário,
        // subtle é terciário (placeholders, metadados), inverse é texto sobre fundo claro.
        // -------------------------------------------------------
        foreground: {
          DEFAULT: '#f5f5f5', // texto principal — títulos e corpo de texto
          muted:   '#a3a3a3', // texto secundário — descrições, subtítulos
          subtle:  '#6b6b6b', // texto terciário — placeholders, data/hora, metadados
          inverse: '#0a0a0a', // texto sobre fundos claros (ex: botão primário laranja)
        },

        // -------------------------------------------------------
        // BORDAS
        // DEFAULT para bordas gerais, focus para indicar elemento ativo/focado,
        // subtle para separadores e divisores quase invisíveis.
        // -------------------------------------------------------
        border: {
          DEFAULT: '#2e2e2e', // borda padrão de inputs, cards, tabelas
          focus:   '#ff8500', // borda quando o elemento está em foco (acessibilidade)
          subtle:  '#1f1f1f', // divisores internos, linhas de separação leves
        },

        // -------------------------------------------------------
        // CORES DE FEEDBACK
        // Usadas em mensagens de sistema: sucesso, aviso, erro e informação.
        // foreground é sempre a cor do texto colocado sobre o fundo da cor.
        // -------------------------------------------------------
        success: {
          DEFAULT:    '#22c55e', // verde — operação concluída com sucesso
          foreground: '#0a0a0a', // texto sobre fundo verde
        },
        warning: {
          DEFAULT:    '#eab308', // amarelo — atenção, ação necessária
          foreground: '#0a0a0a', // texto sobre fundo amarelo
        },
        danger: {
          DEFAULT:    '#ef4444', // vermelho — erro, ação destrutiva, falha
          foreground: '#f5f5f5', // texto sobre fundo vermelho
        },
        info: {
          DEFAULT:    '#3b82f6', // azul — informação neutra, dicas
          foreground: '#f5f5f5', // texto sobre fundo azul
        },

      },
    },
  },

  plugins: [],
} satisfies Config
