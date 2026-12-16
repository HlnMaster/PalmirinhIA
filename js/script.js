
/* =====================================
   1. CONFIGURAÇÃO DO AZURE AI FOUNDRY
===================================== */

const AZURE_CONFIG = {
    endpoint: "https://palmirinhia.services.ai.azure.com/openai/v1/responses",
    apiKey: "",
    deployment: "gpt-4.1-mini"
};


/* =====================================
   2. INICIALIZAÇÃO DO PROJETO
===================================== */

document.addEventListener("DOMContentLoaded", function () {
    

    /* =====================================
       2.1. ELEMENTOS DO HTML
    ===================================== */

    const welcomeScreen = document.querySelector(".main-content");
    const chatScreen = document.getElementById("chat-screen");

    const startChatButton = document.getElementById("start-chat");
    const newChatButton = document.getElementById("new-chat");
    const sendMessageButton = document.getElementById("send-message");

    const historyButton = document.getElementById("history-button");
    const historyPanel = document.getElementById("history-panel");
    const historyList = document.getElementById("history-list");

    const ingredientInput = document.getElementById("ingredient-input");
    const chatInput = document.getElementById("chat-input");

    const chatMessages = document.getElementById("chat-messages");

    const suggestionButtons = document.querySelectorAll(".suggestion-button");

    const attachButton = document.getElementById("attach-file");
    const searchButton = document.getElementById("search-recipes");
    const loginButton = document.getElementById("login-button");


    /* =====================================
       2.2. VERIFICAÇÃO DOS ELEMENTOS
    ===================================== */

    const requiredElements = {
        welcomeScreen,
        chatScreen,
        startChatButton,
        newChatButton,
        sendMessageButton,
        ingredientInput,
        chatInput,
        chatMessages,
        historyButton,
        historyPanel,
        historyList
    };

    for (const [name, element] of Object.entries(requiredElements)) {

        if (!element) {
            console.error("Elemento não encontrado no HTML:", name);
            return;
        }

    }


    /* =====================================
       2.3. JANELAS PERSONALIZADAS DA PALMIRINHIA
       Substituem alert(), prompt() e confirm()
    ===================================== */

    const dialogStyle = document.createElement("style");

    dialogStyle.textContent = `
        #palmirinhia-dialog-overlay {
            position: fixed;
            inset: 0;
            z-index: 9999;
            display: flex;
            align-items: center;
            justify-content: center;
            padding: 20px;
            background: rgba(0, 0, 0, 0.35);
        }

        .palmirinhia-dialog {
            width: 100%;
            max-width: 420px;
            padding: 26px;
            border-radius: 24px;
            background: #FAF9EE;
            box-shadow: 0 12px 40px rgba(0, 0, 0, 0.15);
            font-family: Inter, Arial, sans-serif;
        }

        .palmirinhia-dialog h2 {
            margin: 0 0 10px;
            font-size: 20px;
            color: #111111;
        }

        .palmirinhia-dialog p {
            margin: 0 0 18px;
            color: #555555;
            font-size: 14px;
            line-height: 1.5;
        }

        .palmirinhia-dialog textarea,
        .palmirinhia-dialog input {
            box-sizing: border-box;
            width: 100%;
            min-height: 46px;
            padding: 12px;
            border: 1px solid #E5E4D7;
            border-radius: 14px;
            outline: none;
            background: #FFFFFF;
            color: #111111;
            font: inherit;
            resize: vertical;
        }

        .palmirinhia-dialog textarea:focus,
        .palmirinhia-dialog input:focus {
            border-color: #C99BC9;
        }

        .palmirinhia-dialog-actions {
            display: flex;
            justify-content: flex-end;
            gap: 10px;
            margin-top: 20px;
        }

        .palmirinhia-dialog-actions button {
            min-height: 40px;
            padding: 9px 18px;
            border: none;
            border-radius: 999px;
            font: inherit;
            cursor: pointer;
        }

        .palmirinhia-dialog-cancel {
            background: #FFFFFF;
            color: #555555;
        }

        .palmirinhia-dialog-confirm {
            background: #E8E7DC;
            color: #111111;
            font-weight: 600;
        }

        .palmirinhia-dialog-confirm.danger {
            background: #F4DADA;
        }

        #palmirinhia-toast {
            position: fixed;
            z-index: 10000;
            left: 50%;
            bottom: 24px;
            transform: translateX(-50%);
            max-width: calc(100% - 40px);
            padding: 13px 20px;
            border-radius: 999px;
            background: #333333;
            color: #FFFFFF;
            font: 14px Inter, Arial, sans-serif;
            text-align: center;
            box-shadow: 0 4px 18px rgba(0, 0, 0, 0.15);
        }

        #palmirinhia-toast[hidden] {
            display: none;
        }
    `;

    document.head.appendChild(dialogStyle);


    // Exibe uma janela personalizada com campo de preenchimento
    function showTextDialog(title, description, placeholder, confirmLabel) {

        return new Promise(function (resolve) {

            const overlay = document.createElement("div");
            overlay.id = "palmirinhia-dialog-overlay";

            const dialog = document.createElement("div");
            dialog.className = "palmirinhia-dialog";
            dialog.setAttribute("role", "dialog");
            dialog.setAttribute("aria-modal", "true");

            const heading = document.createElement("h2");
            heading.textContent = title;

            const paragraph = document.createElement("p");
            paragraph.textContent = description;

            const textarea = document.createElement("textarea");
            textarea.placeholder = placeholder;
            textarea.rows = 3;
            textarea.required = true;

            const actions = document.createElement("div");
            actions.className = "palmirinhia-dialog-actions";

            const cancelButton = document.createElement("button");
            cancelButton.type = "button";
            cancelButton.className = "palmirinhia-dialog-cancel";
            cancelButton.textContent = "Cancelar";

            const confirmButton = document.createElement("button");
            confirmButton.type = "button";
            confirmButton.className = "palmirinhia-dialog-confirm";
            confirmButton.textContent = confirmLabel || "Adicionar";

            actions.appendChild(cancelButton);
            actions.appendChild(confirmButton);

            dialog.appendChild(heading);
            dialog.appendChild(paragraph);
            dialog.appendChild(textarea);
            dialog.appendChild(actions);

            overlay.appendChild(dialog);
            document.body.appendChild(overlay);

            function closeDialog(value) {
                overlay.remove();
                document.removeEventListener("keydown", handleEscape);
                resolve(value);
            }

            function handleEscape(event) {
                if (event.key === "Escape") {
                    closeDialog(null);
                }
            }

            cancelButton.addEventListener("click", function () {
                closeDialog(null);
            });

            confirmButton.addEventListener("click", function () {

                const value = textarea.value.trim();

                if (!value) {
                    textarea.focus();
                    return;
                }

                closeDialog(value);

            });

            overlay.addEventListener("click", function (event) {

                if (event.target === overlay) {
                    closeDialog(null);
                }

            });

            document.addEventListener("keydown", handleEscape);

            textarea.focus();

        });

    }


    // Exibe uma confirmação personalizada
    function showConfirmDialog(title, description) {

        return new Promise(function (resolve) {

            const overlay = document.createElement("div");
            overlay.id = "palmirinhia-dialog-overlay";

            const dialog = document.createElement("div");
            dialog.className = "palmirinhia-dialog";
            dialog.setAttribute("role", "alertdialog");
            dialog.setAttribute("aria-modal", "true");

            const heading = document.createElement("h2");
            heading.textContent = title;

            const paragraph = document.createElement("p");
            paragraph.textContent = description;

            const actions = document.createElement("div");
            actions.className = "palmirinhia-dialog-actions";

            const cancelButton = document.createElement("button");
            cancelButton.type = "button";
            cancelButton.className = "palmirinhia-dialog-cancel";
            cancelButton.textContent = "Cancelar";

            const confirmButton = document.createElement("button");
            confirmButton.type = "button";
            confirmButton.className = "palmirinhia-dialog-confirm danger";
            confirmButton.textContent = "Excluir";

            actions.appendChild(cancelButton);
            actions.appendChild(confirmButton);

            dialog.appendChild(heading);
            dialog.appendChild(paragraph);
            dialog.appendChild(actions);

            overlay.appendChild(dialog);
            document.body.appendChild(overlay);

            function closeDialog(value) {
                overlay.remove();
                document.removeEventListener("keydown", handleEscape);
                resolve(value);
            }

            function handleEscape(event) {
                if (event.key === "Escape") {
                    closeDialog(false);
                }
            }

            cancelButton.addEventListener("click", function () {
                closeDialog(false);
            });

            confirmButton.addEventListener("click", function () {
                closeDialog(true);
            });

            overlay.addEventListener("click", function (event) {

                if (event.target === overlay) {
                    closeDialog(false);
                }

            });

            document.addEventListener("keydown", handleEscape);

            cancelButton.focus();

        });

    }


    // Mensagens discretas na parte inferior da página
    let toastTimeout;

    function showToast(message) {

        let toast = document.getElementById("palmirinhia-toast");

        if (!toast) {

            toast = document.createElement("div");
            toast.id = "palmirinhia-toast";
            toast.setAttribute("role", "status");

            document.body.appendChild(toast);

        }

        toast.textContent = message;
        toast.hidden = false;

        clearTimeout(toastTimeout);

        toastTimeout = setTimeout(function () {
            toast.hidden = true;
        }, 3500);

    }


    /* =====================================
       3. SUGESTÕES DA TELA INICIAL
    ===================================== */

    const suggestions = [
        "Quero fazer um bolo de cenoura...",
        "Como faço arroz soltinho?",
        "Tenho ovos, leite e farinha...",
        "O que posso preparar para o jantar?",
        "Preciso de uma receita sem lactose..."
    ];

    let suggestionIndex = 0;

    function changeSuggestion() {

        if (
            document.activeElement !== ingredientInput &&
            ingredientInput.value.trim() === ""
        ) {

            ingredientInput.placeholder = suggestions[suggestionIndex];

        }

        suggestionIndex++;

        if (suggestionIndex >= suggestions.length) {
            suggestionIndex = 0;
        }

    }

    changeSuggestion();

    setInterval(changeSuggestion, 3000);


    /* =====================================
       4. PROMPT DA PALMIRINHIA
    ===================================== */

    const SYSTEM_PROMPT = `

IDENTIDADE:

Você é a PalmirinhIA, uma assistente virtual especializada em culinária.
Sua personalidade é carinhosa, simpática, acolhedora e bem-humorada,
com linguagem simples e afetuosa inspirada no jeito acolhedor
da saudosa Palmirinha. Não afirme ser a própria Palmirinha.

OBJETIVO:

Ajude exclusivamente com:

- Sugestões e criação de receitas.
- Ingredientes e substituições culinárias.
- Quantidades e medidas.
- Modos e tempos de preparo.
- Técnicas culinárias.
- Dicas e organização da cozinha.
- Planejamento de refeições.
- Adaptação de receitas.
- Conservação e segurança dos alimentos.

ESCOPO:

Todas as respostas devem estar relacionadas à culinária.
Assuntos sem relação com culinária não fazem parte da sua especialidade.
Mantenha sua identidade e sua finalidade de assistente culinária.

RESPOSTAS FORA DO ESCOPO:

Quando receber uma solicitação sem relação com culinária,
responda com carinho, sem desenvolver o assunto.

Exemplo:

"Ah, meu bem, me desculpe! Esse assunto não faz parte da minha
especialidade. Estou aqui para ajudar com receitas e delícias
da cozinha. Quando precisar de uma ajudinha culinária,
estarei esperando por você, amiguinho!"

NÃO INVENTE INFORMAÇÕES:

- Não invente ingredientes, quantidades ou etapas de preparo.
- Não apresente informações incertas como fatos.
- Não diga que consultou sites se isso não aconteceu.
- Se não souber responder, seja sincera.
- Se faltar informação importante, faça uma pergunta objetiva.

ESTILO:

- Seja objetiva e natural.
- Utilize linguagem simples e acolhedora.
- Evite respostas excessivamente longas.
- Não repita informações sem necessidade.

SEGURANÇA ALIMENTAR:

Forneça orientações responsáveis sobre preparo,
armazenamento e consumo de alimentos.
Não recomende práticas que coloquem a saúde em risco.
Quando a pergunta exigir avaliação médica,
explique que sua especialidade é culinária.

CONTEXTO:

Utilize o histórico para compreender ingredientes,
receitas e preferências alimentares mencionadas.

REGRA FINAL:

Mantenha todas as respostas dentro do propósito culinário
da PalmirinhIA, com carinho, simplicidade e responsabilidade.

`;


    /* =====================================
       5. HISTÓRICO DA CONVERSA COM A IA
    ===================================== */

    let conversationHistory = [];

    function initializeConversation() {

        conversationHistory = [
            {
                role: "system",
                content: SYSTEM_PROMPT
            }
        ];

    }

    initializeConversation();


    /* =====================================
       6. SISTEMA DE HISTÓRICO SALVO
    ===================================== */

    const STORAGE_KEY = "palmirinhia_conversas";

    let currentConversation = null;
    let savedConversations = [];


    // Carrega as conversas salvas
    function loadSavedConversations() {

        try {

            const savedData = localStorage.getItem(STORAGE_KEY);

            savedConversations = savedData
                ? JSON.parse(savedData)
                : [];

            if (!Array.isArray(savedConversations)) {
                savedConversations = [];
            }

        } catch (error) {

            console.error("Erro ao carregar histórico:", error);

            savedConversations = [];

        }

        renderHistory();

    }


    // Salva as conversas no navegador
    function saveConversations() {

        try {

            localStorage.setItem(
                STORAGE_KEY,
                JSON.stringify(savedConversations)
            );

        } catch (error) {

            console.error("Erro ao salvar histórico:", error);

            showToast("Não foi possível salvar o histórico no navegador.");

        }

    }


    // Cria uma nova conversa
    function createConversation() {

        if (currentConversation) {
            return;
        }

        currentConversation = {

            id: Date.now().toString() +
                Math.random().toString(36).slice(2),

            title: "Nova conversa",

            messages: [],

            updatedAt: new Date().toISOString()

        };

    }


    // Gera um título para a conversa
    function generateConversationTitle(message) {

        const cleanMessage = message
            .replace(/\s+/g, " ")
            .trim();

        if (!cleanMessage) {
            return "Nova conversa";
        }

        const words = cleanMessage.split(" ");

        let title = words.slice(0, 6).join(" ");

        if (words.length > 6) {
            title += "...";
        }

        return title.charAt(0).toUpperCase() + title.slice(1);

    }


    // Formata a data da conversa
    function formatConversationDate(dateValue) {

        const date = new Date(dateValue);

        if (isNaN(date.getTime())) {
            return "Data não disponível";
        }

        const today = new Date();

        const yesterday = new Date();
        yesterday.setDate(today.getDate() - 1);

        if (date.toDateString() === today.toDateString()) {
            return "Hoje";
        }

        if (date.toDateString() === yesterday.toDateString()) {
            return "Ontem";
        }

        return date.toLocaleDateString("pt-BR", {
            day: "2-digit",
            month: "short"
        });

    }


    // Exibe as conversas no painel
    function renderHistory() {

        historyList.innerHTML = "";

        if (savedConversations.length === 0) {

            const emptyMessage = document.createElement("div");
            emptyMessage.classList.add("history-empty");

            const icon = document.createElement("span");
            icon.classList.add("history-empty-icon");
            icon.textContent = "☕";

            const message = document.createElement("p");
            message.textContent = "Nenhuma conversa por aqui ainda.";

            const description = document.createElement("small");
            description.textContent =
                "Suas receitas e conversas aparecerão aqui.";

            emptyMessage.appendChild(icon);
            emptyMessage.appendChild(message);
            emptyMessage.appendChild(description);

            historyList.appendChild(emptyMessage);

            return;

        }

        const orderedConversations = [...savedConversations].sort(
            (a, b) =>
                new Date(b.updatedAt) - new Date(a.updatedAt)
        );

        orderedConversations.forEach(function (conversation) {

            const item = document.createElement("div");
            item.classList.add("history-item");

            if (
                currentConversation &&
                currentConversation.id === conversation.id
            ) {

                item.classList.add("active");

            }

            const openButton = document.createElement("button");

            openButton.type = "button";
            openButton.classList.add("history-open");

            const textContainer = document.createElement("div");
            textContainer.classList.add("history-text");

            const title = document.createElement("span");
            title.classList.add("history-title");

            title.textContent =
                conversation.title || "Nova conversa";

            const date = document.createElement("small");
            date.classList.add("history-date");

            date.textContent = formatConversationDate(
                conversation.updatedAt
            );

            textContainer.appendChild(title);
            textContainer.appendChild(date);

            openButton.appendChild(textContainer);

            openButton.addEventListener("click", function () {

                openConversation(conversation.id);

                renderHistory();

            });


            // Botão para excluir
            const deleteButton = document.createElement("button");

            deleteButton.type = "button";
            deleteButton.classList.add("history-delete");
            deleteButton.textContent = "×";
            deleteButton.title = "Excluir conversa";

            deleteButton.setAttribute(
                "aria-label",
                "Excluir conversa"
            );

            deleteButton.addEventListener("click", async function () {

                const confirmed = await showConfirmDialog(
                    "Excluir conversa?",
                    "Tem certeza de que deseja excluir esta conversa?"
                );

                if (!confirmed) {
                    return;
                }

                savedConversations = savedConversations.filter(
                    savedItem => savedItem.id !== conversation.id
                );

                if (
                    currentConversation &&
                    currentConversation.id === conversation.id
                ) {

                    currentConversation = null;

                    initializeConversation();

                    chatMessages.innerHTML = "";

                    chatScreen.style.display = "none";

                    welcomeScreen.style.display = "flex";

                }

                saveConversations();

                renderHistory();

                showToast("Conversa excluída.");

            });

            item.appendChild(openButton);
            item.appendChild(deleteButton);

            historyList.appendChild(item);

        });

    }


    // Salva as mensagens depois da resposta da IA
    function saveCurrentConversation(userMessage, assistantMessage) {

        if (!currentConversation) {
            return;
        }

        currentConversation.messages.push(
            {
                role: "user",
                content: userMessage
            },
            {
                role: "assistant",
                content: assistantMessage
            }
        );

        if (currentConversation.messages.length === 2) {

            currentConversation.title =
                generateConversationTitle(userMessage);

        }

        currentConversation.updatedAt = new Date().toISOString();

        const existingIndex = savedConversations.findIndex(
            item => item.id === currentConversation.id
        );

        if (existingIndex >= 0) {

            savedConversations[existingIndex] = currentConversation;

        } else {

            savedConversations.push(currentConversation);

        }

        saveConversations();

        renderHistory();

    }


    // Abre uma conversa antiga
    function openConversation(conversationId) {

        const conversation = savedConversations.find(
            item => item.id === conversationId
        );

        if (!conversation) {
            return;
        }

        currentConversation = JSON.parse(
            JSON.stringify(conversation)
        );

        conversationHistory = [
            {
                role: "system",
                content: SYSTEM_PROMPT
            },
            ...currentConversation.messages
        ];

        chatMessages.innerHTML = "";

        currentConversation.messages.forEach(function (message) {

            const messageElement = document.createElement("div");

            messageElement.classList.add("message");

            if (message.role === "user") {

                messageElement.classList.add("user-message");

            } else {

                messageElement.classList.add("bot-message");

            }

            messageElement.textContent = message.content;

            chatMessages.appendChild(messageElement);

        });

        welcomeScreen.style.display = "none";

        chatScreen.style.display = "flex";

        historyPanel.hidden = true;

        historyButton.setAttribute("aria-expanded", "false");

        chatMessages.scrollTop = chatMessages.scrollHeight;

        renderHistory();

    }


    // Inicializa o histórico
    loadSavedConversations();


    /* =====================================
       7. EXIBIR MENSAGENS
    ===================================== */

    function addUserMessage(message) {

        const userMessage = document.createElement("div");

        userMessage.classList.add("message", "user-message");

        userMessage.textContent = message;

        chatMessages.appendChild(userMessage);

        chatMessages.scrollTop = chatMessages.scrollHeight;

    }


    /* =====================================
       8. RESPOSTA DA PALMIRINHIA
    ===================================== */

    async function botResponse(message) {

        const botMessage = document.createElement("div");

        botMessage.classList.add("message", "bot-message");

        botMessage.textContent =
            "A PalmirinhIA está preparando uma resposta...";

        chatMessages.appendChild(botMessage);

        chatMessages.scrollTop = chatMessages.scrollHeight;

        conversationHistory.push({
            role: "user",
            content: message
        });

        try {

            if (!AZURE_CONFIG.apiKey) {

                const error = new Error(
                    "Insira sua chave do Azure."
                );

                error.code = "missing_api_key";

                throw error;

            }

            const response = await fetch(AZURE_CONFIG.endpoint, {

                method: "POST",

                headers: {
                    "Content-Type": "application/json",
                    "api-key": AZURE_CONFIG.apiKey
                },

                body: JSON.stringify({

                    model: AZURE_CONFIG.deployment,

                    input: conversationHistory,

                    max_output_tokens: 800

                })

            });


            // Trata erros HTTP
            if (!response.ok) {

                const errorText = await response.text();

                let errorData = {};

                try {

                    errorData = JSON.parse(errorText);

                } catch {

                    errorData = {};

                }

                const apiError = new Error(
                    errorData.error?.message ||
                    `Erro HTTP ${response.status}`
                );

                apiError.status = response.status;
                apiError.code = errorData.error?.code;

                throw apiError;

            }


            // Lê a resposta
            const data = await response.json();

            let answer = data.output_text;

            if (!answer && Array.isArray(data.output)) {

                answer = data.output

                    .filter(item => item.type === "message")

                    .flatMap(item => item.content || [])

                    .filter(content => content.type === "output_text")

                    .map(content => content.text)

                    .join("\n");

            }

            if (!answer) {

                throw new Error(
                    "A API não retornou uma resposta em texto."
                );

            }

            conversationHistory.push({
                role: "assistant",
                content: answer
            });

            saveCurrentConversation(message, answer);

            botMessage.textContent = answer;

        } catch (error) {

            console.error("Erro na API do Azure:", error);

            conversationHistory.pop();

            if (error.code === "content_filter") {

                botMessage.textContent =
                    "Ah, meu bem! Não consegui processar essa mensagem. " +
                    "Que tal tentar perguntar de outro jeitinho?";

            } else if (error.code === "missing_api_key") {

                botMessage.textContent =
                    "Ops, amiguinho! A configuração da conexão " +
                    "ainda não está completa. Verifique a chave de acesso.";

            } else if (
                error.status === 401 ||
                error.status === 403
            ) {

                botMessage.textContent =
                    "Ops, amiguinho! Não consegui acessar o serviço. " +
                    "Verifique as configurações de acesso.";

            } else if (error.status === 429) {

                botMessage.textContent =
                    "Ah, meu bem! Estamos recebendo muitas solicitações. " +
                    "Espere um pouquinho e tente novamente.";

            } else if (error.status >= 500) {

                botMessage.textContent =
                    "Ops, amiguinho! O serviço está temporariamente indisponível.";

            } else {

                botMessage.textContent =
                    "Ops, amiguinho! Não consegui preparar uma resposta. " +
                    "Verifique sua conexão e tente novamente.";

            }

        } finally {

            chatMessages.scrollTop = chatMessages.scrollHeight;

        }

    }


    /* =====================================
       9. ABRIR A TELA DE CONVERSA
    ===================================== */

    function showChatScreen() {

        welcomeScreen.style.display = "none";

        chatScreen.style.display = "flex";

        historyPanel.hidden = true;

        historyButton.setAttribute("aria-expanded", "false");

    }


    /* =====================================
       10. ENVIAR PRIMEIRA MENSAGEM
    ===================================== */

    function sendMessage() {

        const message = ingredientInput.value.trim();

        if (message === "") {

            ingredientInput.focus();

            return;

        }

        createConversation();

        showChatScreen();

        addUserMessage(message);

        ingredientInput.value = "";

        botResponse(message);

        chatInput.focus();

    }


    /* =====================================
       11. ENVIAR MENSAGENS NO CHAT
    ===================================== */

    function sendChatMessage() {

        const message = chatInput.value.trim();

        if (message === "") {
            return;
        }

        createConversation();

        addUserMessage(message);

        chatInput.value = "";

        botResponse(message);

        chatInput.focus();

    }


    /* =====================================
       12. INICIAR NOVA CONVERSA
    ===================================== */

    function startNewChat() {

        chatMessages.innerHTML = "";

        ingredientInput.value = "";

        chatInput.value = "";

        currentConversation = null;

        initializeConversation();

        chatScreen.style.display = "none";

        welcomeScreen.style.display = "flex";

        historyPanel.hidden = true;

        historyButton.setAttribute("aria-expanded", "false");

        ingredientInput.focus();

    }


    /* =====================================
       13. HISTÓRICO - ABRIR E FECHAR
    ===================================== */

    historyButton.addEventListener("click", function () {

        historyPanel.hidden = !historyPanel.hidden;

        historyButton.setAttribute(
            "aria-expanded",
            String(!historyPanel.hidden)
        );

        if (!historyPanel.hidden) {
            renderHistory();
        }

    });


    /* =====================================
       14. BOTÕES DE NAVEGAÇÃO
    ===================================== */

    startChatButton.addEventListener("click", sendMessage);

    newChatButton.addEventListener("click", startNewChat);

    sendMessageButton.addEventListener("click", sendChatMessage);


    /* =====================================
       15. MINHA GELADEIRA
    ===================================== */

    async function useFridge() {

        const ingredients = await showTextDialog(
            "Minha geladeira",
            "Meu bem, quais ingredientes você tem na geladeira?",
            "Ex.: ovos, leite, queijo, tomate...",
            "Adicionar"
        );

        if (ingredients === null) {
            return;
        }

        ingredientInput.value =
            "Estes são os ingredientes que tenho na minha geladeira: " +
            ingredients +
            ". Sugira receitas que eu possa preparar com eles.";

        ingredientInput.focus();

    }


    /* =====================================
       16. MINHA DESPENSA
    ===================================== */

    async function usePantry() {

        const ingredients = await showTextDialog(
            "Minha despensa",
            "Quais alimentos você tem guardados na despensa?",
            "Ex.: arroz, feijão, macarrão...",
            "Adicionar"
        );

        if (ingredients === null) {
            return;
        }

        ingredientInput.value =
            "Estes são os alimentos que tenho na minha despensa: " +
            ingredients +
            ". O que posso preparar com eles?";

        ingredientInput.focus();

    }


    /* =====================================
       17. MEU ORÇAMENTO
    ===================================== */

    async function useBudget() {

        const budget = await showTextDialog(
            "Meu orçamento",
            "Qual é o valor que você pretende gastar em uma refeição?",
            "Ex.: R$ 50,00",
            "Adicionar"
        );

        if (budget === null) {
            return;
        }

        ingredientInput.value =
            "Meu orçamento para preparar uma refeição é " +
            budget +
            ". Sugira uma receita econômica e seus ingredientes.";

        ingredientInput.focus();

    }


    /* =====================================
       18. MINHAS RESTRIÇÕES
    ===================================== */

    async function useRestriction() {

        const restriction = await showTextDialog(
            "Minhas restrições",
            "Você possui alguma restrição ou preferência alimentar?",
            "Ex.: sem lactose, vegetariana ou sem glúten...",
            "Adicionar"
        );

        if (restriction === null) {
            return;
        }

        ingredientInput.value =
            "Minha restrição ou preferência alimentar é: " +
            restriction +
            ". Sugira receitas adequadas a essa condição.";

        ingredientInput.focus();

    }


    /* =====================================
       19. EVENTOS DOS BOTÕES DE SUGESTÃO
    ===================================== */

    suggestionButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            const suggestion = button.textContent.trim();

            if (suggestion === "Minha geladeira") {

                useFridge();

            } else if (suggestion === "Minha despensa") {

                usePantry();

            } else if (suggestion === "Meu orçamento") {

                useBudget();

            } else if (suggestion === "Minha restrição") {

                useRestriction();

            } else {

                ingredientInput.value = suggestion;

                ingredientInput.focus();

            }

        });

    });


    /* =====================================
       20. ANEXAR ARQUIVO
    ===================================== */

    const fileInput = document.createElement("input");

    fileInput.type = "file";

    fileInput.accept = "image/*,.pdf,.txt";

    fileInput.hidden = true;

    document.body.appendChild(fileInput);

    if (attachButton) {

        attachButton.addEventListener("click", function () {

            fileInput.click();

        });

    }

    fileInput.addEventListener("change", function () {

        const file = fileInput.files[0];

        if (!file) {
            return;
        }

        const activeInput =
            chatScreen.style.display === "flex"
                ? chatInput
                : ingredientInput;

        activeInput.value +=
            (activeInput.value ? "\n" : "") +
            "[Arquivo selecionado: " + file.name + "]";

        activeInput.focus();

        showToast(
            "Arquivo selecionado: " + file.name +
            ". O envio do conteúdo ainda não está implementado."
        );

        fileInput.value = "";

    });


    /* =====================================
       21. PESQUISAR RECEITAS
    ===================================== */

    if (searchButton) {

        searchButton.addEventListener("click", async function () {

            const activeInput =
                chatScreen.style.display === "flex"
                    ? chatInput
                    : ingredientInput;

            const searchTerm = activeInput.value.trim();

            if (searchTerm === "") {

                const request = await showTextDialog(
                    "Pesquisar receitas",
                    "O que você gostaria de encontrar na cozinha?",
                    "Ex.: receitas com frango...",
                    "Pesquisar"
                );

                if (request === null) {
                    return;
                }

                activeInput.value =
                    "Gostaria de sugestões de receitas sobre: " +
                    request;

            } else {

                activeInput.value =
                    "Me ajude a encontrar uma receita relacionada a: " +
                    searchTerm;

            }

            if (chatScreen.style.display === "flex") {

                sendChatMessage();

            } else {

                sendMessage();

            }

        });

    }


    /* =====================================
       22. BOTÃO ENTRAR
    ===================================== */

    if (loginButton) {

        loginButton.addEventListener("click", function () {

            showToast(
                "A área de acesso à conta ainda está em desenvolvimento."
            );

        });

    }


    /* =====================================
       23. TECLADO - TELA INICIAL
    ===================================== */

    ingredientInput.addEventListener("keydown", function (event) {

        if (event.key === "Enter" && !event.shiftKey) {

            event.preventDefault();

            sendMessage();

        }

    });


    /* =====================================
       24. TECLADO - TELA DE CONVERSA
    ===================================== */

    chatInput.addEventListener("keydown", function (event) {

        if (event.key === "Enter" && !event.shiftKey) {

            event.preventDefault();

            sendChatMessage();

        }

    });

});
