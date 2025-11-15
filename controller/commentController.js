const repo = require("../repository/commentRepository");

exports.addcomment = async (req, res) => {
  try {
    const { tweetId, text } = req.body;
    if (!tweetId || !text) {
      return res.status(400).json({ message: "tweetId and text are required" });
    }
    const created = await repo.createComment({ tweetId, text });
    return res.status(201).json(created);
  } catch (error) {
   
    res.status(500).json({ message: "Failed to create comment" });
  }
};

exports.getCommentsByTweetId = async (req, res) => {
  try {
   
   
    const tweetId = req.params.tweetId || req.query.tweetId;
    if (!tweetId) {
      return res.status(400).json({ message: "tweetId is required (as param or query)" });
    }
    const comments = await repo.findByTweetId(tweetId);
    res.json(comments);
  } catch (error) {
    
    res.status(500).json({ message: "failed to fetch comments" });
  }
};

exports.deleteCommentByTweetId = async (req, res) => {
  try {
    const tweetId = req.params.tweetId || req.query.tweetId;
    if (!tweetId) {
      return res.status(400).json({ message: "tweetId is required (as param or query)" });
    }
    const result = await repo.deleteByTweetId(tweetId);
    if (result && result.deletedCount && result.deletedCount > 0) {
      // 204 No Content is appropriate for a successful deletion
      return res.status(204).send();
    }
    // Nothing was deleted
    return res.status(404).json({ message: "No comments found for that tweetId" });
  } catch (error) {
    console.error("deleteCommentByTweetId error:", error && error.message ? error.message : error);
    return res.status(500).json({ message: "failed to delete comments" });
  }
};