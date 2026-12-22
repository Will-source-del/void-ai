
const input = document.getElementById("messageInput");
const sendButton = document.getElementById("sendButton");
const newChatButton = document.getElementById("newChat");

const welcomeScreen = document.getElementById("welcomeScreen");
const conversationScreen = document.getElementById("conversationScreen");
const messagesContainer = document.getElementById("messages");
const historyList = document.getElementById("historyList");

const sidebar = document.getElementById("sidebar");
const openSidebar = document.getElementById("openSidebar");
const closeSidebar = document.getElementById("closeSidebar");
const overlay = document.getElementById("sidebarOverlay");

const toast = document.getElementById("toast");

let conversations = [];
let currentConversation = null;
let toastTimer;

function createConversation() {
    const conversation = {
        id: Date.now(),
        title: "New conversation",
        messages: []
    };

    conversations.unshift(conversation);
    currentConversation = conversation;

    renderHistory();
    showConversation();

    return conversation;
}

function showConversation() {
    welcomeScreen.classList.add("hidden");
    conversationScreen.classList.remove("hidden");
    renderMessages();
}

function showWelcome() {
    welcomeScreen.classList.remove("hidden");
    conversationScreen.classList.add("hidden");
}

function renderMessages() {
    messagesContainer.replaceChildren();

    if (!currentConversation) return;

    currentConversation.messages.forEach(message => {
        const wrapper = document.createElement("div");
        wrapper.className = "message " + message.role;

        if (message.role === "assistant") {
            const label = document.createElement("div");
            label.className = "message-label";
            label.textContent = "VOID AI";
            wrapper.appendChild(label);
        }

        const paragraph = document.createElement("p");
        paragraph.textContent = message.content;

        wrapper.appendChild(paragraph);
        messagesContainer.appendChild(wrapper);
    });

    conversationScreen.scrollTop = conversationScreen.scrollHeight;
}

function renderHistory() {
    historyList.replaceChildren();

    if (!conversations.length) {
        const empty = document.createElement("p");
        empty.className = "history-empty";
        empty.textContent = "Your conversations will appear here.";
        historyList.appendChild(empty);
        return;
    }

    conversations.forEach(conversation => {
        const button = document.createElement("button");

        button.className = "history-item";
        button.textContent = conversation.title;
        button.title = conversation.title;

        button.addEventListener("click", () => {
            currentConversation = conversation;
            showConversation();
            closeMobileSidebar();
        });

        historyList.appendChild(button);
    });
}

function addMessage(role, content) {
    currentConversation.messages.push({
        role,
        content
    });

    renderMessages();
}

function sendMessage() {
    const content = input.value.trim();

    if (!content) return;

    if (!currentConversation) {
        createConversation();
    }

    if (currentConversation.messages.length === 0) {
        currentConversation.title =
            content.length > 35
                ? content.substring(0, 35) + "..."
                : content;
    }

    addMessage("user", content);

    input.value = "";
    resizeInput();

    renderHistory();

    showToast("Message saved locally. Connect an AI engine to receive replies.");
}

function startNewChat() {
    currentConversation = null;
    input.value = "";
    resizeInput();
    showWelcome();
    closeMobileSidebar();
    input.focus();
}

function resizeInput() {
    input.style.height = "auto";
    input.style.height = Math.min(input.scrollHeight, 160) + "px";
}

function showToast(message) {
    toast.textContent = message;
    toast.classList.add("show");

    clearTimeout(toastTimer);

    toastTimer = setTimeout(() => {
        toast.classList.remove("show");
    }, 3000);
}

function closeMobileSidebar() {
    sidebar.classList.remove("open");
    overlay.classList.remove("active");
}

sendButton.addEventListener("click", sendMessage);

input.addEventListener("input", resizeInput);

input.addEventListener("keydown", event => {
    if (event.key === "Enter" && !event.shiftKey) {
        event.preventDefault();
        sendMessage();
    }
});

newChatButton.addEventListener("click", startNewChat);

document.querySelectorAll(".suggestion").forEach(button => {
    button.addEventListener("click", () => {
        input.value = button.dataset.prompt;
        resizeInput();
        input.focus();
    });
});

document.querySelectorAll("[data-notice]").forEach(button => {
    button.addEventListener("click", () => {
        showToast(button.dataset.notice);
    });
});

openSidebar.addEventListener("click", () => {
    sidebar.classList.add("open");
    overlay.classList.add("active");
});

closeSidebar.addEventListener("click", closeMobileSidebar);
overlay.addEventListener("click", closeMobileSidebar);

document.addEventListener("keydown", event => {
    if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        startNewChat();
    }

    if (event.key === "Escape") {
        closeMobileSidebar();
    }
});

renderHistory();
