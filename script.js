
const textarea = document.querySelector(".chat-box textarea");
const sendButton = document.querySelector(".send");
const welcome = document.querySelector(".welcome-content");
const newChatButton = document.querySelector(".new-chat");

let conversations = [];
let currentConversation = [];

function sendMessage() {
    const message = textarea.value.trim();

    if (!message) return;

    currentConversation.push({
        role: "user",
        content: message
    });

    renderConversation();

    textarea.value = "";
    textarea.focus();
}

function renderConversation() {
    welcome.innerHTML = "";

    const conversation = document.createElement("div");
    conversation.className = "conversation";

    currentConversation.forEach(item => {
        const message = document.createElement("div");
        message.className = "message " + item.role;

        const content = document.createElement("p");
        content.textContent = item.content;

        message.appendChild(content);
        conversation.appendChild(message);
    });

    const input = document.createElement("div");
    input.className = "chat-box";

    const newTextarea = document.createElement("textarea");
    newTextarea.placeholder = "Message VOID AI...";
    newTextarea.value = textarea.value;

    const newSendButton = document.createElement("button");
    newSendButton.className = "send";
    newSendButton.textContent = "↑";

    newSendButton.addEventListener("click", () => {
        textarea.value = newTextarea.value;
        sendMessage();
    });

    newTextarea.addEventListener("keydown", event => {
        if (event.key === "Enter" && !event.shiftKey) {
            event.preventDefault();
            textarea.value = newTextarea.value;
            sendMessage();
        }
    });

    input.appendChild(newTextarea);
    input.appendChild(newSendButton);

    welcome.appendChild(conversation);
    welcome.appendChild(input);

    newTextarea.focus();
}

sendButton.addEventListener("click", sendMessage);

textarea.addEventListener("keydown", event => {
    if (event.key === "Enter" && !event.shiftKey) {
        event.preventDefault();
        sendMessage();
    }
});

newChatButton.addEventListener("click", () => {
    currentConversation = [];
    location.reload();
});
