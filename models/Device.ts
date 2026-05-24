import mongoose, { Schema, Document, model, models } from "mongoose";

export interface IDevice extends Document {
  deviceId: string;
  deviceName: string;
  batteryLevel: number;
  lastUpdated: Date;
}

const DeviceSchema: Schema = new Schema({
  deviceId: { type: String, required: true, unique: true },
  deviceName: { type: String, default: "Unknown Device" },
  batteryLevel: { type: Number, required: true },
  lastUpdated: { type: Date, default: Date.now },
});

// Next.js-এর জন্য হট-রিলোড সেফ মডেল এক্সপোর্ট
export const Device = models.Device || model<IDevice>("Device", DeviceSchema);