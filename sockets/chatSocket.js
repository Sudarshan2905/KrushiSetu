const Message =
require("../models/message");

module.exports = (io) => {

  io.on("connection", (socket) => {

    console.log("✅ User Connected");


    // =========================
    // JOIN ROOM
    // =========================

    socket.on("joinRoom", (userId) => {

      socket.join(userId);

      console.log(`👨‍🌾 Joined Room: ${userId}`);

    });


    // =========================
    // SEND MESSAGE
    // =========================

    socket.on("sendMessage", async (data) => {

      try{

        // =========================
        // SAVE MESSAGE
        // =========================

        const newMessage =
        new Message({

          sender: data.sender,

          receiver: data.receiver,

          message: data.message,

          isRead: false

        });


        await newMessage.save();


        // =========================
        // SEND TO RECEIVER
        // =========================

        io.to(data.receiver)
        .emit("receiveMessage", {

          _id: newMessage._id,

          sender: data.sender,

          receiver: data.receiver,

          message: data.message,

          isRead: false,

          createdAt: newMessage.createdAt

        });


        // =========================
        // ALSO SEND TO SENDER
        // =========================

        io.to(data.sender)
        .emit("messageSent", {

          _id: newMessage._id,

          sender: data.sender,

          receiver: data.receiver,

          message: data.message,

          isRead: false,

          createdAt: newMessage.createdAt

        });

      }

      catch(error){

        console.log(
          "❌ Chat Socket Error:",
          error
        );

      }

    });


    // =========================
    // DISCONNECT
    // =========================

    socket.on("disconnect", () => {

      console.log("❌ User Disconnected");

    });

  });

};