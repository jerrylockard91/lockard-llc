import { useState, useRef } from 'react';
import {
  Camera, LayoutDashboard, LayoutGrid, MessageSquare, Mic, MicOff, Bell, Users,
  Settings, Star, Volume2, VolumeX, Maximize2, List, Plus, Headphones, LogOut,
  Send, Smile, Gift, X, ChevronDown, Wifi, Bed, Dumbbell, Bath, Tv,
  MoreHorizontal, Pin, Heart, Trash2, Check, Loader2, Crown, Radio,
} from 'lucide-react';

/* ---------------------------- Static data ---------------------------- */

const ROOM_ICON = { Bedroom: Bed, 'Living Room': Tv, Gym: Dumbbell, Bathroom: Bath };

const ROOM_GRADIENT = {
  Bedroom: 'from-amber-950 via-slate-900 to-violet-950',
  'Living Room': 'from-violet-950 via-slate-900 to-blue-950',
  Gym: 'from-fuchsia-950 via-slate-900 to-violet-950',
  Bathroom: 'from-cyan-950 via-slate-900 to-blue-950',
};

const ROLE_STYLE = {
  Owner: 'bg-violet-500/15 text-violet-300 border border-violet-500/30',
  VIP: 'bg-amber-500/15 text-amber-300 border border-amber-500/30',
  Member: 'bg-slate-500/15 text-slate-300 border border-slate-500/30',
};

const AVATAR_COLORS = ['bg-violet-600', 'bg-blue-600', 'bg-emerald-600', 'bg-amber-600', 'bg-pink-600', 'bg-cyan-600', 'bg-indigo-600', 'bg-rose-600'];

const SIDEBAR_NAV = [
  { label: 'Dashboard', icon: LayoutDashboard },
  { label: 'Live Cameras', icon: LayoutGrid, active: true },
  { label: 'Chat', icon: MessageSquare, badge: 12 },
  { label: 'Voice Chat', icon: Mic },
  { label: 'Notifications', icon: Bell, badge: 3 },
  { label: 'Membership', icon: Crown },
  { label: 'Settings', icon: Settings },
];

const initialCameras = [
  { id: 1, name: 'Camera 1', room: 'Bedroom', resolution: '1080p', url: 'rtsp://192.168.1.101:554/stream1', username: 'admin', password: '', live: true, favorite: false, muted: false },
  { id: 2, name: 'Camera 2', room: 'Living Room', resolution: '1080p', url: 'rtsp://192.168.1.102:554/stream1', username: 'admin', password: '', live: true, favorite: false, muted: false },
  { id: 3, name: 'Camera 3', room: 'Gym', resolution: '1080p', url: 'rtsp://192.168.1.103:554/stream1', username: 'admin', password: '', live: true, favorite: false, muted: false },
  { id: 4, name: 'Camera 4', room: 'Bathroom', resolution: '1080p', url: 'rtsp://192.168.1.104:554/stream1', username: 'admin', password: '', live: true, favorite: false, muted: false },
];

const initialMessages = [
  { id: 1, name: 'Maximus', role: 'VIP', time: '10:24 AM', text: 'Hey everyone! 👋', likes: 12 },
  { id: 2, name: 'Jake_22', role: 'Member', time: '10:24 AM', text: 'Love the new lighting!', likes: 6 },
  { id: 3, name: 'Tyler', role: 'Member', time: '10:24 AM', text: 'Camera 3 looks insane', likes: 8 },
  { id: 4, name: 'Lockard', role: 'Owner', time: '10:25 AM', text: 'Thanks for being here 🙏', likes: 24, pinned: true },
  { id: 5, name: 'Chris', role: 'Member', time: '10:25 AM', text: 'Workout stream later?', likes: 4 },
  { id: 6, name: 'Daniel', role: 'VIP', time: '10:26 AM', text: 'This is the best setup 🔥', likes: 9, tipAmount: 25 },
  { id: 7, name: 'Alex', role: 'Member', time: '10:26 AM', text: 'Appreciate you man!', likes: 3 },
  { id: 8, name: 'Ethan', role: 'Member', time: '10:27 AM', text: 'Always worth it 🙌', likes: 2 },
];

/* -------------------------- Small helpers -------------------------- */

function avatarColor(name) {
  return AVATAR_COLORS[name.charCodeAt(0) % AVATAR_COLORS.length];
}

function Avatar({ name, size = 'md' }) {
  const sizeClass = size === 'sm' ? 'w-7 h-7 text-xs' : size === 'lg' ? 'w-11 h-11 text-base' : 'w-9 h-9 text-sm';
  return (
    <div className={`${sizeClass} ${avatarColor(name)} rounded-full flex items-center justify-center font-semibold text-white shrink-0`}>
      {name.charAt(0).toUpperCase()}
    </div>
  );
}

function RoleBadge({ role }) {
  return (
    <span className={`text-xs font-medium px-1.5 rounded ${ROLE_STYLE[role] || ROLE_STYLE.Member}`}>
      {role}
    </span>
  );
}

