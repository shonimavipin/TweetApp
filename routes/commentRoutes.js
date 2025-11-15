const express = require("express");
const commentrouter = express.Router();
const { addcomment,getCommentsByTweetId,deleteCommentByTweetId} = require("../controller/commentController");

commentrouter.post("/", addcomment);
commentrouter.get("/:tweetId",getCommentsByTweetId);
commentrouter.delete("/:tweetId",deleteCommentByTweetId);
module.exports = commentrouter;