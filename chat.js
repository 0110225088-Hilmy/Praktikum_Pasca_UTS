function sendMessage() {
    const input = document.getElementById("chatInput");
    const content = document.getElementById("chatContent");

    const pesan = input.value.trim();

    if (pesan === "") return;

    const bubble = document.createElement("div");
    bubble.className = "msg";
    bubble.textContent = pesan;

    content.appendChild(bubble);

    content.scrollTop = content.scrollHeight;

    input.value = "";
}

document.getElementById("chatInput")
    .addEventListener("keypress", function(e) {
        if (e.key === "Enter") {
            sendMessage();
        }
    });