function ModalShell({ title, onClose, children, widthClass = 'max-w-md' }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4" onClick={onClose}>
      <div className={`w-full ${widthClass} max-h-[90vh] overflow-y-auto bg-slate-900 border border-slate-700 rounded-2xl shadow-2xl`} onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center justify-between px-5 py-4 border-b border-slate-800 sticky top-0 bg-slate-900 rounded-t-2xl">
          <h3 className="text-slate-100 font-semibold text-lg">{title}</h3>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-200 p-1.5 rounded-lg hover:bg-slate-800 transition-colors">
            <X size={18} />
          </button>
        </div>
        <div className="p-5">{children}</div>
      </div>
    </div>
  );
}

function CameraTile({ cam, onFav, onMute, onExpand, onEdit }) {
  const RoomIcon = ROOM_ICON[cam.room] || Camera;
  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900 overflow-hidden group">
      <div className={`relative aspect-video bg-gradient-to-br ${ROOM_GRADIENT[cam.room] || 'from-slate-800 to-slate-900'} flex items-center justify-center`}>
        <RoomIcon size={56} className="text-white opacity-10" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/30" />

        <div className="absolute top-3 left-3">
          <div className="text-white font-medium text-sm drop-shadow">{cam.name}</div>
          <div className="text-slate-300 text-xs drop-shadow">{cam.room}</div>
        </div>

        <div className="absolute top-3 right-3 flex items-center gap-2.5">
          {cam.live && (
            <span className="flex items-center gap-1 bg-red-600 text-white text-xs font-bold px-2 py-0.5 rounded">
              <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" /> LIVE
            </span>
          )}
          <button onClick={() => onFav(cam.id)} className="text-white/70 hover:text-amber-400 transition-colors">
            <Star size={16} fill={cam.favorite ? 'currentColor' : 'none'} className={cam.favorite ? 'text-amber-400' : ''} />
          </button>
          <button onClick={() => onEdit(cam)} className="text-white/70 hover:text-white transition-colors opacity-0 group-hover:opacity-100">
            <Settings size={15} />
          </button>
        </div>

        <div className="absolute bottom-3 left-3 flex items-center gap-1.5 text-xs text-white">
          <span className={`w-2 h-2 rounded-full ${cam.live ? 'bg-emerald-500' : 'bg-slate-500'}`} />
          {cam.resolution}
        </div>
        <div className="absolute bottom-3 right-3 flex items-center gap-3 text-white text-xs">
          <span className="flex items-center gap-1"><Users size={13} />128</span>
          <button onClick={() => onMute(cam.id)} className="hover:text-violet-300 transition-colors">
            {cam.muted ? <VolumeX size={15} /> : <Volume2 size={15} />}
          </button>
          <button onClick={() => onExpand(cam)} className="hover:text-violet-300 transition-colors">
            <Maximize2 size={14} />
          </button>
        </div>
      </div>
    </div>
  );
}

function CameraRow({ cam, onFav, onMute, onExpand, onEdit }) {
  const RoomIcon = ROOM_ICON[cam.room] || Camera;
  return (
    <div className="flex items-center gap-4 p-3 rounded-xl border border-slate-800 bg-slate-900 hover:border-slate-700 transition-colors">
      <div className={`w-20 h-14 shrink-0 rounded-lg bg-gradient-to-br ${ROOM_GRADIENT[cam.room] || 'from-slate-800 to-slate-900'} flex items-center justify-center relative`}>
        <RoomIcon size={22} className="text-white opacity-20" />
        {cam.live && <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />}
      </div>
      <div className="flex-1 min-w-0">
        <div className="text-sm font-medium text-slate-100">{cam.name}</div>
        <div className="text-xs text-slate-500">{cam.room} · {cam.resolution}</div>
      </div>
      {cam.live && <span className="bg-red-600 text-white text-xs font-bold px-2 py-0.5 rounded shrink-0">LIVE</span>}
      <span className="flex items-center gap-1 text-xs text-slate-400 shrink-0"><Users size={13} />128</span>
      <button onClick={() => onFav(cam.id)} className="text-slate-500 hover:text-amber-400 transition-colors shrink-0">
        <Star size={15} fill={cam.favorite ? 'currentColor' : 'none'} className={cam.favorite ? 'text-amber-400' : ''} />
      </button>
      <button onClick={() => onMute(cam.id)} className="text-slate-500 hover:text-violet-400 transition-colors shrink-0">
        {cam.muted ? <VolumeX size={15} /> : <Volume2 size={15} />}
      </button>
      <button onClick={() => onEdit(cam)} className="text-slate-500 hover:text-violet-400 transition-colors shrink-0">
        <Settings size={15} />
      </button>
      <button onClick={() => onExpand(cam)} className="text-slate-500 hover:text-violet-400 transition-colors shrink-0">
        <Maximize2 size={15} />
      </button>
    </div>
  );
}

