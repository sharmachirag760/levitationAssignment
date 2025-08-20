import { config } from "dotenv";
config();
import app from './app';
import mongoose from "mongoose";

const PORT = process.env.PORT || 4000;
const MONGODB_URI = process.env.MONGODB_URI || "mongodb://localhost:27017/mern_pdf";

mongoose.connect(MONGODB_URI).then(() => {
  console.log("MongoDB connected");
  app.listen(PORT, () => console.log(`API running on :${PORT}`));
}).catch((e) => {
  console.error("Mongo connect error", e);
  process.exit(1);
});
