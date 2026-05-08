import { useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ImagePlus, Globe, Users, Lock, Loader2, Video, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { Visibility } from "@/types/community";

interface Props {
  open: boolean;
  onClose: () => void;
  onSubmit: (input: {
    caption: string; title?: string; target?: string; location?: string; conditions?: string; observed_at?: string;
    visibility: Visibility; files: File[];
  }) => Promise<void>;
}

export default function NewPostModal({ open, onClose, onSubmit }: Props) {
  const [caption, setCaption] = useState("");
  const [title, setTitle] = useState("");
  const [target, setTarget] = useState("");
  const [location, setLocation] = useState("");
  const [conditions, setConditions] = useState("");
  const [observedAt, setObservedAt] = useState("");
  const [visibility, setVisibility] = useState<Visibility>("public");
  const [files, setFiles] = useState<File[]>([]);
  const [saving, setSaving] = useState(false);
  const fileInput = useRef<HTMLInputElement>(null);

  function addFiles(list: FileList | null) {
    if (!list) return;
    const incoming = Array.from(list).filter(f => f.type.startsWith("image/") || f.type.startsWith("video/"));
    const oversize = incoming.find(f => f.size > 50 * 1024 * 1024);
    if (oversize) { toast.error(`${oversize.name} is too large (50MB max).`); return; }
    setFiles(prev => [...prev, ...incoming].slice(0, 6));
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!caption.trim()) { toast.error("Add a caption."); return; }
    setSaving(true);
    try {
      await onSubmit({
        caption: caption.trim(),
        title: title.trim() || undefined,
        target: target.trim() || undefined,
        location: location.trim() || undefined,
        conditions: conditions.trim() || undefined,
        observed_at: observedAt ? new Date(observedAt).toISOString() : undefined,
        visibility, files,
      });
      toast.success("Posted.");
      setCaption(""); setTitle(""); setTarget(""); setLocation("");
      setConditions(""); setObservedAt(""); setVisibility("public"); setFiles([]);
      onClose();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Failed to post.");
    }
    setSaving(false);
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 grid place-items-center p-4 bg-black/70 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.95, opacity: 0, y: 20 }} animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0 }}
            onClick={e => e.stopPropagation()}
            className="card-surface w-full max-w-2xl max-h-[90vh] overflow-auto"
          >
            <div className="flex items-center justify-between mb-4">
              <div>
                <div className="text-xs uppercase tracking-widest text-muted-foreground">New entry</div>
                <h2 className="font-display text-2xl">Share your observing session</h2>
              </div>
              <button onClick={onClose} className="p-2 rounded-lg hover:bg-muted"><X size={18} /></button>
            </div>
            <form onSubmit={submit} className="space-y-3">
              <div>
                <div className="flex items-center gap-2 flex-wrap">
                  {files.map((f, i) => (
                    <FilePreview key={i} file={f} onRemove={() => setFiles(fs => fs.filter((_, j) => j !== i))} />
                  ))}
                  {files.length < 6 && (
                    <button type="button" onClick={() => fileInput.current?.click()}
                      className="w-24 h-24 rounded-lg border-2 border-dashed border-border flex flex-col items-center justify-center gap-1 text-muted-foreground hover:border-[hsl(var(--primary))] hover:text-foreground">
                      <ImagePlus size={20} />
                      <span className="text-xs">Add media</span>
                    </button>
                  )}
                </div>
                <input ref={fileInput} type="file" accept="image/*,video/*" multiple onChange={e => addFiles(e.target.files)} hidden />
                <div className="text-[11px] text-muted-foreground mt-1.5">Photos, timelapses, videos — up to 6 files, 50MB each.</div>
              </div>

              <Field label="Title (optional)">
                <input value={title} onChange={e => setTitle(e.target.value)} placeholder="First light with my new Dob"
                  className="w-full bg-input rounded-lg px-3 py-2 border border-border" />
              </Field>
              <Field label="Caption">
                <textarea value={caption} onChange={e => setCaption(e.target.value)} rows={4}
                  placeholder="What did you see? How did it go?"
                  className="w-full bg-input rounded-lg px-3 py-2 border border-border" />
              </Field>
              <div className="grid md:grid-cols-2 gap-3">
                <Field label="Target(s)">
                  <input value={target} onChange={e => setTarget(e.target.value)} placeholder="Moon, Jupiter, M42"
                    className="w-full bg-input rounded-lg px-3 py-2 border border-border" />
                </Field>
                <Field label="Location">
                  <input value={location} onChange={e => setLocation(e.target.value)} placeholder="Blackheath, NSW"
                    className="w-full bg-input rounded-lg px-3 py-2 border border-border" />
                </Field>
                <Field label="Conditions">
                  <input value={conditions} onChange={e => setConditions(e.target.value)} placeholder="Seeing 6/10, Bortle 4"
                    className="w-full bg-input rounded-lg px-3 py-2 border border-border" />
                </Field>
                <Field label="Observed at">
                  <input type="datetime-local" value={observedAt} onChange={e => setObservedAt(e.target.value)}
                    className="w-full bg-input rounded-lg px-3 py-2 border border-border" />
                </Field>
              </div>

              <Field label="Visibility">
                <div className="flex gap-2 mt-1 flex-wrap">
                  <VisChip active={visibility === "public"} onClick={() => setVisibility("public")} icon={<Globe size={14} />} label="Public" desc="Anyone can see" />
                  <VisChip active={visibility === "friends"} onClick={() => setVisibility("friends")} icon={<Users size={14} />} label="Friends" desc="Only your friends" />
                  <VisChip active={visibility === "private"} onClick={() => setVisibility("private")} icon={<Lock size={14} />} label="Private" desc="Only you" />
                </div>
              </Field>

              <div className="pt-2 flex justify-end gap-2">
                <button type="button" onClick={onClose} className="btn-ghost">Cancel</button>
                <button type="submit" disabled={saving} className="btn-primary">
                  {saving ? <Loader2 className="animate-spin" size={14} /> : "Publish"}
                </button>
              </div>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="text-xs uppercase tracking-widest text-muted-foreground">{label}</span>
      <div className="mt-1">{children}</div>
    </label>
  );
}

