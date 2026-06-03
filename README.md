# Logos Analytics - Strategic Intelligence Landing Page

Esta é a página institucional da **Logos Analytics**, uma boutique de inteligência estratégica especializada em desenhar estruturas analíticas de alto nível. O projeto foi projetado com uma estética premium e minimalista (tema escuro com detalhes em verde-neon), micro-animações interativas e visualizações de dados dinâmicas.

---

## 🌟 Principais Funcionalidades

### 1. **Nossa Metodologia (Scroll Animado & Abas)**
- Uma seção dinâmica de quatro estágios que acompanha o progresso de rolagem do usuário para alternar as abas ativas.
- **Logos Analytical Engine**: Um gráfico vetorial animado interativo desenvolvido em SVG + Framer Motion. Ele simula o fluxo de dados em tempo real, onde as fontes de entrada (*Estatística*, *Tecnologia* e *Negócios*) passam pelo motor central para gerar saídas estratégicas (*Faturamento*, *Eficiência* e *Decisões baseadas em fatos*).
- **Métricas de Crescimento**: Gráfico de linha interativo em SVG mostrando o ROI e a evolução operacional, permitindo que o usuário explore detalhes de cada mês ao passar o mouse.
- **Estatísticas Rápidas**: Contadores numéricos dinâmicos com animação de incremento contínuo ao carregar a tela.

### 2. **Wizard Interativo (Diagnóstico Data-Driven)**
- Um assistente interativo em etapas que ajuda os clientes C-levels a avaliarem o nível de maturidade analítica e coleta de dados de suas empresas, entregando uma recomendação final personalizada.

### 3. **Design System Premium**
- Cartões com efeito de vidro reflexivo (*glassmorphism*).
- Gradientes suaves baseados nas cores da marca (Verde-neon `#7fee64` e Tons de Dark `#030303`).
- Tipografia de alta legibilidade.

---

## 🛠️ Stack Tecnológico

O projeto foi construído usando tecnologias modernas de desenvolvimento web de alta performance:

*   **Core:** [React 19](https://react.dev/) com [TypeScript](https://www.typescriptlang.org/)
*   **Ferramenta de Build:** [Vite 8](https://vite.dev/) (Rápido HMR e bundling otimizado)
*   **Estilização:** [Tailwind CSS v4](https://tailwindcss.com/) (Estilização utilitária de última geração com alta performance de compilação)
*   **Animações:** [Framer Motion](https://www.framer.com/motion/) (Transições fluidas, caminhos de linha desenhados e física de partículas)
*   **Ícones:** [Lucide React](https://lucide.dev/) (Ícones vetoriais modernos e leves)

---

## 🚀 Como Executar o Projeto Localmente

### 1. Pré-requisitos
Certifique-se de ter o [Node.js](https://nodejs.org/) instalado em sua máquina.

### 2. Instalar Dependências
Instale todos os pacotes necessários listados no `package.json`:
```bash
npm install
```

### 3. Executar o Servidor de Desenvolvimento
Inicie o ambiente de desenvolvimento local com Hot Module Replacement (HMR):
```bash
npm run dev
```
Abra o endereço [http://localhost:5173](http://localhost:5173) no seu navegador para visualizar a página.

### 4. Compilar para Produção
Para gerar os arquivos otimizados e minificados para o deploy de produção:
```bash
npm run build
```
O build final será gerado dentro da pasta `/dist`.

### 5. Pré-visualizar Build de Produção
Para testar localmente os arquivos gerados do build de produção:
```bash
npm run preview
```
