import React, { useState, useEffect } from 'react';
import {
  Camera,
  Video,
  LayoutGrid,
  LayoutList,
  Maximize,
  Mic,
  MicOff,
  Volume2,
  Settings,
  LogOut,
  Send,
  Smile,
  Gift,
  Heart,
  MoreHorizontal,
  MessageSquare,
  MonitorPlay,
  Layout,
  PictureInPicture,
  EyeOff,
  Headphones,
  Signal,
  CircleDot,
  PanelLeft,
  PanelRight,
  Users,
  HelpCircle,
  Bell,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  X,
  Server,
  Plus,
  Link2,
  Bot,
  Wifi,
  WifiOff,
  Trash2,
  AlertTriangle
} from 'lucide-react';

const EMPTY_CAMERA_FORM = { name: '', location: '', rtspUrl: '', resolution: '1920x1080', fps: '15' };

const CHAT_MESSAGES = [
  { id: 1, user: 'Maximus', avatar: 'https://i.pravatar.cc/150?u=max', badge: 'VIP', time: '10:24 AM', text: 'Hey everyone! 👋', likes: 12 },
  { id: 2, user: 'Jake_22', avatar: 'https://i.pravatar.cc/150?u=jake', badge: 'Member', time: '10:24 AM', text: 'Love the new lighting!', likes: 6 },
  { id: 3, user: 'Tyler', avatar: 'https://i.pravatar.cc/150?u=tyler', badge: 'Member', time: '10:24 AM', text: 'Camera 3 looks insane', likes: 8 },
  { id: 4, user: 'Lockard', avatar: 'https://i.pravatar.cc/150?u=lockard', badge: 'Owner', time: '10:25 AM', text: 'Thanks for being here! 🙏', likes: 24, isOwner: true },
  { id: 5, user: 'Chris', avatar: 'https://i.pravatar.cc/150?u=chris', badge: 'Member', time: '10:25 AM', text: 'Workout stream later? 👀', likes: 4 },
  { id: 6, user: 'Daniel', avatar: 'https://i.pravatar.cc/150?u=dan', badge: 'VIP', time: '10:26 AM', text: 'This is the best setup 🔥', likes: 9 },
  { id: 7, user: 'Alex', avatar: 'https://i.pravatar.cc/150?u=alex', badge: 'Member', time: '10:26 AM', text: 'Appreciate you man!', likes: 3 },
  { id: 8, user: 'Ethan', avatar: 'https://i.pravatar.cc/150?u=ethan', badge: 'Member', time: '10:27 AM', text: 'Always worth it 🙌', likes: 2 },
];

const VOICE_LISTENERS = [
  'https://i.pravatar.cc/150?u=v1',
  'https://i.pravatar.cc/150?u=v2',
  'https://i.pravatar.cc/150?u=v3',
  'https://i.pravatar.cc/150?u=v4',
  'https://i.pravatar.cc/150?u=v5',
];

