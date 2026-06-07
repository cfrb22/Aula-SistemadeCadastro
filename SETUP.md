# Documentação de Setup — SistemaCadastroAuth

Registro completo de tudo que foi configurado e criado no projeto, do zero até o estado atual.

---

## Pré-requisito — Criação do projeto Nuxt 4

O projeto foi criado manualmente via terminal antes desta sessão.

```bash
npx nuxi@latest init SistemaCadastroAuth
```

Estrutura gerada pelo Nuxt 4 (tudo dentro da pasta `app/`):

```
app/
└── app.vue
nuxt.config.ts
package.json
tsconfig.json
public/
```

> **Nuxt 4:** ao contrário do Nuxt 3, os arquivos da aplicação ficam dentro da pasta `app/` em vez da raiz do projeto.

---

## Passo 1 — Instalação do Tailwind CSS

Instalado via módulo oficial do Nuxt (configura automaticamente):

```bash
npx nuxi@latest module add tailwindcss
```

O que foi adicionado:
- Pacote `@nuxtjs/tailwindcss` nas dependências
- Módulo registrado automaticamente no `nuxt.config.ts`

```ts
// nuxt.config.ts
export default defineNuxtConfig({
  modules: ['@nuxtjs/tailwindcss']
})
```

---

## Passo 2 — Instalação do Headless UI

Biblioteca de componentes acessíveis e sem estilo (Dialog, Listbox, Combobox, etc.):

```bash
npm install @headlessui/vue
```

> No Nuxt, os componentes do Headless UI são auto-importados — não é necessário importar manualmente nas páginas.

---

## Passo 3 — Sistema de Cores (tailwind.config.ts)

Criado o arquivo `tailwind.config.ts` na raiz do projeto com um sistema de cores semântico baseado em **preto e laranja vivo**.

### Filosofia do sistema de cores

Em vez de usar cores pelo nome visual (`orange-500`, `gray-900`), usamos **nomes semânticos** que descrevem a *função* da cor na interface. Isso facilita manutenção e futuras mudanças de tema.

### Paletas base

| Paleta | Descrição |
|--------|-----------|
| `orange.50` a `orange.950` | Escala completa do laranja, do mais claro ao mais escuro |
| `black.DEFAULT` a `black.border` | Variações de preto para criar profundidade (camadas) |

### Cores semânticas

| Token | Cor base | Quando usar |
|-------|----------|-------------|
| `primary` | Laranja `#ff8500` | Botões principais, links, destaques |
| `secondary` | Preto `#1a1a1a` | Botões secundários, elementos de apoio |
| `background` | Preto `#0a0a0a` + variantes | Fundos em camadas (surface, card, overlay) |
| `foreground` | Branco `#f5f5f5` + variantes | Textos (muted, subtle, inverse) |
| `border` | Cinza escuro + laranja no foco | Bordas e indicadores de foco |
| `success` | Verde `#22c55e` | Operação concluída |
| `warning` | Amarelo `#eab308` | Atenção, ação necessária |
| `danger` | Vermelho `#ef4444` | Erro, ação destrutiva |
| `info` | Azul `#3b82f6` | Informação neutra |

### Sistema de camadas do background

```
background.DEFAULT  →  fundo da página (mais fundo)
background.surface  →  seções, sidebars
background.card     →  cards, formulários
background.overlay  →  modais, dropdowns  (mais elevado)
```

### Como usar no template

```vue
<div class="bg-background text-foreground">
  <div class="bg-background-card border border-border">
    <button class="bg-primary hover:bg-primary-hover text-primary-foreground">
      Salvar
    </button>
  </div>
</div>
```

---

## Passo 4 — Estrutura de Páginas

Criada a pasta `app/pages/` com as páginas iniciais do sistema.

No Nuxt, cada arquivo `.vue` dentro de `pages/` vira uma rota automaticamente:

| Arquivo | Rota |
|---------|------|
| `app/pages/index.vue` | `/` |
| `app/pages/novocadastro.vue` | `/novocadastro` |
| `app/pages/login.vue` | `/login` |

