# 🍳 PalmirinhIA

Assistente virtual culinária inspirada na saudosa Palmirinha, desenvolvida com inteligência artificial para facilitar o dia a dia na cozinha.

## Funcionalidades

- Chat inteligente especializado em culinária.
- Reconhecimento de alimentos por imagens.
- Reconhecimento de fala e respostas por voz.
- Listas de compras interativas.
- Histórico de conversas e receitas favoritas.

## Tecnologias

- HTML5, CSS3 e JavaScript Vanilla.
- Azure OpenAI — GPT-4.1-mini (API Responses).
- Azure Speech Services (SDK JavaScript via CDN).
- LocalStorage para persistência local.

## Como executar

1. Clone o repositório.
2. Abra o projeto no Visual Studio Code.
3. Certifique-se de que o arquivo `.env` na raiz contém as configurações públicas (`AZURE_OPENAI_ENDPOINT`, `AZURE_OPENAI_MODEL`, `AZURE_SPEECH_REGION`, `AZURE_SPEECH_VOICE`).
4. Abra o `index.html` e clique em **Go Live** (extensão Live Server).
5. Clique em **Entrar** no menu lateral para inserir suas chaves do Azure OpenAI e Azure Speech Services.

## Segurança

As credenciais das APIs são armazenadas no arquivo `.env` e não devem ser compartilhadas.

## Sobre

Projeto acadêmico do Senai de Mogi das Cruzes voltado ao desenvolvimento web e à inteligência artificial generativa.

