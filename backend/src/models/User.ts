import mongoose from "mongoose";
import bcrypt from "bcryptjs";

export type Role = 'user' | 'admin';

interface IUser extends mongoose.Document {
  name: string;
  email: string;
  password: string;
  role: Role;
  compare(pw: string): Promise<boolean>;
}

const schema = new mongoose.Schema<IUser>({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true, lowercase: true },
  password: { type: String, required: true },
  role: { type: String, enum: ['user','admin'], default: 'user' }
}, { timestamps: true });

schema.pre("save", async function (next) {
  if (!this.isModified("password")) return next();
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
  next();
});

schema.methods.compare = function (pw: string) {
  return bcrypt.compare(pw, this.password);
};

export default mongoose.model<IUser>("User", schema);