O `app/app.vue` foi atualizado para usar o roteador:

```vue
<!-- app/app.vue -->
<template>
  <div>
    <NuxtRouteAnnouncer />  <!-- acessibilidade: anuncia troca de rota -->
    <NuxtLayout>            <!-- injeta o layout da página -->
      <NuxtPage />          <!-- renderiza o componente da rota ativa -->
    </NuxtLayout>
  </div>
</template>
```

---

## Passo 5 — Componentes Reutilizáveis

Criada a pasta `app/components/`. No Nuxt, todos os componentes desta pasta são **auto-importados** — não é necessário `import` manual.

### Convenção de nomenclatura (Vue Style Guide oficial)

| Prefixo | Quando usar | Exemplo |
|---------|-------------|---------|
| `Base` | Componentes genéricos e reutilizáveis | `BaseButton`, `BaseInput` |
| `The` | Componentes singleton (usados uma única vez por página) | `TheHeader`, `TheFooter` |

### BaseButton.vue

Botão genérico com suporte a variantes, tamanhos, estado de loading e desabilitado.

**Props:**

| Prop | Tipo | Padrão | Descrição |
|------|------|--------|-----------|
| `variant` | `primary \| secondary \| danger \| ghost` | `primary` | Estilo visual |
| `size` | `sm \| md \| lg` | `md` | Tamanho do botão |
| `type` | `button \| submit \| reset` | `button` | Atributo nativo HTML |
| `loading` | `boolean` | `false` | Exibe spinner e bloqueia clique |
| `disabled` | `boolean` | `false` | Desabilita o botão |

**Exemplos de uso:**

```vue
<BaseButton>Salvar</BaseButton>
<BaseButton variant="secondary">Cancelar</BaseButton>
<BaseButton variant="danger" size="sm">Excluir</BaseButton>
<BaseButton type="submit" :loading="salvando">Enviar</BaseButton>
```

### BaseInput.vue

Campo de formulário genérico com suporte a erro, desabilitado e toggle de senha.

**Props:**

| Prop | Tipo | Descrição |
|------|------|-----------|
| `v-model` | `string` | Valor do campo (via `defineModel`) |
| `label` | `string` | Rótulo acima do campo |
| `placeholder` | `string` | Texto de dica |
| `type` | `text \| email \| password \| ...` | Tipo do input |
| `error` | `string` | Mensagem de erro (borda vermelha) |
| `disabled` | `boolean` | Desabilita o campo |
| `id` | `string` | Vincula label ao input |

**Toggle de senha (automático):**
Quando `type="password"`, o ícone de olho aparece automaticamente no canto direito do campo. O usuário pode clicar para revelar ou ocultar a senha. Não é necessário nenhuma configuração extra.

**Exemplos de uso:**

```vue
<BaseInput v-model="email" label="E-mail" type="email" placeholder="seu@email.com" />
<BaseInput v-model="senha" label="Senha" type="password" />
<BaseInput v-model="nome" label="Nome" :error="erros.nome" />
<BaseInput v-model="campo" disabled />
```

---

## Passo 6 — Layout Padrão

### Componentes de layout

**TheHeader.vue** — navegação principal fixa no topo.
- Efeito backdrop-blur com fundo semi-transparente (`bg-background/90`) — "vidro fosco" no scroll
- Linha de 2px laranja no topo como assinatura de marca
- Logo: quadrado laranja com sigla + nome em uppercase `tracking-widest`
- Links de navegação com underline animado no hover (via `after:`)
- Botão "Entrar" (BaseButton) como CTA principal no lado direito
- `sticky top-0` para manter visível durante o scroll

**TheFooter.vue** — rodapé estruturado em grade.
- Grade responsiva com coluna de marca (2 colunas) + colunas de navegação
- Marca com o mesmo padrão visual do header (consistência)
- Seção de links com título em uppercase + links de navegação
- Barra inferior separada com copyright e versão

### Layout default (app/layouts/default.vue)

