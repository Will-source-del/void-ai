
const pages = document.querySelectorAll(".page");
const navButtons = document.querySelectorAll("[data-page]");
const pageLabel = document.getElementById("pageLabel");

const sidebar = document.getElementById("sidebar");
const overlay = document.getElementById("sidebarOverlay");
const toast = document.getElementById("toast");

const pageNames = {
    chat: "VOID AI",
    images: "Image Studio",
    coding: "Coding",
    roblox: "Roblox Studio",
    research: "Research",
    projects: "Projects",
    library: "Library",
    history: "Conversation history",
    plans: "Plans & upgrades",
    settings: "Settings"
};

let conversations = [];
let currentConversation = null;
let toastTimer;

function navigate(page) {
    if (!pageNames[page]) return;

    pages.forEach(section => {
        section.classList.toggle("active", section.id === "page-" + page);
    });

    document.querySelectorAll(".nav-item").forEach(button => {
        button.classList.toggle("active", button.dataset.page === page);
    });

    pageLabel.textContent = pageNames[page];

    history.pushState({ page }, "", "#" + page);

    closeSidebar();
    window.scrollTo(0, 0);

    if (page === "history") renderHistoryPage();
}

navButtons.forEach(button => {
    button.addEventListener("click", () => {
        const page = button.dataset.page;

        if (page === "chat" && button.classList.contains("new-chat")) {
            currentConversation = null;
            document.getElementById("messages").replaceChildren();
            document.querySelector("#page-chat .welcome-content").style.display = "";
        }

        navigate(page);
    });
});

window.addEventListener("popstate", () => {
    navigate(location.hash.slice(1) || "chat");
});

function showToast(message) {
    toast.textContent = message;
    toast.classList.add("show");

    clearTimeout(toastTimer);

    toastTimer = setTimeout(() => {
        toast.classList.remove("show");
    }, 2800);
}

document.querySelectorAll("[data-notice]").forEach(button => {
    button.addEventListener("click", () => {
        showToast(button.dataset.notice);
    });
});

function closeSidebar() {
    sidebar.classList.remove("open");
    overlay.classList.remove("active");
}

document.getElementById("openSidebar").addEventListener("click", () => {
    sidebar.classList.add("open");
    overlay.classList.add("active");
});

document.getElementById("closeSidebar").addEventListener("click", closeSidebar);
overlay.addEventListener("click", closeSidebar);

const input = document.getElementById("messageInput");
const messages = document.getElementById("messages");

function renderMessages() {
    messages.replaceChildren();

    if (!currentConversation) return;

    currentConversation.messages.forEach(item => {
        const message = document.createElement("div");
        message.className = "message " + item.role;

        if (item.role === "assistant") {
            const label = document.createElement("div");
            label.className = "message-label";
            label.textContent = "VOID AI";
            message.appendChild(label);
        }

        const text = document.createElement("p");
        text.textContent = item.content;
        message.appendChild(text);
        messages.appendChild(message);
    });
}

function sendMessage() {
    const content = input.value.trim();
    if (!content) return;

    if (!currentConversation) {
        currentConversation = {
            title: content.slice(0, 45),
            messages: []
        };
        conversations.unshift(currentConversation);
    }

    currentConversation.messages.push({
        role: "user",
        content
    });

    input.value = "";
    input.style.height = "auto";

    document.querySelector("#page-chat .welcome-content").style.display = "none";

    renderMessages();

    showToast("Message saved locally. AI engine not connected yet.");
}

document.getElementById("sendButton").addEventListener("click", sendMessage);

input.addEventListener("keydown", event => {
    if (event.key === "Enter" && !event.shiftKey) {
        event.preventDefault();
        sendMessage();
    }
});

input.addEventListener("input", () => {
    input.style.height = "auto";
    input.style.height = Math.min(input.scrollHeight, 150) + "px";
});

document.querySelectorAll("[data-prompt]").forEach(button => {
    button.addEventListener("click", () => {
        input.value = button.dataset.prompt;
        input.focus();
    });
});

function renderHistoryPage() {
    const container = document.getElementById("historyPage");
    container.replaceChildren();

    if (!conversations.length) {
        container.innerHTML = "<span>◷</span><h3>No conversations yet</h3><p>Your conversation history will appear here.</p>";
        return;
    }

    conversations.forEach(conversation => {
        const button = document.createElement("button");
        button.className = "history-item";
        button.textContent = conversation.title;
        button.style.width = "100%";

        button.addEventListener("click", () => {
            currentConversation = conversation;
            document.querySelector("#page-chat .welcome-content").style.display = "none";
            renderMessages();
            navigate("chat");
        });

        container.appendChild(button);
    });
}

const initialPage = location.hash.slice(1);
navigate(pageNames[initialPage] ? initialPage : "chat");
