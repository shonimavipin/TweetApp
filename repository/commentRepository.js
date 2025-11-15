const Comment=require("../models/commentModel");

 const createComment = async (data) => {
  const newComment = new Comment(data);
  return await newComment.save();
}
const findByTweetId = async (tweetId) => {
  return await Comment.find({ tweetId }).sort({ createdAt: -1 }).lean();
};

const deleteByTweetId = async (tweetId) => {
  // deleteMany returns an object with deletedCount
  return await Comment.deleteMany({ tweetId });
};


module.exports = {
  createComment,
  findByTweetId
  ,deleteByTweetId
}