import mongoose from "mongoose";

export interface IProduct extends mongoose.Document {
  user: mongoose.Types.ObjectId;
  name: string;
  price: number;
  qty: number;
}

const schema = new mongoose.Schema<IProduct>({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  name: { type: String, required: true },
  price: { type: Number, required: true, min: 0 },
  qty: { type: Number, required: true, min: 0 }
}, { timestamps: true });

export default mongoose.model<IProduct>("Product", schema);