function VisChip({ active, onClick, icon, label, desc }: { active: boolean; onClick: () => void; icon: React.ReactNode; label: string; desc: string }) {
  return (
    <button type="button" onClick={onClick}
      className={`flex-1 min-w-[120px] rounded-lg p-3 border text-left transition-colors ${active ? "border-[hsl(var(--primary))] bg-[hsl(var(--primary)/0.1)]" : "border-border hover:bg-muted"}`}>
      <div className="flex items-center gap-1.5 font-display font-semibold text-sm">{icon} {label}</div>
      <div className="text-xs text-muted-foreground mt-0.5">{desc}</div>
    </button>
  );
}

function FilePreview({ file, onRemove }: { file: File; onRemove: () => void }) {
  const url = URL.createObjectURL(file);
  const isVideo = file.type.startsWith("video/");
  return (
    <div className="relative w-24 h-24 rounded-lg overflow-hidden border border-border group">
      {isVideo ? <video src={url} className="w-full h-full object-cover" /> : <img src={url} alt="" className="w-full h-full object-cover" />}
      {isVideo && (
        <div className="absolute bottom-1 left-1 bg-black/60 rounded px-1 py-0.5 text-[10px] text-white flex items-center gap-1">
          <Video size={10} /> Video
        </div>
      )}
      <button type="button" onClick={onRemove}
        className="absolute top-1 right-1 bg-black/60 rounded-full p-1 text-white opacity-0 group-hover:opacity-100 transition">
        <Trash2 size={12} />
      </button>
    </div>
  );
}
