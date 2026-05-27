const socket = io();

socket.emit("joinRoom", senderId);


// =========================
// CHAT BOX
// =========================

const chatBox =
document.getElementById("chat-box");


// =========================
// AUTO SCROLL FUNCTION
// =========================

function scrollToBottom(){

  if(chatBox){

    chatBox.scrollTop =
    chatBox.scrollHeight;

  }

}


// =========================
// PAGE LOAD AUTO SCROLL
// =========================

window.addEventListener("load", () => {

  setTimeout(() => {

    scrollToBottom();

  }, 200);

});


// =========================
// RESET CURRENT CHAT BADGE
// =========================

const currentBadge =
document.getElementById(
  `unread-${receiverId}`
);

if(currentBadge){

  currentBadge.style.display = "none";

  currentBadge.innerText = "0";

}


// =========================
// SEND MESSAGE
// =========================

function sendMessage(){

  const messageInput =
  document.getElementById("message");

  const message =
  messageInput.value.trim();

  if(message === "") return;


  // =========================
  // CREATE SENDER MESSAGE
  // =========================

  const messageDiv =
  document.createElement("div");

  messageDiv.classList.add(
    "chat-message",
    "sent"
  );

    const currentTime =
    new Date().toLocaleTimeString([], {

      hour: "2-digit",

      minute: "2-digit"

    });


    messageDiv.innerHTML = `

      <div class="message-text">

        ${message}

      </div>

      <div class="message-time">

        ${currentTime}

      </div>

    `;


  // =========================
  // APPEND MESSAGE
  // =========================

  chatBox.appendChild(messageDiv);


  // =========================
  // AUTO SCROLL
  // =========================

  scrollToBottom();


  // =========================
  // SEND SOCKET
  // =========================

  socket.emit("sendMessage", {

    sender: senderId,

    receiver: receiverId,

    message: message

  });


  // =========================
  // CLEAR INPUT
  // =========================

  messageInput.value = "";

}


// =========================
// RECEIVE MESSAGE
// =========================

socket.on("receiveMessage", (data) => {


  // =========================
  // IGNORE OWN MESSAGE
  // =========================

  if(
    String(data.sender)
    ===
    String(senderId)
  ){
    return;
  }


  // =========================
  // CURRENT CHAT OPEN
  // =========================

  if(
    String(data.sender)
    ===
    String(receiverId)
  ){

    const messageDiv =
    document.createElement("div");

    messageDiv.classList.add(
      "chat-message",
      "received"
    );

    const currentTime =
      new Date().toLocaleTimeString([], {

        hour: "2-digit",

        minute: "2-digit"

      });


  messageDiv.innerHTML = `

    <div class="message-text">

      ${data.message}

    </div>

    <div class="message-time">

      ${currentTime}

    </div>

  `;

    // =========================
    // APPEND MESSAGE
    // =========================

    chatBox.appendChild(messageDiv);


    // =========================
    // AUTO SCROLL
    // =========================

    setTimeout(() => {

      scrollToBottom();

    }, 50);

  }


  // =========================
  // OTHER CHAT MESSAGE
  // SHOW UNREAD COUNT
  // =========================

  else{

    const badge =
    document.getElementById(
      `unread-${data.sender}`
    );


    if(badge){

      // =========================
      // CURRENT COUNT
      // =========================

      const currentCount =
      parseInt(badge.innerText) || 0;


      // =========================
      // UPDATE BADGE
      // =========================

      badge.style.display = "flex";

      badge.innerText =
      currentCount + 1;

    }

  }

});


// =========================
// ENTER KEY SEND
// =========================

const messageInput =
document.getElementById("message");

if(messageInput){

  messageInput.addEventListener("keypress", (e) => {

    if(e.key === "Enter"){

      sendMessage();

    }

  });

}