function ChatMessage({ m }) {
  return (
    <div className={`flex gap-2.5 ${m.pinned ? 'bg-violet-500/5 -mx-2 px-2 py-2 rounded-lg' : ''}`}>
      <Avatar name={m.name} size="sm" />
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-1.5 flex-wrap">
          <span className="text-sm font-medium text-slate-100">{m.name}</span>
          <RoleBadge role={m.role} />
          <span className="text-xs text-slate-500">{m.time}</span>
        </div>
        {m.text && <p className="text-sm text-slate-300 mt-0.5 break-words">{m.text}</p>}
        {m.tipAmount ? (
          <div className="mt-1.5 inline-flex items-center gap-1.5 bg-gradient-to-r from-amber-500/15 to-violet-500/15 border border-amber-500/30 rounded-lg px-2.5 py-1.5">
            <Gift size={14} className="text-amber-400" />
            <span className="text-sm text-amber-300 font-medium">Tipped ${m.tipAmount}</span>
          </div>
        ) : null}
        {m.likes > 0 && (
          <div className="flex items-center gap-1 mt-1 text-xs text-slate-500">
            <Heart size={12} /> {m.likes}
          </div>
        )}
      </div>
    </div>
  );
}

/* ------------------------------ Main ------------------------------ */

export default function LockardLiveDashboard() {
  const [cameras, setCameras] = useState(initialCameras);
  const [messages, setMessages] = useState(initialMessages);
  const [viewMode, setViewMode] = useState('grid');
  const [theaterMode, setTheaterMode] = useState(false);
  const [messageInput, setMessageInput] = useState('');
  const [micMuted, setMicMuted] = useState(false);
  const [deafened, setDeafened] = useState(false);
  const [pushToTalking, setPushToTalking] = useState(false);
  const [inVoice, setInVoice] = useState(true);
  const [rtspModal, setRtspModal] = useState(null);
  const [expandCamera, setExpandCamera] = useState(null);
  const [testStatus, setTestStatus] = useState('idle');
  const [pinnedVisible, setPinnedVisible] = useState(true);
  const [viewerListOpen, setViewerListOpen] = useState(false);
  const [chatMenuOpen, setChatMenuOpen] = useState(false);
  const [slowMode, setSlowMode] = useState(true);
  const [emojiOpen, setEmojiOpen] = useState(false);
  const [tipPanelOpen, setTipPanelOpen] = useState(false);
  const [tipGoal, setTipGoal] = useState(500);
  const [goalInput, setGoalInput] = useState('500');

  const cameraIdRef = useRef(5);
  const messageIdRef = useRef(9);

  const onlineCameras = cameras.filter((c) => c.live).length;
  const pinnedMsg = messages.find((m) => m.pinned);
  const tipTotal = messages.reduce((sum, m) => sum + (m.tipAmount || 0), 0);
  const tipPct = Math.min(100, Math.round((tipTotal / tipGoal) * 100));
  const ExpandRoomIcon = expandCamera ? ROOM_ICON[expandCamera.room] || Camera : Camera;

  function toggleFavorite(id) {
    setCameras((cams) => cams.map((c) => (c.id === id ? { ...c, favorite: !c.favorite } : c)));
  }

  function toggleMute(id) {
    setCameras((cams) => cams.map((c) => (c.id === id ? { ...c, muted: !c.muted } : c)));
  }

  function openNewCameraModal() {
    setTestStatus('idle');
    setRtspModal({ id: null, name: '', room: '', resolution: '1080p', url: '', username: '', password: '', live: true, favorite: false, muted: false });
  }

  function openEditCameraModal(camera) {
    setTestStatus('idle');
    setRtspModal({ ...camera });
  }

  function saveCameraModal() {
    if (!rtspModal.name.trim()) return;
    if (rtspModal.id) {
      setCameras((cams) => cams.map((c) => (c.id === rtspModal.id ? { ...rtspModal } : c)));
    } else {
      setCameras((cams) => [...cams, { ...rtspModal, id: cameraIdRef.current++ }]);
    }
    setRtspModal(null);
  }

  function deleteCamera(id) {
    setCameras((cams) => cams.filter((c) => c.id !== id));
    setRtspModal(null);
  }

  function testConnection() {
    setTestStatus('testing');
    setTimeout(() => setTestStatus('success'), 1000);
  }

  function sendMessage() {
    const text = messageInput.trim();
    if (!text) return;
    setMessages((msgs) => [...msgs, { id: messageIdRef.current++, name: 'Lockard', role: 'Owner', time: 'Now', text, likes: 0 }]);
    setMessageInput('');
  }

  function saveGoal() {
    const val = parseFloat(goalInput);
    if (val > 0) setTipGoal(val);
  }

  return (
    <div className="h-screen w-full bg-slate-950 text-slate-100 flex flex-col font-sans overflow-hidden">
      {/* Top Navbar */}
      <header className="h-16 shrink-0 border-b border-slate-800 bg-slate-950 flex items-center justify-between px-6">
        <div className="flex items-center gap-8 h-full">
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-violet-500 to-purple-700 flex items-center justify-center">
              <Camera size={18} className="text-white" />
            </div>
            <div className="leading-none">
              <div className="font-bold text-slate-50 tracking-wide text-sm">LOCKARD</div>
              <div className="text-violet-400 text-xs font-semibold tracking-widest">LIVE</div>
            </div>
          </div>
          <nav className="hidden md:flex items-center gap-6 text-sm h-full">
            {['Dashboard', 'Cameras', 'Chat', 'Voice Chat', 'Membership', 'Settings'].map((label) => (
              <button
                key={label}
                className={`h-full flex items-center border-b-2 transition-colors ${
                  label === 'Cameras' ? 'border-violet-500 text-slate-100 font-medium' : 'border-transparent text-slate-400 hover:text-slate-200'
                }`}
              >
                {label}
              </button>
            ))}
          </nav>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1.5 bg-red-500/15 border border-red-500/30 text-red-400 px-3 py-1.5 rounded-lg text-xs font-semibold">
            <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
            LIVE NOW
          </div>
          <button className="relative text-slate-400 hover:text-slate-100 p-2 rounded-lg hover:bg-slate-800 transition-colors">
            <Bell size={18} />
            <span className="absolute -top-0.5 -right-0.5 w-5 h-5 rounded-full bg-violet-500 text-xs font-bold flex items-center justify-center text-white">3</span>
          </button>
          <div className="flex items-center gap-2 pl-3 border-l border-slate-800">
            <Avatar name="Lockard" size="sm" />
            <div className="leading-tight hidden sm:block">
              <div className="text-sm font-medium text-slate-100">Lockard</div>
              <div className="text-xs text-violet-400 font-semibold">Owner</div>
            </div>
            <ChevronDown size={14} className="text-slate-500" />
          </div>
        </div>
      </header>

      <div className="flex-1 flex overflow-hidden">
        {/* Left Sidebar */}
        {!theaterMode && (
          <aside className="w-64 shrink-0 border-r border-slate-800 bg-slate-900/40 flex flex-col overflow-y-auto">
            <div className="p-4">
              <div className="text-xs font-semibold text-slate-500 tracking-wider px-2 mb-2">NAVIGATION</div>
              <nav className="space-y-1">
                {SIDEBAR_NAV.map((item) => (
                  <button
                    key={item.label}
                    className={`w-full flex items-center justify-between gap-3 px-3 py-2 rounded-lg text-sm transition-colors ${
                      item.active ? 'bg-violet-500/15 text-violet-300' : 'text-slate-400 hover:bg-slate-800/60 hover:text-slate-200'
                    }`}
                  >
                    <span className="flex items-center gap-3">
                      <item.icon size={16} />
                      {item.label}
                    </span>
                    {item.badge && <span className="bg-violet-500 text-white text-xs font-semibold rounded-full px-1.5 py-0.5 min-w-5 text-center">{item.badge}</span>}
                  </button>
                ))}
              </nav>
            </div>

            <div className="px-4 pb-4">
              <div className="flex items-center justify-between px-2 mb-2">
                <span className="text-xs font-semibold text-slate-500 tracking-wider">CAMERAS</span>
                <button onClick={openNewCameraModal} className="text-slate-400 hover:text-violet-400 hover:bg-slate-800 p-1 rounded transition-colors">
                  <Plus size={15} />
                </button>
              </div>
              <div className="space-y-1">
                {cameras.map((cam) => {
                  const RoomIcon = ROOM_ICON[cam.room] || Camera;
                  return (
                    <div key={cam.id} className="group flex items-center gap-2.5 px-2 py-2 rounded-lg hover:bg-slate-800/60 transition-colors">
                      <div className={`w-9 h-9 rounded-lg bg-gradient-to-br ${ROOM_GRADIENT[cam.room] || 'from-slate-800 to-slate-900'} flex items-center justify-center shrink-0`}>
                        <RoomIcon size={15} className="text-slate-300" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="text-sm text-slate-200 truncate">{cam.name}</div>
                        <div className="text-xs text-slate-500 truncate">{cam.room}</div>
                      </div>
                      <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${cam.live ? 'bg-emerald-500' : 'bg-slate-600'}`} />
                      <button onClick={() => openEditCameraModal(cam)} className="opacity-0 group-hover:opacity-100 text-slate-500 hover:text-violet-400 transition-opacity shrink-0">
                        <Settings size={13} />
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="px-4 pb-4 border-t border-slate-800 pt-4">
              <div className="flex items-center justify-between px-2 mb-3">
                <span className="text-xs font-semibold text-slate-500 tracking-wider">VOICE CHAT</span>
                <span className="flex items-center gap-1 text-xs text-emerald-400">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                  12 listening
                </span>
              </div>
              <div className="flex items-center px-2 mb-3">
                {['M', 'D', 'T', 'C'].map((n, i) => (
                  <div key={i} className={`w-8 h-8 rounded-full ${AVATAR_COLORS[i % AVATAR_COLORS.length]} border-2 border-slate-950 flex items-center justify-center text-xs font-semibold text-white ${i > 0 ? '-ml-2' : ''}`}>
                    {n}
                  </div>
                ))}
                <div className="w-8 h-8 rounded-full bg-slate-700 border-2 border-slate-950 -ml-2 flex items-center justify-center text-xs font-semibold text-slate-300">+8</div>
              </div>
              <button
                onClick={() => setInVoice((v) => !v)}
                className={`w-full py-2 rounded-lg text-sm font-medium transition-colors ${
                  inVoice ? 'bg-slate-800 text-slate-300 hover:bg-slate-700' : 'bg-gradient-to-r from-violet-600 to-purple-600 text-white hover:from-violet-500 hover:to-purple-500'
                }`}
              >
                {inVoice ? 'Leave Voice Chat' : 'Join Voice Chat'}
              </button>
            </div>

            {inVoice && (
              <div className="px-4 pb-4 grid grid-cols-3 gap-2">
                <button
                  onClick={() => setMicMuted((m) => !m)}
                  className={`flex flex-col items-center gap-1 py-2.5 rounded-lg border transition-colors ${
                    micMuted ? 'bg-red-500/15 border-red-500/30 text-red-400' : 'bg-slate-800/60 border-slate-700 text-slate-300 hover:bg-slate-800'
                  }`}
                >
                  {micMuted ? <MicOff size={16} /> : <Mic size={16} />}
                  <span className="text-xs">{micMuted ? 'Muted' : 'Mute'}</span>
                </button>
                <button
                  onClick={() => setDeafened((d) => !d)}
                  className={`flex flex-col items-center gap-1 py-2.5 rounded-lg border transition-colors ${
                    deafened ? 'bg-red-500/15 border-red-500/30 text-red-400' : 'bg-slate-800/60 border-slate-700 text-slate-300 hover:bg-slate-800'
                  }`}
                >
                  <Headphones size={16} />
                  <span className="text-xs">Deafen</span>
                </button>
                <button
                  onMouseDown={() => setPushToTalking(true)}
                  onMouseUp={() => setPushToTalking(false)}
                  onMouseLeave={() => setPushToTalking(false)}
                  onTouchStart={() => setPushToTalking(true)}
                  onTouchEnd={() => setPushToTalking(false)}
                  className={`flex flex-col items-center gap-1 py-2.5 rounded-lg border transition-colors ${
                    pushToTalking ? 'bg-violet-500 border-violet-400 text-white' : 'bg-slate-800/60 border-slate-700 text-slate-300 hover:bg-slate-800'
                  }`}
                >
                  <Radio size={16} />
                  <span className="text-xs">Push</span>
                </button>
              </div>
            )}

            <div className="mt-auto p-4 border-t border-slate-800 flex items-center gap-2.5">
              <Avatar name="Lockard" size="sm" />
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-1.5">
                  <span className="text-sm text-slate-100 font-medium">Lockard</span>
                  <span className="text-xs bg-violet-500/15 text-violet-300 border border-violet-500/30 px-1.5 rounded">OWNER</span>
                </div>
                <div className="flex items-center gap-1 text-xs text-emerald-400">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                  Online
                </div>
              </div>
              <button className="text-slate-500 hover:text-slate-300 p-1.5 rounded-lg hover:bg-slate-800 transition-colors">
                <Settings size={15} />
              </button>
            </div>
          </aside>
        )}

        {/* Main content */}
        <main className="flex-1 flex flex-col overflow-hidden min-w-0">
          <div className="flex-1 overflow-y-auto p-6">
            <div className="flex items-center justify-between mb-5 flex-wrap gap-3">
              <div className="flex items-center gap-3 flex-wrap">
                <h1 className="text-xl font-semibold text-slate-50">All Cameras</h1>
                <span className="bg-violet-600 text-white text-xs font-bold px-2 py-1 rounded">LIVE</span>
                <span className="text-slate-500 text-sm">
                  {cameras.length} active camera{cameras.length !== 1 ? 's' : ''}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <div className="flex bg-slate-900 border border-slate-800 rounded-lg p-1">
                  <button
                    onClick={() => setViewMode('grid')}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-sm transition-colors ${viewMode === 'grid' ? 'bg-violet-600 text-white' : 'text-slate-400 hover:text-slate-200'}`}
                  >
                    <LayoutGrid size={14} /> Grid View
                  </button>
                  <button
                    onClick={() => setViewMode('list')}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-sm transition-colors ${viewMode === 'list' ? 'bg-violet-600 text-white' : 'text-slate-400 hover:text-slate-200'}`}
                  >
                    <List size={14} /> List View
                  </button>
                </div>
                <button
                  onClick={() => setTheaterMode((t) => !t)}
                  className={`p-2 rounded-lg border transition-colors ${theaterMode ? 'border-violet-500 bg-violet-500/15 text-violet-300' : 'border-slate-800 bg-slate-900 text-slate-400 hover:text-slate-200'}`}
                  title={theaterMode ? 'Exit fullscreen' : 'Fullscreen'}
                >
                  <Maximize2 size={16} />
                </button>
              </div>
            </div>

            {viewMode === 'grid' ? (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                {cameras.map((cam) => (
                  <CameraTile key={cam.id} cam={cam} onFav={toggleFavorite} onMute={toggleMute} onExpand={setExpandCamera} onEdit={openEditCameraModal} />
                ))}
              </div>
            ) : (
              <div className="space-y-2">
                {cameras.map((cam) => (
                  <CameraRow key={cam.id} cam={cam} onFav={toggleFavorite} onMute={toggleMute} onExpand={setExpandCamera} onEdit={openEditCameraModal} />
                ))}
              </div>
            )}

            {cameras.length === 0 && (
              <div className="text-center py-20 text-slate-500">
                <Camera size={32} className="mx-auto mb-3 opacity-40" />
                <p>No cameras yet. Add one to start streaming.</p>
              </div>
            )}
          </div>

          <div className="shrink-0 border-t border-slate-800 bg-slate-900/60 px-6 py-3 flex items-center justify-between flex-wrap gap-3">
            <div className="flex items-center gap-3">
              <div className={`p-2 rounded-lg ${onlineCameras === cameras.length && cameras.length > 0 ? 'bg-emerald-500/15 text-emerald-400' : onlineCameras === 0 ? 'bg-red-500/15 text-red-400' : 'bg-amber-500/15 text-amber-400'}`}>
                <Wifi size={16} />
              </div>
              <div>
                <div className="text-xs text-slate-500 tracking-wide">STREAM STATUS</div>
                <div className="text-sm font-medium text-slate-100">
                  {cameras.length === 0 ? 'No cameras configured' : onlineCameras === cameras.length ? 'All cameras online' : `${onlineCameras} of ${cameras.length} cameras online`}
                </div>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={() => setMicMuted((m) => !m)}
                className={`p-3 rounded-full border transition-colors ${micMuted ? 'bg-red-500/15 border-red-500/30 text-red-400' : 'bg-slate-800 border-slate-700 text-slate-300 hover:bg-slate-700'}`}
              >
                {micMuted ? <MicOff size={17} /> : <Mic size={17} />}
              </button>
              <button
                onClick={() => setDeafened((d) => !d)}
                className={`p-3 rounded-full border transition-colors ${deafened ? 'bg-red-500/15 border-red-500/30 text-red-400' : 'bg-slate-800 border-slate-700 text-slate-300 hover:bg-slate-700'}`}
              >
                <Headphones size={17} />
              </button>
              <button
                onMouseDown={() => setPushToTalking(true)}
                onMouseUp={() => setPushToTalking(false)}
                onMouseLeave={() => setPushToTalking(false)}
                onTouchStart={() => setPushToTalking(true)}
                onTouchEnd={() => setPushToTalking(false)}
                className={`p-4 rounded-full border-2 transition-colors ${pushToTalking ? 'bg-violet-600 border-violet-400 text-white' : 'bg-violet-500/15 border-violet-500/40 text-violet-300 hover:bg-violet-500/25'}`}
              >
                <Radio size={19} />
              </button>
              <button onClick={() => setInVoice(false)} className="p-3 rounded-full border border-red-500/30 bg-red-500/10 text-red-400 hover:bg-red-500/20 transition-colors">
                <LogOut size={17} />
              </button>
            </div>

            <div className="relative">
              <button onClick={() => setViewerListOpen((v) => !v)} className="flex items-center gap-2 text-sm text-slate-200 hover:text-white transition-colors">
                <Users size={16} className="text-slate-500" />
                <div className="text-left">
                  <div className="text-xs text-slate-500">VIEWERS</div>
                  <div className="font-semibold">128</div>
                </div>
                <ChevronDown size={14} className={`text-slate-500 transition-transform ${viewerListOpen ? 'rotate-180' : ''}`} />
              </button>
              {viewerListOpen && (
                <div className="absolute bottom-full right-0 mb-2 w-48 bg-slate-800 border border-slate-700 rounded-xl shadow-xl p-2 z-10">
                  <div className="text-xs text-slate-500 px-2 py-1">Most active now</div>
                  {['Maximus', 'Daniel', 'Tyler', 'Chris'].map((n) => (
                    <div key={n} className="flex items-center gap-2 px-2 py-1.5 rounded-lg hover:bg-slate-700/60">
                      <Avatar name={n} size="sm" />
                      <span className="text-sm text-slate-200">{n}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </main>

        {/* Right Chat Sidebar */}
        {!theaterMode && (
          <aside className="w-96 shrink-0 border-l border-slate-800 bg-slate-900/40 flex flex-col overflow-hidden">
            <div className="shrink-0 flex items-center justify-between px-4 py-4 border-b border-slate-800">
              <div className="flex items-center gap-2">
                <h2 className="font-semibold text-slate-100">LIVE CHAT</h2>
                <span className="flex items-center gap-1 text-xs text-slate-500">
                  <Users size={13} />
                  128
                </span>
              </div>
              <div className="relative">
                <button onClick={() => setChatMenuOpen((v) => !v)} className="text-slate-500 hover:text-slate-300 p-1.5 rounded-lg hover:bg-slate-800 transition-colors">
                  <MoreHorizontal size={17} />
                </button>
                {chatMenuOpen && (
                  <div className="absolute right-0 top-full mt-1 w-44 bg-slate-800 border border-slate-700 rounded-xl shadow-xl p-1.5 z-10">
                    <button onClick={() => setSlowMode((s) => !s)} className="w-full flex items-center justify-between px-2.5 py-2 rounded-lg text-sm text-slate-200 hover:bg-slate-700/60 transition-colors">
                      Slow Mode
                      <span className={`w-10 h-5 rounded-full relative transition-colors ${slowMode ? 'bg-violet-600' : 'bg-slate-600'}`}>
                        <span className={`absolute top-0.5 left-0.5 w-4 h-4 rounded-full bg-white transition-transform ${slowMode ? 'translate-x-5' : 'translate-x-0'}`} />
                      </span>
                    </button>
                  </div>
                )}
              </div>
            </div>

            {pinnedMsg && pinnedVisible && (
              <div className="shrink-0 mx-4 mt-3 p-3 rounded-xl bg-violet-500/10 border border-violet-500/25">
                <div className="flex items-center justify-between mb-1">
                  <span className="flex items-center gap-1.5 text-xs text-violet-300 font-medium">
                    <Pin size={12} /> Pinned by Lockard
                  </span>
                  <button onClick={() => setPinnedVisible(false)} className="text-slate-500 hover:text-slate-300">
                    <ChevronDown size={14} />
                  </button>
                </div>
                <p className="text-sm text-slate-200">{pinnedMsg.text}</p>
              </div>
            )}

            <div className="flex-1 overflow-y-auto px-4 py-3 space-y-4">
              {messages.map((m) => (
                <ChatMessage key={m.id} m={m} />
              ))}
              <div className="flex items-center gap-1.5 text-xs text-slate-500 italic">
                <span className="flex gap-0.5">
                  <span className="w-1 h-1 bg-slate-500 rounded-full animate-bounce" />
                  <span className="w-1 h-1 bg-slate-500 rounded-full animate-bounce" />
                  <span className="w-1 h-1 bg-slate-500 rounded-full animate-bounce" />
                </span>
                Maximus is typing...
              </div>
            </div>

            <div className="shrink-0 border-t border-slate-800 p-3">
              {tipPanelOpen && (
                <div className="mb-3 p-3 rounded-xl bg-slate-800/60 border border-slate-700">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-slate-200">Tip goal</span>
                    <span className="text-sm text-violet-300 font-semibold">
                      ${tipTotal} / ${tipGoal}
                    </span>
                  </div>
                  <div className="h-2 bg-slate-700 rounded-full overflow-hidden mb-3">
                    <div className="h-full bg-gradient-to-r from-violet-500 to-purple-500 rounded-full transition-all" style={{ width: `${tipPct}%` }} />
                  </div>
                  <div className="flex items-center gap-2">
                    <input
                      value={goalInput}
                      onChange={(e) => setGoalInput(e.target.value)}
                      type="number"
                      className="flex-1 bg-slate-900 border border-slate-700 rounded-lg px-2.5 py-1.5 text-sm text-slate-200 focus:outline-none focus:border-violet-500"
                    />
                    <button onClick={saveGoal} className="bg-violet-600 hover:bg-violet-500 text-white text-sm font-medium px-3 py-1.5 rounded-lg transition-colors">
                      Set Goal
                    </button>
                  </div>
                </div>
              )}

              {emojiOpen && (
                <div className="flex items-center gap-2 mb-2">
                  {['👋', '🔥', '❤️', '😂', '👏', '🎉'].map((e) => (
                    <button key={e} onClick={() => setMessageInput((v) => v + e)} className="text-lg hover:scale-125 transition-transform">
                      {e}
                    </button>
                  ))}
                </div>
              )}

              <div className="flex items-center gap-2 bg-slate-800/60 border border-slate-700 rounded-xl px-3 py-2">
                <input
                  value={messageInput}
                  onChange={(e) => setMessageInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
                  placeholder="Type a message..."
                  className="flex-1 min-w-0 bg-transparent text-sm text-slate-200 placeholder-slate-500 focus:outline-none"
                />
                <button onClick={() => setEmojiOpen((v) => !v)} className="text-slate-500 hover:text-slate-300 transition-colors shrink-0">
                  <Smile size={18} />
                </button>
                <button onClick={() => setTipPanelOpen((v) => !v)} className="text-slate-500 hover:text-violet-400 transition-colors shrink-0">
                  <Gift size={18} />
                </button>
                <button
                  onClick={sendMessage}
                  disabled={!messageInput.trim()}
                  className="bg-violet-600 hover:bg-violet-500 disabled:opacity-40 text-white p-2 rounded-lg transition-colors shrink-0"
                >
                  <Send size={15} />
                </button>
              </div>
              <div className="flex items-center justify-between mt-2 px-1">
                <span className={`text-xs ${slowMode ? 'text-amber-400' : 'text-slate-600'}`}>Slow Mode is {slowMode ? 'On' : 'Off'}</span>
                <Settings size={13} className="text-slate-600" />
              </div>
            </div>
          </aside>
        )}
      </div>

      {/* RTSP Config Modal */}
      {rtspModal && (
        <ModalShell title={rtspModal.id ? 'Edit Camera' : 'Add Camera'} onClose={() => setRtspModal(null)} widthClass="max-w-lg">
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-xs text-slate-400 mb-1 block">Camera Name</label>
                <input
                  value={rtspModal.name}
                  onChange={(e) => setRtspModal((r) => ({ ...r, name: e.target.value }))}
                  className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-sm text-slate-100 focus:outline-none focus:border-violet-500"
                  placeholder="Camera 5"
                />
              </div>
              <div>
                <label className="text-xs text-slate-400 mb-1 block">Room / Location</label>
                <input
                  value={rtspModal.room}
                  onChange={(e) => setRtspModal((r) => ({ ...r, room: e.target.value }))}
                  className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-sm text-slate-100 focus:outline-none focus:border-violet-500"
                  placeholder="Office"
                />
              </div>
            </div>

            <div>
              <label className="text-xs text-slate-400 mb-1 block">RTSP Stream URL</label>
              <input
                value={rtspModal.url}
                onChange={(e) => setRtspModal((r) => ({ ...r, url: e.target.value }))}
                className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-sm text-slate-100 font-mono focus:outline-none focus:border-violet-500"
                placeholder="rtsp://192.168.1.100:554/stream1"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-xs text-slate-400 mb-1 block">Username</label>
                <input
                  value={rtspModal.username}
                  onChange={(e) => setRtspModal((r) => ({ ...r, username: e.target.value }))}
                  className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-sm text-slate-100 focus:outline-none focus:border-violet-500"
                  placeholder="admin"
                />
              </div>
              <div>
                <label className="text-xs text-slate-400 mb-1 block">Password</label>
                <input
                  type="password"
                  value={rtspModal.password}
                  onChange={(e) => setRtspModal((r) => ({ ...r, password: e.target.value }))}
                  className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-sm text-slate-100 focus:outline-none focus:border-violet-500"
                  placeholder="••••••••"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-xs text-slate-400 mb-1 block">Resolution</label>
                <select
                  value={rtspModal.resolution}
                  onChange={(e) => setRtspModal((r) => ({ ...r, resolution: e.target.value }))}
                  className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-sm text-slate-100 focus:outline-none focus:border-violet-500"
                >
                  <option>4K</option>
                  <option>1080p</option>
                  <option>720p</option>
                  <option>480p</option>
                </select>
              </div>
              <div className="flex items-end">
                <button
                  onClick={() => setRtspModal((r) => ({ ...r, live: !r.live }))}
                  className={`w-full flex items-center justify-center gap-2 py-2 rounded-lg text-sm font-medium border transition-colors ${
                    rtspModal.live ? 'bg-emerald-500/15 border-emerald-500/30 text-emerald-400' : 'bg-slate-800 border-slate-700 text-slate-400'
                  }`}
                >
                  <span className={`w-2 h-2 rounded-full ${rtspModal.live ? 'bg-emerald-500' : 'bg-slate-500'}`} />
                  {rtspModal.live ? 'Camera Online' : 'Camera Offline'}
                </button>
              </div>
            </div>

            <button
              onClick={testConnection}
              className="w-full flex items-center justify-center gap-2 py-2.5 rounded-lg bg-slate-800 border border-slate-700 text-slate-200 hover:bg-slate-700 transition-colors text-sm font-medium"
            >
              {testStatus === 'testing' ? <Loader2 size={15} className="animate-spin" /> : testStatus === 'success' ? <Check size={15} className="text-emerald-400" /> : <Wifi size={15} />}
              {testStatus === 'testing' ? 'Testing connection...' : testStatus === 'success' ? 'Connection successful' : 'Test Connection'}
            </button>

            <div className="flex items-center gap-2 pt-2">
              {rtspModal.id && (
                <button onClick={() => deleteCamera(rtspModal.id)} className="flex items-center gap-1.5 text-red-400 hover:text-red-300 text-sm font-medium px-3 py-2 rounded-lg hover:bg-red-500/10 transition-colors mr-auto">
                  <Trash2 size={14} /> Delete
                </button>
              )}
              <button onClick={() => setRtspModal(null)} className="text-slate-400 hover:text-slate-200 text-sm font-medium px-4 py-2 rounded-lg hover:bg-slate-800 transition-colors">
                Cancel
              </button>
              <button onClick={saveCameraModal} className="bg-violet-600 hover:bg-violet-500 text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors">
                Save Camera
              </button>
            </div>
          </div>
        </ModalShell>
      )}

      {/* Expand Camera Modal */}
      {expandCamera && (
        <ModalShell title={`${expandCamera.name} — ${expandCamera.room}`} onClose={() => setExpandCamera(null)} widthClass="max-w-3xl">
          <div className={`relative aspect-video rounded-xl bg-gradient-to-br ${ROOM_GRADIENT[expandCamera.room] || 'from-slate-800 to-slate-900'} flex items-center justify-center overflow-hidden`}>
            <ExpandRoomIcon size={80} className="text-white opacity-10" />
            <span className="absolute top-4 left-4 flex items-center gap-1 bg-red-600 text-white text-xs font-bold px-2 py-0.5 rounded">
              <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" /> LIVE
            </span>
          </div>
          <div className="flex items-center justify-between mt-4 text-sm">
            <span className="text-slate-400 font-mono">
              {expandCamera.resolution} · {expandCamera.url}
            </span>
            <span className="flex items-center gap-1 text-slate-400">
              <Users size={14} />
              128 watching
            </span>
          </div>
        </ModalShell>
      )}
    </div>
  );
}