```
┌─────────────────────────────┐
│         TheHeader           │  ← topo
├─────────────────────────────┤
│                             │
│          <slot />           │  ← conteúdo da página
│                             │
├─────────────────────────────┤
│         TheFooter           │  ← base
└─────────────────────────────┘
```

`flex-col + min-h-screen` garante que o footer sempre fique no fundo, mesmo em páginas com pouco conteúdo.

### Aplicando o layout em uma página

```vue
<script setup lang="ts">
definePageMeta({ layout: 'default' })
</script>
```

### Removendo o layout de uma página (ex: login)

Páginas de autenticação ficam **fora** do layout principal (sem header e footer):

```vue
<script setup lang="ts">
definePageMeta({ layout: false })
</script>
```

---

## Passo 7 — LoginForm

Componente `app/components/LoginForm.vue` com sistema de abas.

### Estrutura

```
┌─────────────────────────────┐
│  [ Entrar ] [ Criar Conta ] │  ← abas
├─────────────────────────────┤
│  Título + subtítulo         │
│                             │
│  E-mail                     │
│  Senha          [👁]        │
│  (Confirmar Senha — só      │
│   na aba Criar Conta)       │
│                             │
│  [ Botão de ação ]          │
└─────────────────────────────┘
```

- Seletor de abas em estilo "segmented control" (pílula) — mais sofisticado que abas planas
- Aba ativa: fundo elevado (`background-card`) com borda — sensação de profundidade
- Título em `font-black tracking-tight` — tipografia como elemento visual
- Link "Esqueci minha senha" no formulário de login
- Todos os campos usam `BaseInput`, botão usa `BaseButton variant="primary"`
- Sem lógica de envio por enquanto — apenas design

### Página de login (app/pages/login.vue)

Layout split-screen — padrão profissional de interfaces SaaS modernas:

```
┌───────────────────────┬──────────────────────────┐
│  Painel de marca      │   Painel do formulário   │
│  (background-surface) │   (background)           │
│                       │                          │
│  Logo                 │   [Logo mobile only]     │
│                       │                          │
│  ——                   │   LoginForm              │
│                       │                          │
│  "Controle total      │                          │
│   dos seus            │                          │
│   cadastros."         │                          │
│                       │                          │
│  • Diferencial 1      │                          │
│  • Diferencial 2      │                          │
│  • Diferencial 3      │                          │
│                       │                          │
│  © 2026               │                          │
└───────────────────────┴──────────────────────────┘
```

- Em mobile: painel esquerdo some (`hidden lg:flex`), só o formulário aparece
- Logo aparece no painel direito apenas em mobile para manter identidade de marca

---

## Passo 8 — Supabase e Autenticação

### Instalação

```bash
npx nuxi@latest module add supabase
```

### Variáveis de ambiente

O projeto usa `.env` na raiz com as seguintes variáveis (ver `.env.example`):

```
SUPABASE_URL=https://SEU_PROJETO.supabase.co   ← URL base, sem /rest/v1/ no final
SUPABASE_KEY=sua_chave_anonima                  ← chave pública anon do Supabase
```

> O `.env` está no `.gitignore` e nunca vai ao GitHub. O `.env.example` documenta as variáveis sem valores reais.

### Configuração no nuxt.config.ts

O módulo é configurado com `redirect: false` pois os redirecionamentos são feitos manualmente no composable:

```ts
supabase: {
  url: process.env.SUPABASE_URL ?? '',
  key: process.env.SUPABASE_KEY ?? '',
  redirect: false,
}
```

### Composable useAuth (app/composables/useAuth.ts)

Centraliza toda a lógica de autenticação. Os componentes nunca interagem diretamente com o Supabase.

**Retorna:**

| Propriedade | Tipo | Descrição |
|-------------|------|-----------|
| `login` | `(email, senha) => Promise` | Autentica via email/senha, redireciona para `/` em caso de sucesso |
| `carregando` | `Ref<boolean>` | Estado de loading durante a requisição |
| `erro` | `Ref<string>` | Mensagem de erro em pt-BR (vazia se sem erro) |

