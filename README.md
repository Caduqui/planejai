# Planej.ai — Educador Financeiro Inteligente

Aplicação web de planejamento financeiro pessoal desenvolvida com **React**, **TypeScript**, **Vite**, **Tailwind CSS** e a **API do Google Gemini**. O usuário preenche um formulário multi-step com sua renda, gastos, dívidas e uma meta financeira, e a IA gera um diagnóstico personalizado com sugestões práticas, ideias de renda extra e um plano de ação.

Desafio da DIO: [Desenvolvendo Seu Educador Financeiro Inteligente Com React E IA Generativa](https://github.com/digitalinnovationone/planejai)

## O que o projeto faz

- Formulário multi-step (renda → gastos → dívidas → meta → valor da meta → prazo), com barra de progresso, máscara de moeda e validação de campo obrigatório
- Tema claro/escuro com persistência em `localStorage` (respeitando a preferência do sistema operacional na primeira visita)
- Ao final do formulário, os dados são salvos no `localStorage` e o usuário é redirecionado para a página de resultados
- Página de resultados com cards de renda, gastos, dívidas, meta e economia mensal necessária
- Integração com a **API do Gemini**: um prompt estruturado é montado com os dados da simulação e a IA retorna um JSON com diagnóstico de viabilidade, sugestões, ideias de renda extra, sugestões de investimento e uma mensagem motivacional
- Estados de carregamento (skeleton) e erro (com botão de tentar novamente), e proteção contra chamadas duplicadas à API (importante no React Strict Mode)
- O insight gerado é salvo junto da simulação, evitando nova chamada à API ao revisitar a página

### Melhorias implementadas: Desafio 1 e Desafio 2

**Desafio 1 — Histórico de Simulações**

- Nova rota `/historico` que lista todas as simulações salvas, com data, meta, economia necessária e status de viabilidade (quando o insight já foi gerado)
- Botão **Ver detalhes** navega para a página de resultados daquela simulação específica (reaproveitando o insight já gerado, sem nova chamada à IA)
- Botão de **excluir** remove a simulação do `localStorage` e da lista
- Estado vazio (empty state) quando ainda não há nenhuma simulação salva

**Desafio 2 — Conversando com o Educador Financeiro**

- Campo de texto dentro do `AIInsightCard` para o usuário fazer perguntas sobre a própria simulação
- A IA responde em texto simples (sem JSON/markdown), sempre considerando os dados da simulação e o histórico da conversa
- Scroll automático para a última mensagem sempre que a IA responde
- Feedback de carregamento (indicador de "digitando") e de erro (com mensagem clara)
- Não há limite de perguntas por simulação
- Todo o histórico de perguntas e respostas fica visível na tela, com bolhas diferenciando usuário e IA
- As conversas são salvas por simulação no `localStorage` e recuperadas ao reabrir a página de resultados

## Tecnologias usadas

- React 18 + TypeScript
- Vite
- React Router DOM (rotas client-side)
- Tailwind CSS v4
- Lucide React (ícones)
- react-loading-skeleton (estado de carregamento)
- API do Google Gemini (`gemini-flash-latest`)

## Como executar

1. Instale as dependências:

   ```bash
   npm install
   ```

2. Copie o arquivo de exemplo de variáveis de ambiente e adicione sua chave do Gemini:

   ```bash
   cp .env.example .env.local
   ```

   Edite `.env.local` e defina:

   ```
   VITE_GEMINI_API_KEY=sua_chave_aqui
   ```

   Para obter uma chave gratuita: acesse o [Google AI Studio](https://aistudio.google.com/), clique em **Get API Key** → **Criar chave de API**.

3. Rode o servidor de desenvolvimento:

   ```bash
   npm run dev
   ```

4. Acesse `http://localhost:5173`.

> Sem a chave do Gemini configurada, o restante da aplicação (formulário, tema, histórico, cálculo de economia mensal) funciona normalmente — apenas o card de insights da IA mostrará uma mensagem de erro pedindo para configurar a chave.

## Como testar o fluxo principal

1. Na tela inicial, preencha os 6 passos do formulário (renda, gastos, dívidas, nome da meta, valor da meta, prazo em meses)
2. Ao concluir, você será redirecionado para `/resultado/:id` com os cards de resumo e o diagnóstico gerado pela IA
3. Clique em **Histórico** no cabeçalho para ver todas as simulações salvas, revisitar uma delas ou excluí-la
4. Alterne o tema claro/escuro pelo ícone de sol/lua no cabeçalho — a preferência é mantida ao recarregar a página

## O que aprendi durante o desafio

- Como estruturar um formulário multi-step em React controlando estado, validação e navegação entre passos, usando a prop key para resetar o estado interno do componente ao trocar de pergunta
- Como montar um prompt estruturado para IA generativa defininindo papel, contexto de exibição, dados estruturados, schema de saída em JSON e critérios objetivos para campos enumerados
- Como evitar chamadas duplicadas de API em efeitos do React (por causa do Strict Mode, que monta componentes duas vezes em desenvolvimento) usando uma ref como flag de controle
- Como persistir e recuperar dados estruturados no localStorage, incluindo geração de IDs únicos com `crypto.randomUUID()` e cache do resultado da IA para evitar chamadas repetidas
- Como o Tailwind CSS v4 registra tokens de design via `@theme`, permitindo alternar temas apenas trocando variáveis CSS via atributo `data-theme`
- Como estruturar uma conversa de chat com IA generativa: manter o histórico de mensagens no estado e no `localStorage`, montar prompts que incluem o contexto acumulado da conversa, e rolar a tela automaticamente para a mensagem mais recente com `scrollIntoView`
