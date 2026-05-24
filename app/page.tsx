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

export default function HackerDashboard() {
  const [devices, setDevices] = useState<Device[]>([]);
  const [loading, setLoading] = useState(false);
  const [logs, setLogs] = useState<string[]>([]);

  const addLog = (msg: string) => {
    const time = new Date().toLocaleTimeString();
    setLogs((prev) => [`[${time}] ${msg}`, ...prev.slice(0, 10)]);
  };

  // ডাটা গেট করার মেইন ফাংশন (এখন শুধু বাটনে চাপ দিলে বা ১ম বার পেজ খুললে কল হবে)
  const fetchDevices = async () => {
    setLoading(true);
    addLog("REQ_SENT: Fetching targeted node payloads from Atlas Cluster...");
    try {
      const res = await fetch("/api/device");
      const data = await res.json();
      if (data.success) {
        setDevices(data.devices);
        addLog(`SUCCESS: ${data.devices.length} nodes successfully intercepted.`);
      } else {
        addLog("API_ERR: Database returned operational failure status.");
      }
    } catch (err) {
      addLog("NET_ERROR: Main interceptor stream packet loss.");
    } finally {
      setLoading(false);
    }
  };

  // ১ম বার পেজ লোড হওয়ার সময় একবার রান হবে জাস্ট চেক করার জন্য
  useEffect(() => {
    addLog("SYSTEM: Booting Next.js Exploit Terminal...");
    fetchDevices();
  }, []);

  return (
    <div className="min-h-screen bg-black text-emerald-500 font-mono p-6 relative select-none">
      {/* CRT Scanline effect */}
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.15)_50%)] bg-[length:100%_4px] z-50"></div>

      <div className="max-w-7xl mx-auto space-y-6">
        
        {/* টপ বার */}
        <div className="border border-emerald-900 bg-emerald-950/10 p-4 rounded flex flex-col md:flex-row justify-between items-start md:items-center gap-4 shadow-[0_0_20px_rgba(16,185,129,0.05)]">
          <div>
            <h1 className="text-xl font-black tracking-widest text-emerald-400 animate-pulse">
              ⚡ BATTERY RAT CONTROL PANEL ⚡
            </h1>
            <p className="text-[10px] text-emerald-700 mt-0.5">NEXTJS_CORE // MANUALLY_TRIGGERED // VERCEL_SAFE</p>
          </div>
          
          <div className="flex gap-3">
            {/* 🌟 এই সেই ম্যাজিক বাটন যা সার্ভারের চাপ কমাবে */}
            <button 
              onClick={fetchDevices}
              disabled={loading}
              className="text-xs bg-emerald-500 text-black font-bold border border-emerald-400 px-4 py-2 rounded hover:bg-emerald-400 transition-all shadow-[0_0_10px_rgba(16,185,129,0.3)] disabled:opacity-50"
            >
              {loading ? "[ INTERCEPTING... ]" : "⚡ GET CHARGE OF ALL PHONES"}
            </button>

            <Link href="/device-control" className="text-xs bg-emerald-900/30 hover:bg-emerald-800/50 text-emerald-400 border border-emerald-700 px-4 py-2 rounded transition-all">
              CONTROL_ROOM ➔
            </Link>
          </div>
        </div>

        {/* মেইন গ্রিড */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          
          {/* ডিভাইস কার্ডস */}
          <div className="lg:col-span-3 space-y-4">
            <h2 className="text-xs font-bold tracking-widest text-emerald-700">// INFECTED_TARGETS</h2>
            
            {devices.length === 0 && !loading ? (
              <p className="text-emerald-800 border border-dashed border-emerald-950 p-10 text-center rounded">[NO SIGNAL DETECTED. CLICK THE BUTTON TO REFRESH]</p>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {devices.map((device) => {
                  const isLow = device.batteryLevel <= 20;
                  return (
                    <div key={device._id} className={`border p-5 rounded bg-black relative ${isLow ? "border-red-900 shadow-[0_0_15px_rgba(220,38,38,0.1)]" : "border-emerald-900"}`}>
                      <span className="absolute top-0 right-0 bg-emerald-900/20 px-2 py-0.5 text-[9px] text-emerald-600">PORT_OPEN</span>
                      
                      <div className="flex justify-between items-start mb-4">
                        <div>
                          <h3 className="font-bold text-emerald-300 uppercase truncate max-w-[180px]">{device.deviceName}</h3>
                          <p className="text-[9px] text-slate-600 mt-1 font-mono">ID: {device.deviceId}</p>
                        </div>
                        <span className={`text-2xl font-black ${isLow ? "text-red-500" : "text-emerald-400"}`}>
                          {device.batteryLevel}%
                        </span>
                      </div>

                      {/* প্রোগ্রেস বার */}
                      <div className="w-full bg-slate-950 border border-emerald-950 h-3 p-0.5 rounded overflow-hidden">
                        <div 
                          className={`h-full transition-all duration-500 ${isLow ? "bg-red-600" : "bg-emerald-500"}`}
                          style={{ width: `${device.batteryLevel}%` }}
                        />
                      </div>

                      <div className="flex justify-between text-[10px] text-emerald-800 mt-3 pt-2 border-t border-emerald-950/40">
                        <span>SYS: INJECTED</span>
                        <span>LAST_FETCH: {new Date(device.lastUpdated).toLocaleTimeString()}</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* টার্মিনাল লগ */}
          <div className="lg:col-span-1 space-y-2">
            <h2 className="text-xs font-bold tracking-widest text-emerald-700">// LIVE_SHELL_FEED</h2>
            <div className="border border-emerald-900 bg-black/50 p-3 rounded h-[380px] text-[10px] leading-relaxed flex flex-col-reverse overflow-y-auto gap-1 shadow-inner">
              {logs.map((log, i) => (
                <div key={i} className="truncate border-b border-emerald-950/20 py-0.5 text-emerald-500 hover:text-emerald-300">
                  {log}
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}