**Uso:**
```ts
const auth = useAuth()
await auth.login('email@exemplo.com', 'senha123')
```

**Tradução de erros:** as mensagens do Supabase chegam em inglês — o composable possui uma tabela de tradução interna para pt-BR.

**Ações implementadas:** login, logout, criar conta
**Ações pendentes:** recuperação de senha

### Middleware de proteção de rotas (app/middleware/auth.global.ts)

Middleware **global** que roda automaticamente em todas as trocas de rota (sufixo `.global` = sem precisar declarar nas páginas).

**Regras:**

| Situação | Resultado |
|----------|-----------|
| Logado + tentando acessar `/login` | Redireciona para `/` |
| Não logado + tentando acessar qualquer rota protegida | Redireciona para `/login` |

**Rotas públicas** (sem autenticação): apenas `/login` por padrão. Para adicionar novas rotas públicas, inclua o caminho no array `ROTAS_PUBLICAS` no próprio arquivo.

---

## Passo 9 — Módulo de Funcionários

### Tipos (app/types/funcionarios.ts)

Arquivo com os tipos TypeScript que espelham exatamente a tabela `funcionarios` do Supabase.

| Tipo exportado | Descrição |
|----------------|-----------|
| `Funcionario` | Interface completa — todos os campos retornados pelo banco |
| `NovoFuncionario` | Payload de criação — omite `id`, `created_at`, `updated_at` |
| `AtualizarFuncionario` | Payload de atualização — todos os campos opcionais (Partial) |

### Composable useFuncionarios (app/composables/useFuncionarios.ts)

Centraliza todas as operações com a tabela `funcionarios`. As páginas e componentes nunca interagem diretamente com o Supabase.

**Retorna:**

| Propriedade | Tipo | Descrição |
|-------------|------|-----------|
| `funcionarios` | `Ref<Funcionario[]>` | Lista reativa atualizada após cada busca |
| `buscar` | `() => Promise` | Carrega todos os funcionários ordenados por nome |
| `carregando` | `Ref<boolean>` | Estado de loading durante a requisição |
| `erro` | `Ref<string>` | Mensagem de erro da última operação (vazia se sem erro) |

**Uso:**
```ts
const { funcionarios, buscar, carregando, erro } = useFuncionarios()
await buscar() // popula o ref `funcionarios`
```

**Ações implementadas:** buscar (listar todos)
**Ações pendentes:** criar, atualizar, excluir

### Componente FuncionariosTabela (app/components/FuncionariosTabela.vue)

Componente responsável por exibir a listagem de funcionários em formato de tabela. Usa o composable `useFuncionarios` internamente — a página não precisa conhecer o Supabase.

**Colunas exibidas:** Nome, Cargo, E-mail

**Estados tratados:**

| Estado | Comportamento |
|--------|---------------|
| Carregando | Spinner animado com mensagem |
| Erro | Mensagem de erro + botão "Tentar novamente" |
| Vazio | Mensagem quando não há registros |
| Com dados | Tabela com hover por linha e contador de registros |

**Uso:**
```vue
<FuncionariosTabela />
```
O componente busca os dados automaticamente via `onMounted` — não é necessário chamar nada na página.

---

## Estrutura final do projeto

