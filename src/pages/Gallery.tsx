import { useState, useRef, useCallback, useEffect } from "react";
import {
  Heart, Share2, MessageCircle, Upload, X, Tag, Send,
  ChevronDown, ChevronUp, Lock, Eye, EyeOff, Trash2, ShieldCheck, Search
} from "lucide-react";

const ADMIN_PASSWORD = "Nidhi@2024";
const STORAGE_KEY = "snsc_gallery_photos";
const ADMIN_SESSION_KEY = "snsc_admin_session";

interface Comment {
  id: number;
  author: string;
  text: string;
  time: string;
}

interface Photo {
  id: number;
  src: string;
  caption: string;
  price: string;
  category: "saree" | "lehenga" | "other";
  likes: number;
  liked: boolean;
  comments: Comment[];
}

function loadPhotos(): Photo[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch { return []; }
}

function savePhotos(photos: Photo[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(photos));
}

export default function Gallery() {
  const [photos, setPhotos] = useState<Photo[]>(loadPhotos);
  const [filter, setFilter] = useState<"all" | "saree" | "lehenga">("all");
  const [searchTerm, setSearchTerm] = useState(() => {
    const params = new URLSearchParams(window.location.search);
    return params.get("search") || "";
  });
  const [isAdmin, setIsAdmin] = useState(() => sessionStorage.getItem(ADMIN_SESSION_KEY) === "true");
  const [showLogin, setShowLogin] = useState(false);
  const [passwordInput, setPasswordInput] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loginError, setLoginError] = useState("");
  const [uploading, setUploading] = useState(false);
  const [newPhoto, setNewPhoto] = useState<{ src: string; caption: string; price: string; category: "saree" | "lehenga" | "other" } | null>(null);
  const [expandedComments, setExpandedComments] = useState<Set<number>>(new Set());
  const [commentInputs, setCommentInputs] = useState<Record<number, string>>({});
  const [authorInput, setAuthorInput] = useState("");
  const fileRef = useRef<HTMLInputElement>(null);

  useEffect(() => { savePhotos(photos); }, [photos]);

  const filtered = photos.filter((p) => {
    const matchCat = filter === "all" || p.category === filter;
    const matchSearch = !searchTerm.trim() ||
      p.caption.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.price.toLowerCase().includes(searchTerm.toLowerCase());
    return matchCat && matchSearch;
  });

  const handleAdminLogin = () => {
    if (passwordInput === ADMIN_PASSWORD) {
      setIsAdmin(true);
      sessionStorage.setItem(ADMIN_SESSION_KEY, "true");
      setShowLogin(false); setPasswordInput(""); setLoginError("");
    } else {
      setLoginError("Incorrect password. Please try again.");
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      setNewPhoto({ src: ev.target?.result as string, caption: "", price: "", category: "saree" });
      setUploading(true);
    };
    reader.readAsDataURL(file);
  };

  const handleAddPhoto = () => {
    if (!newPhoto || !newPhoto.caption || !newPhoto.price) return;
    setPhotos((prev) => [{ id: Date.now(), ...newPhoto, likes: 0, liked: false, comments: [] }, ...prev]);
    setUploading(false); setNewPhoto(null);
    if (fileRef.current) fileRef.current.value = "";
  };

  const toggleLike = (id: number) => {
    setPhotos((prev) => prev.map((p) =>
      p.id === id ? { ...p, liked: !p.liked, likes: p.liked ? p.likes - 1 : p.likes + 1 } : p
    ));
  };

  const handleShare = useCallback((photo: Photo) => {
    const text = `${photo.caption} — ${photo.price} | Shree Nidhi Sarees, Siddhivinayak Complex, Haldion Ka Rasta, Johri Bazar, Jaipur 302003 | Call: +91 88907 49227`;
    if (navigator.share) navigator.share({ title: "Shree Nidhi Sarees N Creations", text }).catch(() => {});
    else navigator.clipboard.writeText(text).then(() => alert("Copied to clipboard!")).catch(() => {});
  }, []);

  const toggleComments = (id: number) => {
    setExpandedComments((prev) => { const n = new Set(prev); n.has(id) ? n.delete(id) : n.add(id); return n; });
  };

  const addComment = (photoId: number) => {
    const text = commentInputs[photoId]?.trim();
    if (!text) return;
    const author = authorInput.trim() || "Guest";
    setPhotos((prev) => prev.map((p) =>
      p.id === photoId ? { ...p, comments: [...p.comments, { id: Date.now(), author, text, time: "just now" }] } : p
    ));
    setCommentInputs((prev) => ({ ...prev, [photoId]: "" }));
  };

  const inputCls = "w-full text-stone-700 text-sm px-3 py-2 focus:outline-none border border-amber-100 focus:border-amber-400 rounded-sm placeholder:text-stone-300 bg-white";

  return (
    <div className="min-h-screen px-4 py-12 bg-white">
      <div className="max-w-6xl mx-auto">

        {/* Header */}
        <div className="text-center mb-10">
          <p className="text-amber-500/70 text-xs tracking-[0.4em] uppercase mb-2">Our Collection</p>
          <h2 className="golden-title text-3xl md:text-4xl font-bold tracking-wider">Photo Gallery</h2>
          <div className="divider-gold w-32 mx-auto mt-4 mb-6" />
          <p className="text-stone-400 text-sm">Sarees, Lehengas &amp; more — curated with love from Jaipur</p>
        </div>

        {/* Search bar */}
        <div className="max-w-lg mx-auto mb-8">
          <div className="flex gap-2 border border-amber-200 rounded-sm overflow-hidden shadow-sm bg-white">
            <Search className="w-4 h-4 text-amber-400 ml-3 self-center flex-shrink-0" />
            <input
              type="text"
              placeholder="Search by name, category or price…"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="flex-1 text-sm py-2.5 px-2 focus:outline-none text-stone-600 placeholder:text-stone-300 bg-white"
            />
            {searchTerm && (
              <button onClick={() => setSearchTerm("")}
                className="px-3 text-stone-300 hover:text-stone-500 cursor-pointer">
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
          {searchTerm && (
            <p className="text-xs text-stone-400 mt-1.5 text-center">
              {filtered.length} result{filtered.length !== 1 ? "s" : ""} for "<span className="text-amber-600">{searchTerm}</span>"
            </p>
          )}
        </div>

        {/* Controls */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-8">
          <div className="flex gap-2">
            {(["all", "saree", "lehenga"] as const).map((cat) => (
              <button key={cat} onClick={() => setFilter(cat)}
                className={`px-4 py-2 text-xs tracking-widest uppercase font-medium transition-all duration-300 border rounded-sm cursor-pointer ${
                  filter === cat
                    ? "btn-golden text-white border-amber-400"
                    : "border-amber-100 text-stone-400 hover:border-amber-300 hover:text-amber-700 bg-white"
                }`}>
                {cat === "all" ? "All" : cat === "saree" ? "Sarees" : "Lehengas"}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-3">
            {isAdmin && (
              <div className="flex items-center gap-1.5 text-xs border border-amber-200 px-3 py-1.5 bg-amber-50 text-amber-700 rounded-sm">
                <ShieldCheck className="w-3.5 h-3.5" />
                Owner Mode
              </div>
            )}
            <button onClick={() => isAdmin ? fileRef.current?.click() : setShowLogin(true)}
              className="btn-golden flex items-center gap-2 px-5 py-2 text-white text-sm font-bold tracking-wider uppercase rounded-sm glow-card cursor-pointer">
              {isAdmin ? <Upload className="w-4 h-4" /> : <Lock className="w-4 h-4" />}
              {isAdmin ? "Upload Photo" : "Owner Login"}
            </button>
            {isAdmin && (
              <button onClick={() => { setIsAdmin(false); sessionStorage.removeItem(ADMIN_SESSION_KEY); }}
                className="border border-amber-200 text-stone-400 px-3 py-2 text-xs tracking-wider hover:border-amber-400 hover:text-amber-600 transition-colors cursor-pointer rounded-sm bg-white">
                Logout
              </button>
            )}
          </div>
        </div>

        <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={handleFileChange} />

        {/* Login Modal */}
        {showLogin && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 px-4">
            <div className="bg-white p-6 w-full max-w-sm relative border border-amber-200 shadow-xl rounded-sm">
              <button className="absolute top-4 right-4 text-stone-300 hover:text-stone-500 cursor-pointer"
                      onClick={() => { setShowLogin(false); setPasswordInput(""); setLoginError(""); }}>
                <X className="w-5 h-5" />
              </button>
              <div className="flex items-center gap-3 mb-4">
                <Lock className="w-5 h-5 text-amber-500" />
                <h3 className="golden-title text-lg font-bold tracking-wider">Owner Login</h3>
              </div>
              <p className="text-stone-400 text-xs mb-4">Only the owner can upload or delete photos.</p>
              <div className="relative mb-3">
                <input type={showPassword ? "text" : "password"} placeholder="Enter owner password"
                       value={passwordInput}
                       onChange={(e) => { setPasswordInput(e.target.value); setLoginError(""); }}
                       onKeyDown={(e) => e.key === "Enter" && handleAdminLogin()}
                       className={inputCls + " pr-10"} />
                <button type="button" className="absolute right-3 top-2.5 text-stone-300 hover:text-amber-500 cursor-pointer"
                        onClick={() => setShowPassword(!showPassword)}>
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
              {loginError && <p className="text-red-400 text-xs mb-3">{loginError}</p>}
              <div className="flex gap-3">
                <button onClick={() => { setShowLogin(false); setPasswordInput(""); setLoginError(""); }}
                        className="flex-1 border border-stone-200 text-stone-400 py-2 text-sm hover:border-stone-300 transition-colors cursor-pointer rounded-sm">
                  Cancel
                </button>
                <button onClick={handleAdminLogin} disabled={!passwordInput}
                        className="flex-1 btn-golden text-white py-2 text-sm font-bold tracking-wider disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer rounded-sm">
                  Login
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Upload Modal */}
        {uploading && newPhoto && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 px-4">
            <div className="bg-white p-6 w-full max-w-md relative border border-amber-200 shadow-xl rounded-sm">
              <button className="absolute top-4 right-4 text-stone-300 hover:text-stone-500 cursor-pointer"
                      onClick={() => { setUploading(false); setNewPhoto(null); }}>
                <X className="w-5 h-5" />
              </button>
              <h3 className="golden-title text-lg font-bold tracking-wider mb-5">Add Photo Details</h3>
              <img src={newPhoto.src} alt="Preview" className="w-full h-48 object-cover mb-4 border border-amber-100 rounded-sm" />
              <div className="space-y-3">
                <div>
                  <label className="text-amber-600/80 text-xs tracking-widest uppercase block mb-1">Caption *</label>
                  <input type="text" placeholder="e.g. Banarasi Silk Saree — Perfect for weddings"
                         value={newPhoto.caption} onChange={(e) => setNewPhoto({ ...newPhoto, caption: e.target.value })}
                         className={inputCls} />
                </div>
                <div>
                  <label className="text-amber-600/80 text-xs tracking-widest uppercase block mb-1">Price *</label>
                  <input type="text" placeholder="e.g. ₹3,500"
                         value={newPhoto.price} onChange={(e) => setNewPhoto({ ...newPhoto, price: e.target.value })}
                         className={inputCls} />
                </div>
                <div>
                  <label className="text-amber-600/80 text-xs tracking-widest uppercase block mb-1">Category</label>
                  <select value={newPhoto.category}
                          onChange={(e) => setNewPhoto({ ...newPhoto, category: e.target.value as "saree" | "lehenga" | "other" })}
                          className={inputCls}>
                    <option value="saree">Saree</option>
                    <option value="lehenga">Lehenga</option>
                    <option value="other">Other</option>
                  </select>
                </div>
              </div>
              <div className="flex gap-3 mt-5">
                <button onClick={() => { setUploading(false); setNewPhoto(null); }}
                        className="flex-1 border border-stone-200 text-stone-400 py-2 text-sm hover:border-stone-300 transition-colors cursor-pointer rounded-sm">
                  Cancel
                </button>
                <button onClick={handleAddPhoto} disabled={!newPhoto.caption || !newPhoto.price}
                        className="flex-1 btn-golden text-white py-2 text-sm font-bold tracking-wider disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer rounded-sm">
                  Add to Gallery
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Grid */}
        {filtered.length === 0 ? (
          <div className="text-center py-20 border border-amber-100 bg-amber-50/40 rounded-sm">
            <Upload className="w-10 h-10 text-amber-200 mx-auto mb-4" />
            <p className="text-stone-400 text-sm mb-1">No photos yet.</p>
            <p className="text-stone-300 text-xs">
              {isAdmin ? "Click \"Upload Photo\" to add your first saree or lehenga." : "The owner hasn't uploaded any photos yet. Check back soon!"}
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((photo) => (
              <PhotoCard key={photo.id} photo={photo} isAdmin={isAdmin}
                expanded={expandedComments.has(photo.id)}
                commentInput={commentInputs[photo.id] || ""}
                authorInput={authorInput}
                onToggleLike={() => toggleLike(photo.id)}
                onShare={() => handleShare(photo)}
                onToggleComments={() => toggleComments(photo.id)}
                onCommentChange={(t) => setCommentInputs((prev) => ({ ...prev, [photo.id]: t }))}
                onAuthorChange={setAuthorInput}
                onAddComment={() => addComment(photo.id)}
                onDelete={() => { if (confirm("Remove this photo?")) setPhotos((prev) => prev.filter((p) => p.id !== photo.id)); }}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

interface PhotoCardProps {
  photo: Photo; isAdmin: boolean; expanded: boolean;
  commentInput: string; authorInput: string;
  onToggleLike: () => void; onShare: () => void; onToggleComments: () => void;
  onCommentChange: (t: string) => void; onAuthorChange: (t: string) => void;
  onAddComment: () => void; onDelete: () => void;
}

function PhotoCard({ photo, isAdmin, expanded, commentInput, authorInput,
  onToggleLike, onShare, onToggleComments, onCommentChange, onAuthorChange, onAddComment, onDelete }: PhotoCardProps) {

  const catLabel = photo.category === "lehenga" ? "Lehenga" : photo.category === "saree" ? "Saree" : "Other";

  return (
    <div className="border border-amber-100 bg-white overflow-hidden group hover:border-amber-300 hover:shadow-md transition-all duration-400 rounded-sm shadow-sm">
      <div className="relative overflow-hidden">
        <img src={photo.src} alt={photo.caption}
             className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-700" />

        <div className="absolute top-3 right-3 btn-golden text-white px-3 py-1 text-xs font-bold tracking-wider flex items-center gap-1 shadow-md rounded-sm">
          <Tag className="w-3 h-3" />{photo.price}
        </div>

        <div className="absolute top-3 left-3 bg-white/90 border border-amber-200 text-amber-700 px-2 py-1 text-xs tracking-widest uppercase rounded-sm">
          {catLabel}
        </div>

        {isAdmin && (
          <button onClick={onDelete} title="Delete photo"
            className="absolute bottom-3 right-3 bg-white/90 border border-red-200 text-red-400 p-1.5 hover:bg-red-50 hover:border-red-400 transition-colors cursor-pointer rounded-sm shadow">
            <Trash2 className="w-3.5 h-3.5" />
          </button>
        )}
      </div>

      <div className="p-4 border-b border-amber-50">
        <p className="text-stone-600 text-sm leading-relaxed">{photo.caption}</p>
      </div>

      <div className="flex items-center justify-between px-4 py-3 bg-white">
        <div className="flex items-center gap-4">
          <button onClick={onToggleLike}
            className={`flex items-center gap-1.5 text-sm transition-all duration-300 cursor-pointer group/like ${photo.liked ? "text-red-400" : "text-stone-300 hover:text-red-400"}`}>
            <Heart className={`w-4 h-4 transition-transform duration-200 group-hover/like:scale-125 ${photo.liked ? "fill-red-400" : ""}`} />
            <span className="text-xs text-stone-400">{photo.likes}</span>
          </button>

          <button onClick={onToggleComments}
            className="flex items-center gap-1.5 text-stone-300 hover:text-amber-600 text-sm transition-colors cursor-pointer">
            <MessageCircle className="w-4 h-4" />
            <span className="text-xs text-stone-400">{photo.comments.length}</span>
            {expanded ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
          </button>

          <button onClick={onShare}
            className="flex items-center gap-1.5 text-stone-300 hover:text-amber-600 text-sm transition-colors cursor-pointer">
            <Share2 className="w-4 h-4" />
            <span className="text-xs">Share</span>
          </button>
        </div>

        <a href="tel:+918890749227"
           className="text-xs tracking-wider border border-amber-200 text-amber-600 px-2 py-1 hover:bg-amber-50 hover:border-amber-400 transition-colors rounded-sm">
          Enquire
        </a>
      </div>

      {expanded && (
        <div className="border-t border-amber-50 px-4 py-3 space-y-3 bg-stone-50">
          {photo.comments.length === 0 ? (
            <p className="text-stone-300 text-xs text-center py-2">No comments yet. Be the first!</p>
          ) : (
            <div className="space-y-2 max-h-36 overflow-y-auto">
              {photo.comments.map((c) => (
                <div key={c.id} className="border-l-2 border-amber-200 pl-3">
                  <div className="flex justify-between items-center mb-0.5">
                    <span className="text-amber-600 text-xs font-medium">{c.author}</span>
                    <span className="text-stone-300 text-xs">{c.time}</span>
                  </div>
                  <p className="text-stone-500 text-xs">{c.text}</p>
                </div>
              ))}
            </div>
          )}
          <div className="space-y-2">
            <input type="text" placeholder="Your name (optional)" value={authorInput}
                   onChange={(e) => onAuthorChange(e.target.value)}
                   className="w-full text-stone-600 text-xs px-3 py-1.5 focus:outline-none border border-stone-200 focus:border-amber-300 rounded-sm bg-white placeholder:text-stone-300" />
            <div className="flex gap-2">
              <input type="text" placeholder="Write a comment..." value={commentInput}
                     onChange={(e) => onCommentChange(e.target.value)}
                     onKeyDown={(e) => e.key === "Enter" && onAddComment()}
                     className="flex-1 text-stone-600 text-xs px-3 py-1.5 focus:outline-none border border-stone-200 focus:border-amber-300 rounded-sm bg-white placeholder:text-stone-300" />
              <button onClick={onAddComment} disabled={!commentInput.trim()}
                      className="btn-golden text-white px-3 py-1.5 text-xs font-bold disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer rounded-sm">
                <Send className="w-3 h-3" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
