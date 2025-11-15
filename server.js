const express = require("express");
const dotenv = require("dotenv");
const connectDB = require("./config/db");
const cors = require("cors");

dotenv.config();
const app = express();

app.use(express.json());
app.use(cors());

connectDB();

const commentrouter = require("./routes/commentRoutes");
app.use("/api/comments", commentrouter);

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`server running on port ${PORT}`);
});
