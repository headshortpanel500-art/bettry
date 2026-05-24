import { NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/mongodb";
import { Device } from "@/models/Device";

// ১. ড্যাশবোর্ডের জন্য সব ডিভাইসের ডাটা গেট করা
export async function GET() {
  try {
    await connectToDatabase();
    const devices = await Device.find().sort({ lastUpdated: -1 });
    return NextResponse.json({ success: true, devices }, { status: 200 });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

// ২. মোবাইল অ্যাপ থেকে ব্যাটারি আপডেট রিসিভ করা
export async function POST(request: Request) {
  try {
    await connectToDatabase();
    const body = await request.json();
    const { deviceId, deviceName, batteryLevel } = body;

    if (!deviceId || batteryLevel === undefined) {
      return NextResponse.json({ success: false, message: "Missing fields" }, { status: 400 });
    }

    // Upsert লজিক: থাকলে আপডেট, না থাকলে ইনসার্ট
    const updatedDevice = await Device.findOneAndUpdate(
      { deviceId },
      { deviceName, batteryLevel, lastUpdated: new Date() },
      { new: true, upsert: true }
    );

    return NextResponse.json({ success: true, data: updatedDevice }, { status: 200 });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}