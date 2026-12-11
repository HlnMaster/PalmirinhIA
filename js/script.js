
document.addEventListener("DOMContentLoaded", function () {

    // =====================================
    // 1. ELEMENTOS DA TELA INICIAL
    // =====================================

    const welcomeScreen = document.querySelector(".main-content");
    const chatScreen = document.getElementById("chat-screen");

    const startChatButton = document.getElementById("start-chat");
    const newChatButton = document.getElementById("new-chat");


    // =====================================
    // 2. CAMPOS DE MENSAGEM
    // =====================================

    const ingredientInput = document.getElementById("ingredient-input");
    const chatInput = document.getElementById("chat-input");

    const sendMessageButton = document.getElementById("send-message");

    // Botões de sugestões
    const suggestionButtons = document.querySelectorAll(".suggestion-button");


    // =====================================
    // 3. ÁREA DAS MENSAGENS
    // =====================================

    const chatMessages = document.getElementById("chat-messages");


    // =====================================
    // 4. SUGESTÕES DA TELA INICIAL
    // =====================================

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

    // Exibir primeira sugestão
    changeSuggestion();

    // Trocar sugestões a cada 3 segundos
    setInterval(changeSuggestion, 3000);


    // =====================================
    // 5. ADICIONAR MENSAGEM DO USUÁRIO
    // =====================================

    function addUserMessage(message) {

        const userMessage = document.createElement("div");

        userMessage.classList.add("message", "user-message");

        userMessage.textContent = message;

        chatMessages.appendChild(userMessage);

    }


    // =====================================
    // 6. ENVIAR PRIMEIRA MENSAGEM
    // =====================================

    function sendMessage() {

        const message = ingredientInput.value.trim();

        if (message === "") {
            alert("Digite uma mensagem para continuar!");
            return;
        }

        // Esconder tela inicial
        welcomeScreen.style.display = "none";

        // Mostrar tela de conversa
        chatScreen.style.display = "flex";

        // Exibir mensagem do usuário
        addUserMessage(message);

        // Limpar campo inicial
        ingredientInput.value = "";

        // Executar resposta da PalmirinhIA
        botResponse();

        // Posicionar cursor no campo do chat
        chatInput.focus();

    }


    // =====================================
    // 7. ENVIAR MENSAGENS NO CHAT
    // =====================================

    function sendChatMessage() {

        const message = chatInput.value.trim();

        if (message === "") {
            return;
        }

        // Exibir mensagem do usuário
        addUserMessage(message);

        // Limpar campo de conversa
        chatInput.value = "";

        // Executar resposta da PalmirinhIA
        botResponse();

    }


    // =====================================
    // 8. RESPOSTAS SIMULADAS DA PALMIRINHIA
    // =====================================

    function botResponse() {

        const botMessage = document.createElement("div");

        botMessage.classList.add("message", "bot-message");

        const responses = [
            "Que delícia! Vamos preparar algo especial, amiguinho!",
            "Hummm! Já estou pensando em uma receita maravilhosa!",
            "Pode deixar! A PalmirinhIA vai ajudar você nessa missão!",
            "Oba! Vamos colocar a mão na massa!",
            "Tenho uma ideia deliciosa para você!"
        ];

        // Escolher uma resposta aleatória
        const randomIndex = Math.floor(Math.random() * responses.length);

        botMessage.textContent = responses[randomIndex];

        // Adicionar resposta na conversa
        chatMessages.appendChild(botMessage);

        // Rolar até a mensagem mais recente
        chatMessages.scrollTop = chatMessages.scrollHeight;

    }


    // =====================================
    // 9. INICIAR UMA NOVA CONVERSA
    // =====================================

    function startNewChat() {

        // Apagar mensagens anteriores
        chatMessages.innerHTML = "";

        // Limpar campos de texto
        ingredientInput.value = "";
        chatInput.value = "";

        // Esconder tela de conversa
        chatScreen.style.display = "none";

        // Mostrar tela inicial
        welcomeScreen.style.display = "block";

    }


    // =====================================
    // 10. EVENTOS DOS BOTÕES
    // =====================================

    // Botão enviar da tela inicial
    startChatButton.addEventListener("click", sendMessage);

    // Botão Novo chat
    newChatButton.addEventListener("click", startNewChat);

    // Botão enviar dentro da conversa
    sendMessageButton.addEventListener("click", sendChatMessage);


    // Botões de sugestões
    suggestionButtons.forEach(function(button) {

        button.addEventListener("click", function() {

            const suggestion = button.textContent.trim();

            ingredientInput.value = suggestion + ": ";

            ingredientInput.focus();

        });

    });


    // =====================================
    // 11. EVENTOS DO TECLADO
    // TELA INICIAL
    // =====================================

    ingredientInput.addEventListener("keydown", function(event) {

        if (event.key === "Enter" && !event.shiftKey) {

            event.preventDefault();

            sendMessage();

        }

    });


    // =====================================
    // 12. EVENTOS DO TECLADO
    // TELA DE CONVERSA
    // =====================================

    chatInput.addEventListener("keydown", function(event) {

        if (event.key === "Enter" && !event.shiftKey) {

            event.preventDefault();

            sendChatMessage();

        }

    });

});