export default function LockardLive() {
  const [isMicMuted, setIsMicMuted] = useState(false);
  const [isLeftSidebarOpen, setIsLeftSidebarOpen] = useState(true);
  const [isRightSidebarOpen, setIsRightSidebarOpen] = useState(true);
  const [isRTSPModalOpen, setIsRTSPModalOpen] = useState(false);

  // Right Sidebar State (Text vs Voice)
  const [chatMode, setChatMode] = useState('text'); // 'text' | 'voice'

  // Mock Auth State (Toggle this to see Viewer vs Admin view)
  const [isAdmin, setIsAdmin] = useState(true);

  // Gemini API States
  const [chatSummary, setChatSummary] = useState(null);
  const [isSummarizing, setIsSummarizing] = useState(false);

  // AI Stream Copilot States
  const [copilotInput, setCopilotInput] = useState('');
  const [copilotResponse, setCopilotResponse] = useState('How can I help you manage the stream today?');
  const [isCopilotLoading, setIsCopilotLoading] = useState(false);

  // Camera Backend State (bin/admin's Prisma-backed camera API + MCP server)
  const [cameras, setCameras] = useState([]);
  const [isLoadingCameras, setIsLoadingCameras] = useState(true);
  const [cameraError, setCameraError] = useState(null);

  const [newCameraForm, setNewCameraForm] = useState(EMPTY_CAMERA_FORM);
  const [isAddingCamera, setIsAddingCamera] = useState(false);
  const [addCameraError, setAddCameraError] = useState(null);

  // Per-camera reachability test results, keyed by camera id: { status: 'testing' | 'reachable' | 'unreachable', latencyMs?, error? }
  const [connectionTests, setConnectionTests] = useState({});

  const fetchCameras = async () => {
    setIsLoadingCameras(true);
    setCameraError(null);
    try {
      const response = await fetch('/api/cameras');
      if (!response.ok) throw new Error('Failed to load cameras');
      const data = await response.json();
      setCameras(data);
    } catch (error) {
      setCameraError('Could not reach the admin backend at /api/cameras. Is it running (npm run dev in bin/admin)?');
    }
    setIsLoadingCameras(false);
  };

  useEffect(() => {
    fetchCameras();
  }, []);

  const handleAddCamera = async (e) => {
    e.preventDefault();
    if (!newCameraForm.name.trim() || !newCameraForm.location.trim() || !newCameraForm.rtspUrl.trim()) return;

    setIsAddingCamera(true);
    setAddCameraError(null);
    try {
      const response = await fetch('/api/cameras', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: newCameraForm.name.trim(),
          location: newCameraForm.location.trim(),
          rtspUrl: newCameraForm.rtspUrl.trim(),
          resolution: newCameraForm.resolution.trim() || '1920x1080',
          fps: Number(newCameraForm.fps) || 15
        })
      });
      if (!response.ok) {
        const body = await response.json().catch(() => ({}));
        throw new Error(body.error || 'Failed to add camera');
      }
      const camera = await response.json();
      setCameras((prev) => [...prev, camera]);
      setNewCameraForm(EMPTY_CAMERA_FORM);
    } catch (error) {
      setAddCameraError(error.message);
    }
    setIsAddingCamera(false);
  };

  const handleDeleteCamera = async (cameraId) => {
    try {
      const response = await fetch(`/api/cameras/${cameraId}`, { method: 'DELETE' });
      if (!response.ok) throw new Error('Failed to delete camera');
      setCameras((prev) => prev.filter((c) => c.id !== cameraId));
      setConnectionTests((prev) => {
        const next = { ...prev };
        delete next[cameraId];
        return next;
      });
    } catch (error) {
      setCameraError(error.message);
    }
  };

  const handleTestConnection = async (cameraId) => {
    setConnectionTests((prev) => ({ ...prev, [cameraId]: { status: 'testing' } }));
    try {
      const response = await fetch(`/api/cameras/${cameraId}/test`, { method: 'POST' });
      const result = await response.json();
      setConnectionTests((prev) => ({
        ...prev,
        [cameraId]: result.reachable
          ? { status: 'reachable', latencyMs: result.latencyMs }
          : { status: 'unreachable', error: result.error }
      }));
    } catch (error) {
      setConnectionTests((prev) => ({ ...prev, [cameraId]: { status: 'unreachable', error: 'Network error reaching admin backend' } }));
    }
  };

  const handleCopilotSubmit = async (e) => {
    if (e) e.preventDefault();
    if (!copilotInput.trim()) return;

    setIsCopilotLoading(true);
    const apiKey = ""; // API key to be injected externally
    const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-09-2025:generateContent?key=${apiKey}`;

    const prompt = `You are an expert AI assistant helping a live streamer manage their broadcast on 'Lockard Live'. Keep your response very short, friendly, and directly actionable (under 2-3 sentences). The streamer asks: "${copilotInput}"`;

    const payload = {
      contents: [{ parts: [{ text: prompt }] }],
      systemInstruction: {
        parts: [{ text: "Act as a stream moderation and engagement copilot. Be concise." }]
      }
    };

    try {
      const response = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      const result = await response.json();
      if (result.candidates && result.candidates[0].content.parts[0].text) {
        setCopilotResponse(result.candidates[0].content.parts[0].text);
      } else {
        setCopilotResponse("⚠️ Something went wrong processing that.");
      }
    } catch (error) {
      setCopilotResponse("⚠️ Network error trying to reach AI Copilot.");
    }
    setIsCopilotLoading(false);
    setCopilotInput('');
  };

  const generateChatSummary = async () => {
    setIsSummarizing(true);
    setChatSummary(null);
    const apiKey = ""; // API key to be injected externally
    const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-09-2025:generateContent?key=${apiKey}`;

    const prompt = `You are a stream assistant. Summarize the following live chat messages in one short, engaging sentence (under 15 words) to help new viewers catch up. Capture the main topic and vibe. Use emojis.\n\nChat Log:\n` +
      CHAT_MESSAGES.map(m => `${m.user}: ${m.text}`).join('\n');

    const payload = {
      contents: [{ parts: [{ text: prompt }] }]
    };

    let retries = 5;
    let delay = 1000;
    let result = null;

    while (retries > 0) {
      try {
        const response = await fetch(url, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });
        if (!response.ok) throw new Error('API Error');
        result = await response.json();
        break;
      } catch (error) {
        retries--;
        if (retries === 0) {
          setChatSummary("⚠️ Could not generate summary. Please try again.");
          setIsSummarizing(false);
          return;
        }
        await new Promise(r => setTimeout(r, delay));
        delay *= 2;
      }
    }

    if (result && result.candidates && result.candidates[0].content.parts[0].text) {
      setChatSummary(result.candidates[0].content.parts[0].text);
    } else {
      setChatSummary("⚠️ Could not summarize chat.");
    }
    setIsSummarizing(false);
  };

  return (
    <div className="flex flex-col h-screen w-full bg-slate-50 font-sans overflow-hidden text-slate-800">

      {/* --- TOP NAVIGATION BAR --- */}
      <header className="flex-none h-16 bg-white border-b border-slate-200 px-6 flex items-center justify-between z-30 shadow-sm relative">
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2 text-violet-700">
            <Camera className="w-8 h-8" strokeWidth={2.5} />
            <span className="text-xl font-bold tracking-tight text-slate-900">
              LOCKARD <span className="text-violet-600 font-black">LIVE</span>
            </span>
          </div>
        </div>

        <div className="flex items-center gap-5">
          <div className="flex items-center gap-2 bg-red-100 hover:bg-red-200 transition-colors px-3 py-1.5 rounded-full cursor-pointer">
            <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
            <span className="text-xs font-bold text-red-600 tracking-wide">LIVE NOW</span>
          </div>

          <button className="relative text-slate-400 hover:text-slate-600 transition-colors">
            <Bell className="w-5 h-5" />
            <span className="absolute -top-1 -right-1 w-2 h-2 bg-violet-500 border-2 border-white rounded-full" />
          </button>

          {/* Click profile to toggle Admin/Viewer mock state */}
          <div
            onClick={() => setIsAdmin(!isAdmin)}
            className="flex items-center gap-3 cursor-pointer group p-1 rounded-lg hover:bg-slate-50 transition-colors"
            title="Click to toggle Admin/Viewer view"
          >
            <img src="https://i.pravatar.cc/150?u=lockard" alt="User" className="w-8 h-8 rounded-full ring-2 ring-transparent group-hover:ring-violet-200 transition-all" />
            <div className="hidden lg:block text-left leading-tight">
              <div className="text-sm font-bold text-slate-900">Lockard</div>
              <div className="text-xs text-slate-500 font-medium">
                {isAdmin ? 'Owner' : 'Member'}
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* --- MAIN CONTENT AREA --- */}
      <main className="flex-1 flex flex-row overflow-hidden relative">

        {/* LEFT SIDEBAR */}
        <aside className={`w-64 flex-none bg-white border-r border-slate-200 flex flex-col z-20 transition-all duration-300 ${isLeftSidebarOpen ? 'ml-0' : '-ml-64'}`}>
          <div className="flex-1 overflow-y-auto py-6 px-4 flex flex-col custom-scrollbar">

            {/* AI Stream Copilot (Admin Only) - Expanded */}
            {isAdmin ? (
              <section className="flex flex-col h-full">
                <div className="flex items-center justify-between mb-3 px-2">
                  <h3 className="text-xs font-bold text-slate-400 tracking-wider uppercase flex items-center gap-1.5">
                    <Bot className="w-3.5 h-3.5 text-violet-500" />
                    Stream Copilot
                  </h3>
                  <span className="text-[10px] font-bold bg-violet-100 text-violet-600 px-2 py-0.5 rounded-md">AI</span>
                </div>
                <div className="flex-1 bg-slate-50 border border-slate-200 rounded-2xl p-3 flex flex-col gap-3 min-h-[300px]">
                  <div className="flex-1 text-sm text-slate-600 bg-white p-4 rounded-xl border border-slate-100 shadow-sm leading-relaxed overflow-y-auto custom-scrollbar flex flex-col">
                    {isCopilotLoading ? (
                      <div className="flex items-center gap-2 text-slate-400 m-auto">
                        <div className="w-4 h-4 border-2 border-violet-500 border-t-transparent rounded-full animate-spin" />
                        Thinking...
                      </div>
                    ) : (
                      <div className="whitespace-pre-wrap">{copilotResponse}</div>
                    )}
                  </div>
                  <form onSubmit={handleCopilotSubmit} className="relative flex-none">
                    <textarea
                      value={copilotInput}
                      onChange={(e) => setCopilotInput(e.target.value)}
                      placeholder="Ask copilot for stream help..."
                      rows={2}
                      className="w-full bg-white border border-slate-200 text-xs rounded-xl py-2.5 pl-3 pr-10 outline-none focus:border-violet-500 focus:ring-1 focus:ring-violet-500 transition-all resize-none custom-scrollbar shadow-sm"
                      disabled={isCopilotLoading}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' && !e.shiftKey) {
                          e.preventDefault();
                          handleCopilotSubmit(e);
                        }
                      }}
                    />
                    <button
                      type="submit"
                      disabled={isCopilotLoading || !copilotInput.trim()}
                      className="absolute right-2 bottom-2 p-1.5 text-white bg-violet-600 hover:bg-violet-700 rounded-lg transition-colors disabled:opacity-50 shadow-sm"
                    >
                      <Send className="w-3.5 h-3.5" />
                    </button>
                  </form>
                  <div className="flex gap-2 flex-wrap pb-1">
                    <button
                      type="button"
                      onClick={() => setCopilotInput("Suggest a fun poll for the chat")}
                      className="flex-1 whitespace-nowrap text-[10px] font-bold bg-white border border-slate-200 text-slate-500 hover:text-violet-600 hover:border-violet-200 px-2 py-1.5 rounded-md transition-colors shadow-sm text-center"
                    >
                      Poll Ideas
                    </button>
                    <button
                      type="button"
                      onClick={() => setCopilotInput("Write a quick welcome message to new viewers")}
                      className="flex-1 whitespace-nowrap text-[10px] font-bold bg-white border border-slate-200 text-slate-500 hover:text-violet-600 hover:border-violet-200 px-2 py-1.5 rounded-md transition-colors shadow-sm text-center"
                    >
                      Welcome Msg
                    </button>
                  </div>
                </div>
              </section>
            ) : (
              <div className="flex flex-col items-center justify-center h-full text-center px-4 space-y-4 text-slate-400">
                <Bot className="w-12 h-12 text-slate-200" />
                <p className="text-sm font-medium">Stream Copilot is only available to the broadcaster.</p>
              </div>
            )}
          </div>

          {/* Bottom User Profile */}
          <div className="p-4 border-t border-slate-100 bg-slate-50/50 mt-auto flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="relative">
                <img src="https://i.pravatar.cc/150?u=lockard" alt="User" className="w-10 h-10 rounded-full" />
                <div className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-500 border-2 border-white rounded-full" />
              </div>
              <div className="flex flex-col">
                <div className="flex items-center gap-1.5">
                  <span className="text-sm font-bold text-slate-900">Lockard</span>
                  {isAdmin && (
                    <span className="text-[9px] font-black bg-violet-600 text-white px-1.5 py-0.5 rounded-sm tracking-wider">ADMIN</span>
                  )}
                </div>
                <span className="text-xs text-slate-500 font-medium">Online</span>
              </div>
            </div>
            {isAdmin && (
              <button className="text-slate-400 hover:text-slate-600 transition-colors">
                <Settings className="w-5 h-5" />
              </button>
            )}
          </div>
        </aside>

        {/* CENTER CONTENT (VIDEO GRID) */}
        <section className="flex-1 flex flex-col relative z-0 min-w-0 transition-all duration-300">

          {/* Collapse/Expand Toggle Buttons for Sidebars */}
          <button
            onClick={() => setIsLeftSidebarOpen(!isLeftSidebarOpen)}
            className="absolute left-0 top-1/2 -translate-y-1/2 w-5 h-16 bg-white border-y border-r border-slate-200 rounded-r-lg flex items-center justify-center shadow-sm text-slate-400 hover:text-slate-600 hover:bg-slate-50 z-30 transition-colors"
          >
            {isLeftSidebarOpen ? <ChevronLeft className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
          </button>

          <button
            onClick={() => setIsRightSidebarOpen(!isRightSidebarOpen)}
            className="absolute right-0 top-1/2 -translate-y-1/2 w-5 h-16 bg-white border-y border-l border-slate-200 rounded-l-lg flex items-center justify-center shadow-sm text-slate-400 hover:text-slate-600 hover:bg-slate-50 z-30 transition-colors"
          >
            {isRightSidebarOpen ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
          </button>

          {/* Header */}
          <div className="flex-none flex items-center justify-between px-10 py-5 bg-slate-50">
            <div className="flex items-center gap-3">
              <h1 className="text-2xl font-bold text-slate-900">All Cameras</h1>
              <span className="bg-violet-600 text-white text-[10px] font-bold px-2 py-0.5 rounded-md tracking-wider">LIVE</span>
              <span className="text-sm font-medium text-slate-500 border-l border-slate-300 pl-3">
                {cameras.filter((c) => c.isActive).length} active camera{cameras.filter((c) => c.isActive).length === 1 ? '' : 's'}
              </span>
            </div>

            <div className="flex items-center gap-3">
              {isAdmin && (
                <button
                  onClick={() => setIsRTSPModalOpen(true)}
                  className="flex items-center gap-2 px-3 py-1.5 rounded-md text-sm font-semibold bg-indigo-50 text-indigo-700 hover:bg-indigo-100 transition-colors border border-indigo-200 mr-2"
                >
                  <Server className="w-4 h-4" />
                  RTSP Config
                </button>
              )}
              <div className="bg-white border border-slate-200 rounded-lg p-1 flex">
                <button className="flex items-center gap-2 px-3 py-1.5 rounded-md text-sm font-semibold bg-violet-50 text-violet-700">
                  <LayoutGrid className="w-4 h-4" />
                  Grid View
                </button>
                <button className="flex items-center gap-2 px-3 py-1.5 rounded-md text-sm font-semibold text-slate-500 hover:text-slate-700">
                  <LayoutList className="w-4 h-4" />
                  List View
                </button>
              </div>
              <button className="p-2 bg-white border border-slate-200 text-slate-500 hover:text-slate-800 rounded-lg transition-colors shadow-sm">
                <Maximize className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Video Grid */}
          <div className="flex-1 overflow-y-auto px-10 pb-36 custom-scrollbar">
            {cameraError && (
              <div className="mb-4 flex items-center gap-2 bg-red-50 border border-red-200 text-red-700 text-sm font-medium px-4 py-3 rounded-xl">
                <AlertTriangle className="w-4 h-4 flex-none" />
                {cameraError}
              </div>
            )}

            {isLoadingCameras ? (
              <div className="flex items-center justify-center h-full min-h-[300px] text-slate-400 gap-2">
                <div className="w-5 h-5 border-2 border-violet-500 border-t-transparent rounded-full animate-spin" />
                Loading cameras...
              </div>
            ) : cameras.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-full min-h-[300px] text-center text-slate-400 gap-3">
                <Camera className="w-12 h-12 text-slate-200" />
                <p className="text-sm font-medium">No cameras yet. Use "RTSP Config" above to add your first one.</p>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-5 h-full min-h-[600px]">
                {cameras.map((cam) => {
                  const test = connectionTests[cam.id];
                  return (
                    <div key={cam.id} className="relative rounded-2xl overflow-hidden group bg-slate-900 shadow-sm border border-slate-200 flex flex-col min-h-[300px]">
                      <div className="absolute inset-0 w-full h-full bg-gradient-to-br from-slate-800 to-slate-950 flex items-center justify-center">
                        <Camera className="w-16 h-16 text-slate-700" strokeWidth={1.5} />
                      </div>
                      <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-black/70 to-transparent pointer-events-none" />
                      <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/80 to-transparent pointer-events-none" />

                      {/* Top Elements */}
                      <div className="absolute top-0 inset-x-0 p-4 flex justify-between items-start z-10">
                        <div>
                          <div className="text-white font-bold text-lg drop-shadow-md">{cam.name}</div>
                          <div className="text-white/80 text-sm font-medium drop-shadow-md">{cam.location}</div>
                        </div>
                        <div className={`text-white text-[10px] font-bold px-2 py-0.5 rounded-md tracking-wider flex items-center gap-1 shadow-sm border backdrop-blur-sm ${cam.isActive ? 'bg-red-500/90 border-red-400/50' : 'bg-slate-600/90 border-slate-400/50'}`}>
                          {cam.isActive ? 'LIVE' : 'OFFLINE'}
                        </div>
                      </div>

                      {/* Bottom Elements with Quick Actions */}
                      <div className="absolute bottom-0 inset-x-0 p-4 flex justify-between items-end z-10">
                        <div className="flex flex-col gap-1.5">
                          <div className="flex items-center gap-2 bg-black/40 backdrop-blur-md border border-white/10 px-2.5 py-1 rounded-lg w-fit">
                            <div className={`w-2 h-2 rounded-full ${cam.isActive ? 'bg-emerald-400 animate-pulse' : 'bg-slate-500'}`} />
                            <span className="text-white text-xs font-bold tracking-wide">{cam.resolution} · {cam.fps}fps</span>
                          </div>
                          {test && (
                            <div className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg w-fit backdrop-blur-md border text-[11px] font-bold ${test.status === 'testing' ? 'bg-black/40 border-white/10 text-white' :
                                test.status === 'reachable' ? 'bg-emerald-500/90 border-emerald-400/50 text-white' :
                                  'bg-red-500/90 border-red-400/50 text-white'
                              }`}>
                              {test.status === 'testing' && <div className="w-3 h-3 border-2 border-white border-t-transparent rounded-full animate-spin" />}
                              {test.status === 'reachable' && <Wifi className="w-3 h-3" />}
                              {test.status === 'unreachable' && <WifiOff className="w-3 h-3" />}
                              {test.status === 'testing' ? 'Testing…' : test.status === 'reachable' ? `Reachable (${test.latencyMs}ms)` : 'Unreachable'}
                            </div>
                          )}
                        </div>

                        {/* Hover Quick Actions */}
                        <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                          <button
                            title="Test network connection to this camera"
                            onClick={() => handleTestConnection(cam.id)}
                            disabled={test?.status === 'testing'}
                            className="p-2 bg-black/40 hover:bg-black/60 backdrop-blur-md border border-white/10 text-white rounded-lg transition-colors disabled:opacity-50"
                          >
                            <Wifi className="w-4 h-4" />
                          </button>
                          <button
                            title="Picture in Picture"
                            className="p-2 bg-black/40 hover:bg-black/60 backdrop-blur-md border border-white/10 text-white rounded-lg transition-colors"
                          >
                            <PictureInPicture className="w-4 h-4" />
                          </button>
                          <button
                            title="Full Screen"
                            className="p-2 bg-black/40 hover:bg-black/60 backdrop-blur-md border border-white/10 text-white rounded-lg transition-colors"
                          >
                            <Maximize className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Floating Control Bar */}
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 w-full max-w-3xl px-6">
            <div className="bg-white/90 backdrop-blur-xl border border-slate-200/50 shadow-2xl rounded-full px-6 py-3 flex items-center justify-between gap-4">

              {/* Left: Status */}
              <div className="flex items-center gap-3">
                <div className="p-2 bg-emerald-100 text-emerald-600 rounded-lg">
                  <Signal className="w-5 h-5" />
                </div>
                <div className="flex flex-col">
                  <span className="text-[10px] font-bold text-slate-400 tracking-widest uppercase">Stream Status</span>
                  <span className="text-sm font-bold text-slate-800 leading-tight whitespace-nowrap">
                    {cameras.length === 0 ? 'No cameras configured' : `${cameras.filter((c) => c.isActive).length} of ${cameras.length} cameras active`}
                  </span>
                </div>
              </div>

              {/* Center: Controls */}
              <div className="flex items-center gap-6">
                <button
                  onClick={() => setIsMicMuted(!isMicMuted)}
                  className="flex flex-col items-center gap-1 group"
                >
                  <div className={`p-3 rounded-full transition-all duration-200 ${isMicMuted ? 'bg-red-50 text-red-500 border border-red-100' : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50 shadow-sm'}`}>
                    {isMicMuted ? <MicOff className="w-5 h-5" /> : <Mic className="w-5 h-5" />}
                  </div>
                  <span className="text-[10px] font-bold text-slate-500 group-hover:text-slate-800">Mute Mic</span>
                </button>

                <button className="flex flex-col items-center gap-1 group">
                  <div className="p-3 bg-white border border-slate-200 text-slate-600 rounded-full hover:bg-slate-50 shadow-sm transition-all duration-200">
                    <Volume2 className="w-5 h-5" />
                  </div>
                  <span className="text-[10px] font-bold text-slate-500 group-hover:text-slate-800">Speaker</span>
                </button>

                <button className="flex flex-col items-center gap-1 group -mt-4">
                  <div className="p-4 bg-violet-600 text-white rounded-full shadow-lg shadow-violet-200 hover:scale-105 active:scale-95 transition-all duration-200 border-4 border-white">
                    <MonitorPlay className="w-6 h-6" />
                  </div>
                  <span className="text-[10px] font-bold text-violet-700 whitespace-nowrap">Push to Talk</span>
                </button>

                <button className="flex flex-col items-center gap-1 group">
                  <div className="p-3 bg-white border border-slate-200 text-slate-600 rounded-full hover:bg-red-50 hover:text-red-500 hover:border-red-100 shadow-sm transition-all duration-200">
                    <LogOut className="w-5 h-5" />
                  </div>
                  <span className="text-[10px] font-bold text-slate-500 group-hover:text-red-500">Leave</span>
                </button>
              </div>

              {/* Right: Viewers */}
              <div className="flex items-center gap-3 justify-end">
                <div className="flex flex-col items-end">
                  <span className="text-[10px] font-bold text-slate-400 tracking-widest uppercase">Viewers</span>
                  <span className="text-lg font-black text-slate-800 leading-tight">128</span>
                </div>
                <div className="p-2 text-slate-400">
                  <Users className="w-6 h-6" />
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* RIGHT SIDEBAR (CHAT & VOICE) */}
        <aside className={`w-80 flex-none bg-white border-l border-slate-200 flex flex-col z-20 transition-all duration-300 ${isRightSidebarOpen ? 'mr-0' : '-mr-80'}`}>

          {/* Sidebar Header */}
          <div className="h-16 px-5 border-b border-slate-100 flex items-center justify-between bg-white z-10 flex-none">
            <div className="flex items-center gap-3">
              <h2 className="text-sm font-bold text-slate-900 tracking-wide uppercase">
                {chatMode === 'text' ? 'LIVE CHAT' : 'VOICE CHAT'}
              </h2>
              {chatMode === 'text' ? (
                <button
                  onClick={generateChatSummary}
                  disabled={isSummarizing}
                  className="flex items-center gap-1.5 px-2 py-1 text-[10px] font-bold text-violet-700 bg-violet-100 hover:bg-violet-200 rounded-md transition-colors disabled:opacity-50"
                >
                  <Sparkles className="w-3 h-3" />
                  {isSummarizing ? '...' : 'CATCH UP'}
                </button>
              ) : (
                <span className="text-[10px] font-bold bg-violet-100 text-violet-600 px-2 py-0.5 rounded-md">BETA</span>
              )}
            </div>
            <div className="flex items-center gap-2 text-sm font-semibold text-slate-500">
              <div className="flex items-center gap-1.5 mr-2">
                <Users className="w-4 h-4" /> 128
              </div>
              <button
                onClick={() => setChatMode(prev => prev === 'text' ? 'voice' : 'text')}
                className={`p-1.5 rounded-lg transition-colors shadow-sm border ${chatMode === 'voice' ? 'bg-violet-50 border-violet-100 text-violet-600' : 'bg-white border-slate-200 text-slate-500 hover:bg-slate-50'}`}
                title={chatMode === 'text' ? "Switch to Voice Chat" : "Switch to Text Chat"}
              >
                {chatMode === 'text' ? <Headphones className="w-4 h-4" /> : <MessageSquare className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {/* Conditional Rendering: Text Chat vs Voice Chat */}
          {chatMode === 'text' ? (
            <>
              {/* AI Summary Banner */}
              {(chatSummary || isSummarizing) && (
                <div className="bg-gradient-to-r from-violet-50 to-fuchsia-50 p-3 border-b border-violet-100 relative shadow-inner flex-none">
                  <div className="flex gap-2 items-start text-sm text-violet-900 font-medium leading-snug pr-6">
                    <Sparkles className="w-4 h-4 text-violet-500 mt-0.5 flex-none" />
                    <div>
                      {isSummarizing ? (
                        <div className="flex items-center gap-2">
                          <div className="w-3 h-3 border-2 border-violet-500 border-t-transparent rounded-full animate-spin" />
                          Analyzing chat vibe...
                        </div>
                      ) : chatSummary}
                    </div>
                  </div>
                  {!isSummarizing && (
                    <button onClick={() => setChatSummary(null)} className="absolute top-2 right-2 p-1 text-violet-400 hover:text-violet-600 rounded-full hover:bg-violet-100/50 transition-colors">
                      <X className="w-4 h-4" />
                    </button>
                  )}
                </div>
              )}

              {/* Chat Messages Area */}
              <div className="flex-1 overflow-y-auto p-4 space-y-5 custom-scrollbar bg-slate-50/30">
                {CHAT_MESSAGES.map((msg) => (
                  <div
                    key={msg.id}
                    className={`flex gap-3 ${msg.isOwner ? 'bg-violet-50/50 p-2 rounded-xl' : ''}`}
                  >
                    <img src={msg.avatar} alt={msg.user} className="w-8 h-8 rounded-full flex-none mt-1" />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-baseline gap-2 mb-0.5 flex-wrap">
                        <span className="font-bold text-sm text-slate-900">{msg.user}</span>
                        <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded-sm uppercase tracking-wider ${msg.badge === 'Owner' ? 'bg-violet-600 text-white' :
                            msg.badge === 'VIP' ? 'bg-amber-400 text-amber-950' :
                              'bg-slate-200 text-slate-600'
                          }`}>
                          {msg.badge}
                        </span>
                        <span className="text-xs text-slate-400 ml-auto">{msg.time}</span>
                      </div>
                      <p className="text-sm text-slate-700 leading-relaxed break-words">{msg.text}</p>
                    </div>
                    <div className="flex flex-col items-center justify-end flex-none text-slate-400 self-end">
                      <button className="hover:text-pink-500 transition-colors flex items-center gap-1 text-xs font-semibold">
                        <Heart className={`w-3.5 h-3.5 ${msg.likes > 10 ? 'fill-pink-500 text-pink-500' : ''}`} />
                        {msg.likes > 0 && msg.likes}
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* Chat Composer */}
              <div className="p-4 bg-white border-t border-slate-100 flex-none">
                <div className="relative">
                  <input
                    type="text"
                    placeholder="Type a message..."
                    className="w-full bg-slate-100 text-sm font-medium text-slate-900 placeholder-slate-400 rounded-xl py-3 pl-4 pr-24 outline-none focus:ring-2 focus:ring-violet-500/20 focus:bg-white transition-all"
                  />
                  <div className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center gap-1">
                    <button className="p-1.5 text-slate-400 hover:text-slate-600 transition-colors">
                      <Smile className="w-5 h-5" />
                    </button>
                    <button className="p-1.5 text-slate-400 hover:text-slate-600 transition-colors">
                      <Gift className="w-5 h-5" />
                    </button>
                    <button className="p-2 bg-violet-600 hover:bg-violet-700 text-white rounded-lg ml-1 shadow-sm transition-colors">
                      <Send className="w-4 h-4" />
                    </button>
                  </div>
                </div>
                <div className="mt-3 flex items-center justify-between text-xs font-medium text-slate-400">
                  <div className="flex items-center gap-1.5">
                    <HelpCircle className="w-3.5 h-3.5" />
                    Slow Mode is On
                  </div>
                  <Settings className="w-3.5 h-3.5 cursor-pointer hover:text-slate-600" />
                </div>
              </div>
            </>
          ) : (
            /* Voice Chat Area */
            <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-4 bg-slate-50/30 custom-scrollbar">
              <div className="bg-white border border-slate-200 shadow-sm rounded-2xl p-5 flex flex-col gap-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-start gap-3">
                    <div className="bg-violet-100 p-2 rounded-lg text-violet-600">
                      <Headphones className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-sm font-bold text-slate-800">Community Lobby</div>
                      <div className="text-xs text-slate-500 font-medium">12 listening</div>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col gap-1 mt-2">
                  {VOICE_LISTENERS.map((src, i) => (
                    <div key={i} className="flex items-center gap-3 p-2 rounded-xl hover:bg-slate-50 transition-colors cursor-pointer group">
                      <div className="relative">
                        <img src={src} alt="listener" className="w-8 h-8 rounded-full border-2 border-transparent group-hover:border-violet-200 transition-colors" />
                        {i === 0 && (
                          <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-violet-500 rounded-full border-2 border-white flex items-center justify-center">
                            <Mic className="w-2 h-2 text-white" />
                          </div>
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="text-sm font-semibold text-slate-700 truncate">
                          {i === 0 ? 'Lockard' : i === 1 ? 'Jake_22' : i === 2 ? 'Maximus' : `User ${i + 1}`}
                        </div>
                        {i === 0 && <div className="text-[10px] text-violet-500 font-bold uppercase tracking-wider">Speaking...</div>}
                      </div>
                    </div>
                  ))}
                  <div className="flex items-center gap-3 p-2 rounded-xl text-slate-500 hover:bg-slate-50 transition-colors cursor-pointer mt-1">
                    <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center border-2 border-transparent">
                      <span className="text-xs font-bold">+7</span>
                    </div>
                    <span className="text-sm font-medium">More listeners</span>
                  </div>
                </div>

                <button className="w-full mt-4 bg-violet-600 hover:bg-violet-700 text-white font-semibold py-3 rounded-xl transition-all shadow-md shadow-violet-200 active:scale-95">
                  Join Voice Channel
                </button>
              </div>
            </div>
          )}
        </aside>

      </main>

      {/* --- RTSP CONFIGURATION MODAL --- */}
      {isRTSPModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl overflow-hidden flex flex-col border border-slate-200">
            {/* Modal Header */}
            <div className="p-5 border-b border-slate-100 flex items-center justify-between bg-slate-50">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-indigo-100 text-indigo-600 rounded-lg">
                  <Server className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-lg font-bold text-slate-900">RTSP Stream Settings</h2>
                  <p className="text-xs text-slate-500 font-medium">Configure internal camera IP streams for broadcasting.</p>
                </div>
              </div>
              <button
                onClick={() => setIsRTSPModalOpen(false)}
                className="p-2 text-slate-400 hover:text-slate-700 hover:bg-slate-200 rounded-xl transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 overflow-y-auto max-h-[60vh] space-y-6 custom-scrollbar bg-white">

              {/* Add New Stream Form */}
              <form onSubmit={handleAddCamera} className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-4">
                <h3 className="text-sm font-bold text-slate-800 flex items-center gap-2">
                  <Plus className="w-4 h-4 text-violet-600" />
                  Add New Source
                </h3>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-500 mb-1.5 uppercase tracking-wide">Camera Name</label>
                    <input
                      type="text"
                      placeholder="e.g. Front Door"
                      value={newCameraForm.name}
                      onChange={(e) => setNewCameraForm((prev) => ({ ...prev, name: e.target.value }))}
                      className="w-full bg-white border border-slate-300 text-sm rounded-lg px-3 py-2 outline-none focus:border-violet-500 focus:ring-1 focus:ring-violet-500 transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-500 mb-1.5 uppercase tracking-wide">Location</label>
                    <input
                      type="text"
                      placeholder="e.g. Porch"
                      value={newCameraForm.location}
                      onChange={(e) => setNewCameraForm((prev) => ({ ...prev, location: e.target.value }))}
                      className="w-full bg-white border border-slate-300 text-sm rounded-lg px-3 py-2 outline-none focus:border-violet-500 focus:ring-1 focus:ring-violet-500 transition-all"
                    />
                  </div>
                  <div className="col-span-2">
                    <label className="block text-xs font-bold text-slate-500 mb-1.5 uppercase tracking-wide">RTSP URL</label>
                    <div className="relative">
                      <Link2 className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                      <input
                        type="text"
                        placeholder="rtsp://admin:password@192.168.x.x:554/stream"
                        value={newCameraForm.rtspUrl}
                        onChange={(e) => setNewCameraForm((prev) => ({ ...prev, rtspUrl: e.target.value }))}
                        className="w-full bg-white border border-slate-300 text-sm rounded-lg pl-9 pr-3 py-2 outline-none focus:border-violet-500 focus:ring-1 focus:ring-violet-500 transition-all font-mono"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-500 mb-1.5 uppercase tracking-wide">Resolution</label>
                    <input
                      type="text"
                      placeholder="1920x1080"
                      value={newCameraForm.resolution}
                      onChange={(e) => setNewCameraForm((prev) => ({ ...prev, resolution: e.target.value }))}
                      className="w-full bg-white border border-slate-300 text-sm rounded-lg px-3 py-2 outline-none focus:border-violet-500 focus:ring-1 focus:ring-violet-500 transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-500 mb-1.5 uppercase tracking-wide">FPS</label>
                    <input
                      type="number"
                      min="1"
                      placeholder="15"
                      value={newCameraForm.fps}
                      onChange={(e) => setNewCameraForm((prev) => ({ ...prev, fps: e.target.value }))}
                      className="w-full bg-white border border-slate-300 text-sm rounded-lg px-3 py-2 outline-none focus:border-violet-500 focus:ring-1 focus:ring-violet-500 transition-all"
                    />
                  </div>
                </div>
                {addCameraError && (
                  <div className="flex items-center gap-2 text-xs font-semibold text-red-600 bg-red-50 border border-red-200 rounded-lg px-3 py-2">
                    <AlertTriangle className="w-3.5 h-3.5 flex-none" />
                    {addCameraError}
                  </div>
                )}
                <button
                  type="submit"
                  disabled={isAddingCamera}
                  className="w-full py-2.5 bg-slate-900 hover:bg-slate-800 text-white text-sm font-bold rounded-lg transition-colors disabled:opacity-50"
                >
                  {isAddingCamera ? 'Adding…' : 'Add Camera to Grid'}
                </button>
              </form>

              {/* Existing Streams */}
              <div>
                <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">Active Streams ({cameras.length})</h3>
                <div className="space-y-3">
                  {cameras.length === 0 && (
                    <p className="text-sm text-slate-400 text-center py-4">No cameras added yet.</p>
                  )}
                  {cameras.map((cam) => {
                    const test = connectionTests[cam.id];
                    return (
                      <div key={cam.id} className="flex items-center gap-4 p-3 bg-white border border-slate-200 rounded-xl hover:border-violet-300 transition-colors group">
                        <div className="w-12 h-12 rounded-lg bg-slate-100 flex-none flex items-center justify-center">
                          <Camera className="w-5 h-5 text-slate-400" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-1">
                            <span className="text-sm font-bold text-slate-900">{cam.name}</span>
                            <span className="text-[10px] font-semibold text-slate-500 bg-slate-100 px-1.5 py-0.5 rounded">{cam.location}</span>
                            {cam.isActive && <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 ml-auto" />}
                          </div>
                          <div className="text-xs text-slate-500 font-mono truncate bg-slate-50 px-2 py-1 rounded border border-slate-100 group-hover:border-slate-200 transition-colors">
                            {cam.rtspUrl}
                          </div>
                          {test && (
                            <div className={`mt-1.5 inline-flex items-center gap-1.5 text-[11px] font-bold ${test.status === 'testing' ? 'text-slate-500' :
                                test.status === 'reachable' ? 'text-emerald-600' :
                                  'text-red-600'
                              }`}>
                              {test.status === 'testing' && <div className="w-3 h-3 border-2 border-slate-400 border-t-transparent rounded-full animate-spin" />}
                              {test.status === 'reachable' && <Wifi className="w-3 h-3" />}
                              {test.status === 'unreachable' && <WifiOff className="w-3 h-3" />}
                              {test.status === 'testing' ? 'Testing…' : test.status === 'reachable' ? `Reachable (${test.latencyMs}ms)` : `Unreachable${test.error ? `: ${test.error}` : ''}`}
                            </div>
                          )}
                        </div>
                        <div className="flex items-center gap-1 flex-none opacity-0 group-hover:opacity-100 transition-opacity">
                          <button
                            type="button"
                            title="Test network connection"
                            onClick={() => handleTestConnection(cam.id)}
                            disabled={test?.status === 'testing'}
                            className="p-2 text-slate-400 hover:text-violet-600 hover:bg-violet-50 rounded-lg transition-colors disabled:opacity-50"
                          >
                            <Wifi className="w-4 h-4" />
                          </button>
                          <button
                            type="button"
                            title="Delete camera"
                            onClick={() => handleDeleteCamera(cam.id)}
                            className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

            </div>

            {/* Modal Footer */}
            <div className="p-4 border-t border-slate-100 bg-slate-50 flex items-center justify-between gap-3">
              <span className="text-xs text-slate-400 font-medium">Changes save immediately to the admin backend.</span>
              <button
                onClick={() => setIsRTSPModalOpen(false)}
                className="px-4 py-2 text-sm font-bold text-white bg-violet-600 hover:bg-violet-700 rounded-lg shadow-sm shadow-violet-200 transition-colors"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Global Styles for Custom Scrollbar to maintain clean aesthetics */}
      <style dangerouslySetInnerHTML={{
        __html: `
        .custom-scrollbar::-webkit-scrollbar {
          width: 6px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background-color: #cbd5e1;
          border-radius: 20px;
        }
        .custom-scrollbar:hover::-webkit-scrollbar-thumb {
          background-color: #94a3b8;
        }
      `}} />
    </div>
  );
}