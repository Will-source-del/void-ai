
const sidebar = document.getElementById("sidebar");
const overlay = document.getElementById("overlay");
const dashboard = document.getElementById("dashboard");
const chatWorkspace = document.getElementById("chatWorkspace");
const pageLabel = document.getElementById("pageLabel");
const toast = document.getElementById("toast");

const input = document.getElementById("messageInput");
const messages = document.getElementById("chatMessages");

let toastTimer;
let conversation = [];

function notify(message) {
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 3000);
}

function closeSidebar() {
    sidebar.classList.remove("open");
    overlay.classList.remove("active");
}

function openSidebar() {
    sidebar.classList.add("open");
    overlay.classList.add("active");
}

document.getElementById("openSidebar").onclick = openSidebar;
document.getElementById("closeSidebar").onclick = closeSidebar;
overlay.onclick = closeSidebar;

function openTool(tool) {
    closeSidebar();

    document.querySelectorAll(".nav-item").forEach(button => {
        button.classList.toggle("selected", button.dataset.tool === tool);
    });

    pageLabel.innerHTML = `Workspace <span>/</span> ${tool}`;

    if (tool === "Chat") {
        dashboard.classList.add("hidden");
        chatWorkspace.classList.remove("hidden");
        input.focus();
        return;
    }

    if (tool === "Plans" || tool === "Account") {
        notify(tool === "Plans"
            ? "VOID AI subscription plans are coming soon."
            : "Account registration is coming soon.");
        return;
    }

    dashboard.classList.remove("hidden");
    chatWorkspace.classList.add("hidden");

    notify(`${tool} workspace is coming soon.`);
}

document.querySelectorAll("[data-tool]").forEach(button => {
    button.addEventListener("click", () => openTool(button.dataset.tool));
});

function startChat() {
    conversation = [];
    messages.replaceChildren();
    openTool("Chat");
}

document.getElementById("startChat").onclick = startChat;
document.getElementById("bottomStart").onclick = startChat;
document.getElementById("newChat").onclick = startChat;

function sendMessage() {
    const value = input.value.trim();
    if (!value) return;

    const message = document.createElement("div");
    message.className = "chat-message user";
    message.textContent = value;

    messages.appendChild(message);
    conversation.push(value);

    input.value = "";

    const notice = document.createElement("div");
    notice.className = "chat-message assistant";
    notice.textContent =
        "Your message has been added to this local preview. Connect the VOID AI engine to receive an AI response.";

    messages.appendChild(notice);
    messages.scrollIntoView({ behavior:"smooth", block:"end" });
}

document.getElementById("sendButton").onclick = sendMessage;

input.addEventListener("keydown", event => {
    if (event.key === "Enter" && !event.shiftKey) {
        event.preventDefault();
        sendMessage();
    }
});

document.addEventListener("keydown", event => {
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        startChat();
    }

    if (event.key === "Escape") closeSidebar();
});

/* Create ambient particles */

const particleContainer = document.getElementById("particles");

for (let i = 0; i < 28; i++) {
    const particle = document.createElement("span");
    particle.className = "particle";

    particle.style.left = Math.random() * 100 + "%";
    particle.style.top = Math.random() * 100 + "%";
    particle.style.setProperty("--size", (2 + Math.random() * 5) + "px");
    particle.style.setProperty("--opacity", (0.12 + Math.random() * 0.35));
    particle.style.setProperty("--blur", Math.random() * 3 + "px");
    particle.style.setProperty("--duration", (7 + Math.random() * 14) + "s");
    particle.style.setProperty("--x", (Math.random() * 90 - 45) + "px");

    particle.style.animationDelay = -Math.random() * 15 + "s";
    particleContainer.appendChild(particle);
}