```
SistemaCadastroAuth/
├── app/
│   ├── components/
│   │   ├── BaseButton.vue       ← botão genérico (Base = reutilizável)
│   │   ├── BaseInput.vue        ← input genérico com toggle de senha
│   │   ├── FuncionariosTabela.vue ← tabela de funcionários com estados
│   │   ├── LoginForm.vue        ← formulário de login/cadastro com abas
│   │   ├── LogoutButton.vue     ← botão de logout reutilizável
│   │   ├── TheFooter.vue        ← rodapé (The = singleton)
│   │   ├── TheHeader.vue        ← cabeçalho/menu (The = singleton)
│   │   └── UserWelcome.vue      ← barra de boas-vindas com e-mail e data
│   ├── composables/
│   │   ├── useAuth.ts           ← autenticação (login, estado, erros)
│   │   └── useFuncionarios.ts   ← operações na tabela funcionarios
│   ├── middleware/
│   │   └── auth.global.ts       ← proteção de rotas (global, automático)
│   ├── layouts/
│   │   └── default.vue          ← layout padrão (header + slot + footer)
│   ├── pages/
│   │   ├── index.vue            ← rota /  (lista de funcionários)
│   │   ├── login.vue            ← rota /login  (sem layout)
│   │   └── novocadastro.vue     ← rota /novocadastro  (usa layout default)
│   ├── types/
│   │   └── funcionarios.ts      ← tipos TypeScript da tabela funcionarios
│   └── app.vue                  ← raiz da aplicação
├── public/
├── .env.example               ← template das variáveis de ambiente (vai ao git)
├── nuxt.config.ts             ← configuração do Nuxt + Supabase
├── tailwind.config.ts         ← sistema de cores semântico
├── package.json
└── tsconfig.json
```

---

## Passo 10 — Sistema de Toast (vue-sonner)

### Instalação

```bash
npm install vue-sonner
```

O CSS do vue-sonner é carregado globalmente via `nuxt.config.ts`:

```ts
css: ['vue-sonner/style.css']
```

### Componente TheToaster (app/components/TheToaster.vue)

Singleton que encapsula **toda** a integração com o vue-sonner. Os layouts não conhecem o vue-sonner — apenas usam `<TheToaster />`.

Internamente usa `<component :is="Toaster" />` (em vez de `<Toaster />` direto) para garantir que o Vue use o objeto importado do vue-sonner e não tente resolver por nome global no sistema de auto-import do Nuxt.

Deve ser colocado uma vez em cada ponto de entrada da aplicação:
- `app/layouts/default.vue` — para todas as páginas com layout
- `app/pages/login.vue` — fora do grid, pois está fora do layout padrão

**Regra:** layouts e páginas nunca importam diretamente do vue-sonner. Todo acesso ao toast passa por `TheToaster` (renderização) ou `useToast` (chamadas).

### Composable useToast (app/composables/useToast.ts)

Wrapper do vue-sonner para auto-import. Expõe métodos em português:

| Método | Descrição |
|--------|-----------|
| `sucesso(msg)` | Toast verde — operação concluída |
| `erro(msg)` | Toast vermelho — falha na operação |
| `info(msg)` | Toast neutro — informação |
| `aviso(msg)` | Toast amarelo — atenção |

**Uso:**
```ts
const toast = useToast()
toast.sucesso('Salvo com sucesso!')
toast.erro('Erro ao salvar.')
```

---

## Passo 11 — Formulário de Funcionário

### Componente FuncionarioForm (app/components/FuncionarioForm.vue)

Formulário dual — serve para criar e editar funcionários controlado pela prop `isNovo`.

**Props:**

| Prop | Tipo | Padrão | Descrição |
|------|------|--------|-----------|
| `isNovo` | `boolean` | `true` | `true` = modo criação, `false` = modo edição |

**Campos:** Nome, Cargo, E-mail, Salário (R$), Endereço

**Validação (client-side):** todos os campos são obrigatórios; e-mail valida formato. Os erros aparecem inline abaixo de cada campo via prop `:error` do `BaseInput` — sem submissão ao Supabase se houver campos inválidos.

**Fluxo de criação (`isNovo=true`):**
1. Usuário preenche os campos e clica em **Salvar**
2. Validação local — bloqueia se algum campo inválido
3. Chama `criar()` do `useFuncionarios` → `insert` no Supabase
4. Sucesso → toast verde + formulário resetado
5. Erro → toast vermelho com mensagem em pt-BR

**Props:**

| Prop | Tipo | Padrão | Descrição |
|------|------|--------|-----------|
| `isNovo` | `boolean` | `true` | `true` = modo criação, `false` = modo edição |
| `funcionario` | `Funcionario \| undefined` | — | Dados do funcionário para pré-preencher no modo edição |

Quando `funcionario` é passado, os campos são preenchidos via `watch({ immediate: true })` — funciona tanto na montagem quanto em atualizações reativas do prop.

