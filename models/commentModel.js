const mongoose = require("mongoose");

const CommentSchema = new mongoose.Schema(
  {
    tweetId: { type: String, required: true, index: true },
    text: { type: String, required: true },
  
  },
  { versionKey: false }
);

module.exports = mongoose.model("Comment", CommentSchema);
