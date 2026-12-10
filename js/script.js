
document.addEventListener("DOMContentLoaded", function () {

    // Elementos da tela inicial
    const welcomeScreen = document.querySelector(".main-content");
    const chatScreen = document.getElementById("chat-screen");
    const startChatButton = document.getElementById("start-chat");

    // Campo de mensagem da tela inicial
    const ingredientInput = document.getElementById("ingredient-input");

    // Campo e botão da tela de conversa
    const chatInput = document.getElementById("chat-input");
    const sendMessageButton = document.getElementById("send-message");

    // Área das mensagens
    const chatMessages = document.getElementById("chat-messages");

    // Sugestões para o usuário
    const suggestions = [
        "Quero fazer um bolo de cenoura...",
        "Como faço arroz soltinho?",
        "Tenho ovos, leite e farinha...",
        "O que posso preparar para o jantar?",
        "Preciso de uma receita sem lactose..."
    ];

    let suggestionIndex = 0;

    // Alternar sugestões
    function changeSuggestion() {
        ingredientInput.placeholder = suggestions[suggestionIndex];

        suggestionIndex++;

        if (suggestionIndex >= suggestions.length) {
            suggestionIndex = 0;
        }
    }

    // Exibir a primeira sugestão imediatamente
    changeSuggestion();

    // Trocar sugestões a cada 3 segundos
    setInterval(changeSuggestion, 3000);

    // Função para adicionar uma mensagem do usuário
    function addUserMessage(message) {
        const userMessage = document.createElement("div");

        userMessage.classList.add("message", "user-message");

        userMessage.textContent = message;

        chatMessages.appendChild(userMessage);
    }

    // Função responsável por enviar a primeira mensagem
    function sendMessage() {
        const message = ingredientInput.value.trim();

        if (message === "") {
            alert("Digite uma mensagem para continuar!");
            return;
        }

        // Esconde a tela inicial
        welcomeScreen.style.display = "none";

        // Mostra a tela de conversa
        chatScreen.style.display = "flex";
        chatInput.focus();

        // Exibe a mensagem do usuário
        addUserMessage(message);

        // Limpa o campo inicial
        ingredientInput.value = "";

        // Executa a resposta da PalmirinhIA
        botResponse();
    }

    // Função responsável por enviar mensagens dentro do chat
    function sendChatMessage() {
        const message = chatInput.value.trim();

        if (message === "") {
            return;
        }

        // Exibe a mensagem do usuário
        addUserMessage(message);

        // Limpa o campo de conversa
        chatInput.value = "";

        // Executa a resposta da PalmirinhIA
        botResponse();
    }

    // Função responsável por simular a resposta da PalmirinhIA
    function botResponse() {
        const botMessage = document.createElement("div");

        botMessage.classList.add("message", "bot-message");

        botMessage.textContent =
            "Que delícia! Vou ajudar você com isso, amiguinho!";

        chatMessages.appendChild(botMessage);

        // Mantém a conversa posicionada na mensagem mais recente
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }

    // Envia a primeira mensagem ao clicar no botão
    startChatButton.addEventListener("click", sendMessage);

    // Envia a primeira mensagem ao pressionar Enter
    ingredientInput.addEventListener("keydown", function(event) {
        if (event.key === "Enter" && !event.shiftKey) {
            event.preventDefault();
            sendMessage();
        }
    });

    // Envia mensagens no chat ao clicar no botão
    sendMessageButton.addEventListener("click", sendChatMessage);

    // Envia mensagens no chat ao pressionar Enter
    chatInput.addEventListener("keydown", function(event) {
        if (event.key === "Enter" && !event.shiftKey) {
            event.preventDefault();
            sendChatMessage();
        }
    });

});