**Botão condicional:**
- `isNovo=true` → botão **Salvar** (`variant="primary"`) → chama `criar()` → toast + reset + permanece na página
- `isNovo=false` → botão **Salvar alterações** (`variant="primary"`) → chama `atualizar()` → toast + redireciona para `/`

Ambos exibem spinner enquanto aguardam o Supabase (`:loading="carregando"`).

### Tradução de erros do Supabase (useFuncionarios)

A função `traduzirErro()` converte mensagens técnicas do Supabase para pt-BR. Casos cobertos:

| Erro Supabase | Mensagem exibida |
|---------------|-----------------|
| `duplicate key value violates unique constraint "funcionarios_email_key"` | Este e-mail já está cadastrado para outro funcionário. |
| `null value in column "nome"` | O nome do funcionário é obrigatório. |
| `value too long for type character varying` | Um dos campos excede o limite de caracteres permitido. |
| Qualquer outro erro | Erro ao processar a operação. Tente novamente. |

### Página novocadastro (app/pages/novocadastro.vue)

Renderiza `<FuncionarioForm :is-novo="true" />` dentro de um card com título e subtítulo. O `isNovo=true` é sempre fixo nesta página.

---

## Passo 12 — CRUD Completo de Funcionários

### Operações adicionadas ao useFuncionarios

| Função | Descrição |
|--------|-----------|
| `buscarPorId(id)` | Retorna um único funcionário pelo UUID. Usa `.single()` do Supabase. |
| `atualizar(id, dados)` | Atualiza campos de um funcionário existente via `.update().eq('id', id)`. |
| `excluir(id)` | Remove permanentemente um funcionário via `.delete().eq('id', id)`. |

Todas retornam `Promise<boolean>` — `true` em caso de sucesso, `false` em erro (popula `erro.value`).

### Página de edição (app/pages/funcionarios/editar/[id].vue)

Rota dinâmica `/funcionarios/editar/:id` — recebe o UUID via `route.params.id`.

**Estados da página:**

| Estado | Comportamento |
|--------|---------------|
| Carregando | Spinner enquanto `buscarPorId` executa |
| Não encontrado | Mensagem de erro com link para voltar |
| Com dados | Card com identificação do registro + `FuncionarioForm` pré-preenchido |

**Cabeçalho:** título + subtítulo + botão "Voltar" alinhado à direita (via `NuxtLink to="/"`).

### Componente BaseModal (app/components/BaseModal.vue)

Modal genérico reutilizável. Serve como base para qualquer modal do sistema.

**Props:**

| Prop | Tipo | Descrição |
|------|------|-----------|
| `aberto` | `boolean` | Controla visibilidade do modal |

**Emits:** `fechar` — disparado ao clicar no backdrop.

**Implementação:**
- `<Teleport to="body">` — garante que o modal flutue acima de todo o conteúdo, sem problemas de `z-index` com elementos pai
- `<Transition>` com `opacity` — abertura/fechamento suave
- Backdrop com `bg-black/60 backdrop-blur-sm`
- Clique no backdrop emite `fechar`
- Container do conteúdo fica em `z-10` relativo ao backdrop

**Uso:**
```vue
<BaseModal :aberto="modalAberto" @fechar="fecharModal">
  <!-- conteúdo do modal -->
</BaseModal>
```

### Componente FuncionarioModalExcluir (app/components/FuncionarioModalExcluir.vue)

Modal de confirmação específico para exclusão de funcionário. Usa `BaseModal` internamente.

**Props:**

| Prop | Tipo | Descrição |
|------|------|-----------|
| `aberto` | `boolean` | Controla visibilidade |
| `funcionario` | `Funcionario \| null` | Dado do funcionário a ser excluído (exibe o nome na mensagem) |

**Emits:** `fechar` e `confirmar`.

**Layout:**
- Ícone de lixeira em círculo vermelho suave (danger/10 com borda danger/20)
- Título + mensagem com nome do funcionário em destaque
- Botões: **Cancelar** (`variant="ghost"`) e **Excluir** (`variant="danger"`)

