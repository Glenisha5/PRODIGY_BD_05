const mongoose = require("mongoose");
const bcrypt = require("bcrypt"); 

const RoomSchema = new mongoose.Schema({
  roomNumber: { type: String, required: true },
  type: { type: String, required: true },
  price: { type: Number, required: true },
  available: { type: Boolean, default: true }
});

module.exports = mongoose.model("Room", RoomSchema);
