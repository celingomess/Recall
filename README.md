# 🧠 Recall — Spaced Repetition & AI Flashcards

> Plataforma web de alta performance para estudos e preparação para concursos públicos com flashcards 3D interativos, repetição espaçada (Algoritmo SuperMemo-2), síntese inteligente por IA e organização por pastas de disciplinas.

---

## ⚡ Tecnologias Utilizadas

- **Core Framework**: [React 18](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/) + [Vite](https://vitejs.dev/)
- **Estilização**: [Tailwind CSS v4](https://tailwindcss.com/)
- **Animações 3D & Gestos**: [Framer Motion](https://www.framer.com/motion/)
- **Gerenciamento de Estado**: [Zustand](https://zustand-demo.pmnd.rs/) (com middleware de persistência em `localStorage`)
- **Requisições Assíncronas**: [TanStack Query v5](https://tanstack.com/query/latest)
- **Ícones**: [Lucide React](https://lucide.dev/)

---

## ✨ Principais Funcionalidades

### 🧠 Algoritmo de Repetição Espaçada (SuperMemo-2)
- Ajuste dinâmico de **Ease Factor**, **Intervalo** e **Repetições consecutivas** conforme o nível de retenção do estudante.
- Selos automáticos de pendência diária (**`X para revisar hoje`** vs **`Em dia`**).

### 🤖 Motor Inteligente de IA & Leitor de Resumos
- Importação direta de resumos de aula e apostilas em **PDF**, **TXT** ou texto colado.
- Sanitizador de stream binário (`sanitizePDFText`) que elimina ruídos e produz cartões **100% legíveis e inéditos**.
- Matrizes integradas para **Lógica & Raciocínio**, **Desenvolvimento Web**, **DevOps** e **Direito**.

### 📁 Pastas e Sub-pastas por Disciplina (Concursos)
- Organização em árvore para editais (`Concurso ➔ Disciplinas / Áreas ➔ Baralhos`).
- Navegação por **Breadcrumbs** interativos para navegação rápida entre matérias.

### 🏆 Gamificação Elegante
- **Anel de Progresso**: Visual inspirada em metas diárias (ex: 50 cartões/dia).
- **Badges de Conquistas**: Marcos minimalistas em ícones vetoriais (*Semana Perfeita*, *Mestre da Retenção*, *Maratonista*).
- **Níveis Semânticos de Maestria**: Indicadores em tempo real (*Atenção Necessária*, *Em Evolução*, *Domínio*).

### ⌨️ Navegação por Teclado & Gestos Swipe
- `Espaço`: Vira o cartão (Frente ↔ Verso).
- `1` (Errei), `2` (Difícil), `3` (Bom), `4` (Fácil).
- Gestos físicos de arrastar (Swipe) para a esquerda (Erro) ou direita (Acerto).

---

## 🚀 Como Executar o Projeto Localmente

### Pré-requisitos
- [Node.js](https://nodejs.org/) (versão 18 ou superior)
- [npm](https://www.npmjs.com/) ou [yarn](https://yarnpkg.com/)

### Passo a Passo

```bash
# 1. Clone o repositório
git clone https://github.com/celingomess/Recall.git

# 2. Acesse a pasta do projeto
cd Recall

# 3. Instale as dependências
npm install

# 4. Inicie o servidor de desenvolvimento
npm run dev
```

Abra o navegador no endereço `http://localhost:5173`.

---

## 🛠️ Build de Produção

Para gerar os arquivos otimizados de produção:

```bash
npm run build
```

---

## 📄 Licença

Este projeto é disponibilizado sob a licença MIT.
