"use client";
import { useState, useEffect } from "react";
import Link from "next/link";

interface Device {
  _id: string;
  deviceId: string;
  deviceName: string;
  batteryLevel: number;
  lastUpdated: string;
}

export default function DeviceControlPage() {
  const [devices, setDevices] = useState<Device[]>([]);

  useEffect(() => {
    const fetchDevices = async () => {
      const res = await fetch("/api/device");
      const data = await res.json();
      if (data.success) setDevices(data.devices);
    };
    fetchDevices();
    const interval = setInterval(fetchDevices, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-black text-emerald-500 font-mono p-6 sm:p-10">
      <div className="max-w-6xl mx-auto space-y-6">
        
        <div className="flex justify-between items-center border-b border-emerald-900 pb-4">
          <div>
            <h1 className="text-xl font-bold tracking-wider text-emerald-400">// DEVICE_CONTROL_MATRIX</h1>
            <p className="text-xs text-slate-500">Querying payload connection matrices directly from database</p>
          </div>
          <Link href="/" className="text-xs bg-black hover:bg-emerald-950 border border-emerald-800 text-emerald-400 px-3 py-1.5 rounded transition-all">
            🞀 BACK_TO_CONSOLE
          </Link>
        </div>

        <div className="border border-emerald-900 rounded overflow-hidden bg-emerald-950/5">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-emerald-900 bg-emerald-950/20 text-emerald-400">
                  <th className="p-4 uppercase tracking-wider">Target Hardware</th>
                  <th className="p-4 uppercase tracking-wider">Device Payload UUID</th>
                  <th className="p-4 uppercase tracking-wider">Power Core State</th>
                  <th className="p-4 uppercase tracking-wider">Intercept Timestamp</th>
                </tr>
              </thead>
              <tbody>
                {devices.length === 0 ? (
                  <tr>
                    <td colSpan={4} className="p-8 text-center text-emerald-800">[NO DATA_STREAM PIPES RUNNING]</td>
                  </tr>
                ) : (
                  devices.map((device) => (
                    <tr key={device._id} className="border-b border-emerald-950 hover:bg-emerald-950/10 transition-colors">
                      <td className="p-4 font-bold text-slate-200 uppercase">{device.deviceName}</td>
                      <td className="p-4 font-mono text-emerald-600 select-all">{device.deviceId}</td>
                      <td className="p-4 font-bold">
                        <span className={`px-2 py-0.5 rounded border ${
                          device.batteryLevel <= 20 ? "text-red-500 border-red-900 bg-red-950/20" : "text-emerald-400 border-emerald-900 bg-emerald-950/20"
                        }`}>
                          {device.batteryLevel}% CHARGE
                        </span>
                      </td>
                      <td className="p-4 text-slate-400 font-mono">
                        {new Date(device.lastUpdated).toLocaleString()}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}