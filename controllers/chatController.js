const Message =
require("../models/message");

const User =
require("../models/userModel");


// ==========================
// MAIN CHAT PAGE
// ==========================

exports.chatHome = async (req, res) => {

  try{

    // ==========================
    // CURRENT USER
    // ==========================

    const currentUserId =
    req.session.user._id;

    const senderId =
    req.session.user._id;


    // ==========================
    // GET ALL FARMERS
    // ==========================

    const farmers =
      await User.find({

        role: "farmer",

        _id: {
          $ne: req.session.user._id
        }

      });


      // ==========================
      // ADD LAST MESSAGE
      // ==========================

      for(const farmer of farmers){

        const lastMessage =
        await Message.findOne({

          $or: [

            {
              sender: senderId,
              receiver: farmer._id
            },

            {
              sender: farmer._id,
              receiver: senderId
            }

          ]

        })

        .sort({ createdAt: -1 });


        farmer.lastMessage =
        lastMessage
        ?
        lastMessage.message
        :
        "Start chatting...";


        // ==========================
        // SAVE LAST MESSAGE TIME
        // ==========================

        farmer.lastMessageTime =
        lastMessage
        ?
        lastMessage.createdAt
        :
        new Date(0);

      }

      farmers.sort((a, b) => {

        return (
          new Date(b.lastMessageTime)
          -
          new Date(a.lastMessageTime)
        );

      });


    // ==========================
    // ADD UNREAD COUNT
    // ==========================

    const farmersWithUnread =
    await Promise.all(

      farmers.map(async (farmer) => {

        const unreadCount =
        await Message.countDocuments({

          sender: farmer._id,

          receiver: currentUserId,

          isRead: false

        });

        

        return {

            ...farmer.toObject(),

            unreadCount,

            lastMessage: farmer.lastMessage

          };

      

      })

    );


    // ==========================
    // RENDER PAGE
    // ==========================

    res.render("chat/index", {

      farmers: farmersWithUnread,

      selectedFarmer: null,

      messages: [],

      senderId: currentUserId

    });

  }

  catch(error){

    console.log(error);

  }

};


// ==========================
// PRIVATE CHAT
// ==========================
// ==========================
// PRIVATE CHAT
// ==========================

exports.privateChat = async (req, res) => {

  try{

    const senderId =
    req.session.user._id;

    const receiverId =
    req.params.farmerId;


    // ==========================
    // ALL FARMERS
    // ==========================

    const farmers =
    await User.find({

      role: "farmer",

      _id: {
        $ne: req.session.user._id
      }

    });


    // ==========================
    // ADD LAST MESSAGE
    // ==========================

    for(const farmer of farmers){

      const lastMessage =
      await Message.findOne({

        $or: [

          {
            sender: senderId,
            receiver: farmer._id
          },

          {
            sender: farmer._id,
            receiver: senderId
          }

        ]

      })

      .sort({ createdAt: -1 });


      farmer.lastMessage =
      lastMessage
      ?
      lastMessage.message
      :
      "Start chatting...";


      // ==========================
      // SAVE LAST MESSAGE TIME
      // ==========================

      farmer.lastMessageTime =
      lastMessage
      ?
      lastMessage.createdAt
      :
      new Date(0);

    }


    // ==========================
    // SORT BY LATEST MESSAGE
    // ==========================

    farmers.sort((a, b) => {

      return (
        new Date(b.lastMessageTime)
        -
        new Date(a.lastMessageTime)
      );

    });


    // ==========================
    // ADD UNREAD COUNT
    // ==========================

    const farmersWithUnread =
    await Promise.all(

      farmers.map(async (farmer) => {

        const unreadCount =
        await Message.countDocuments({

          sender: farmer._id,

          receiver: senderId,

          isRead: false

        });

        return {

          ...farmer.toObject(),

          unreadCount,

          lastMessage: farmer.lastMessage

        };

      })

    );


    // ==========================
    // SELECTED FARMER
    // ==========================

    const selectedFarmer =
    await User.findById(receiverId);


    // ==========================
    // CHAT HISTORY
    // ==========================

    const messages =
    await Message.find({

      $or: [

        {
          sender: senderId,
          receiver: receiverId
        },

        {
          sender: receiverId,
          receiver: senderId
        }

      ]

    }).sort({ createdAt: 1 });


    // ==========================
    // MARK AS READ
    // ==========================

    await Message.updateMany(

      {

        sender: receiverId,

        receiver: senderId,

        isRead: false

      },

      {

        isRead: true

      }

    );


    // ==========================
    // RENDER PAGE
    // ==========================

    res.render("chat/index", {

      farmers: farmersWithUnread,

      selectedFarmer,

      messages,

      senderId,

      receiverId

    });

  }

  catch(error){

    console.log(error);

  }

};