### Ícones de ação na FuncionariosTabela

Coluna de ações adicionada ao final de cada linha com dois botões:

| Ícone | Ação | Comportamento |
|-------|------|---------------|
| Lápis | Editar | `NuxtLink` para `/funcionarios/editar/:id` |
| Lixeira | Excluir | Abre `FuncionarioModalExcluir` com o funcionário selecionado |

Ambos mudam de cor no hover: lápis → `text-primary` (laranja), lixeira → `text-danger` (vermelho).

**Fluxo de exclusão:**
1. Clica na lixeira → `abrirModalExcluir(funcionario)` — salva referência e abre modal
2. Modal exibe nome do funcionário + dois botões
3. **Cancelar** → `fecharModal()` — fecha sem nada
4. **Excluir** → `confirmarExclusao()` → chama `excluir(id)` → toast de sucesso → fecha modal → `buscar()` atualiza a lista

---

## Estrutura final do projeto

```
SistemaCadastroAuth/
├── app/
│   ├── components/
│   │   ├── BaseButton.vue              ← botão genérico (Base = reutilizável)
│   │   ├── BaseInput.vue               ← input genérico com toggle de senha
│   │   ├── BaseModal.vue               ← modal genérico flutuante com Teleport
│   │   ├── FuncionarioForm.vue         ← formulário criação/edição de funcionário
│   │   ├── FuncionarioModalExcluir.vue ← modal de confirmação de exclusão
│   │   ├── FuncionariosTabela.vue      ← tabela com ações de editar e excluir
│   │   ├── LoginForm.vue               ← formulário de login/cadastro com abas
│   │   ├── LogoutButton.vue            ← botão de logout reutilizável
│   │   ├── TheFooter.vue               ← rodapé (The = singleton)
│   │   ├── TheHeader.vue               ← cabeçalho/menu (The = singleton)
│   │   ├── TheToaster.vue              ← wrapper do sistema de toast (The = singleton)
│   │   └── UserWelcome.vue             ← barra de boas-vindas com e-mail e data
│   ├── composables/
│   │   ├── useAuth.ts                  ← autenticação (login, estado, erros)
│   │   ├── useFuncionarios.ts          ← CRUD completo da tabela funcionarios
│   │   └── useToast.ts                 ← wrapper do vue-sonner para auto-import
│   ├── middleware/
│   │   └── auth.global.ts              ← proteção de rotas (global, automático)
│   ├── layouts/
│   │   └── default.vue                 ← layout padrão (header + slot + footer)
│   ├── pages/
│   │   ├── funcionarios/
│   │   │   └── editar/
│   │   │       └── [id].vue            ← rota /funcionarios/editar/:id
│   │   ├── index.vue                   ← rota /  (lista de funcionários)
│   │   ├── login.vue                   ← rota /login  (sem layout)
│   │   └── novocadastro.vue            ← rota /novocadastro  (formulário de cadastro)
│   ├── types/
│   │   └── funcionarios.ts             ← tipos TypeScript da tabela funcionarios
│   └── app.vue                         ← raiz da aplicação
├── public/
├── .env.example                   ← template das variáveis de ambiente (vai ao git)
├── nuxt.config.ts                 ← configuração do Nuxt + Supabase + CSS global
├── tailwind.config.ts             ← sistema de cores semântico
├── package.json
└── tsconfig.json
```

---

## Dependências instaladas

| Pacote | Versão | Finalidade |
|--------|--------|------------|
| `nuxt` | `^4.4.7` | Framework principal |
| `vue` | `^3.5.35` | Runtime Vue |
| `vue-router` | `^5.1.0` | Roteamento |
| `@nuxtjs/tailwindcss` | `6.14.0` | Integração Tailwind com Nuxt |
| `@headlessui/vue` | — | Componentes acessíveis sem estilo |
| `@nuxtjs/supabase` | `2.0.9` | Autenticação e banco de dados via Supabase |
| `vue-sonner` | `2.0.9` | Sistema de notificações toast |
