import consumer from "channels/consumer"

consumer.subscriptions.create("ChatroomChannel", {
  connected() {
    // Called when the subscription is ready for use on the server
  },

  disconnected() {
    // Called when the subscription has been terminated by the server
  },

  received(data) {
    const message = data.message;
    const currentUserId = document.body.dataset.currentUserId;

    const messageElement = document.createElement("div");
    messageElement.classList.add("message");
    if (currentUserId == message.user_id) {
      messageElement.classList.add("own-message");
    }
    messageElement.innerHTML = `
      <span class="sender">${message.username}</span>
      <p class="text">${message.content}</p>
    `;

    const chatContainer = document.querySelector(".chat-box");
    chatContainer.appendChild(messageElement);

    chatContainer.scrollTop = chatContainer.scrollHeight;
  }
});


{/* <div class="message <%= 'own-message' if message.user.email == current_user.email %>">
  <span class="sender"><%= message.user.username %></span>
  <p class="text"><%= message.content %></p>
</div> */}