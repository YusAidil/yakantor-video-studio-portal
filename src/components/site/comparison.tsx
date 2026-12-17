import { useRef, useState } from "react";
import { ChevronsLeftRight, Pause, Play, Volume2, VolumeX } from "lucide-react";
import { useI18n } from "@/lib/i18n";

type ComparisonProps = {
  src: string;
  title: string;
  enabled: boolean;
  onPlay: (video: HTMLVideoElement) => void;
  onError: () => void;
};

export function Comparison({ src, title, enabled, onPlay, onError }: ComparisonProps) {
  const { t } = useI18n();
  const after = useRef<HTMLVideoElement>(null);
  const before = useRef<HTMLVideoElement>(null);
  const [split, setSplit] = useState(50);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [time, setTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [error, setError] = useState(false);
  const compare = enabled && !error;
  const left = t("Sebelum", "Before");
  const right = t("Sesudah", "After");

  function sync(master: HTMLVideoElement) {
    const original = before.current;
    if (!original || !original.readyState) return;
    if (Math.abs(original.currentTime - master.currentTime) > (master.paused ? 0.01 : 0.08))
      original.currentTime = master.currentTime;
    original.playbackRate = master.playbackRate;
  }

  function follow(master: HTMLVideoElement) {
    sync(master);
    before.current?.play().catch((reason) => {
      if (reason.name !== "AbortError") setError(true);
    });
  }

  function togglePlayback() {
    const video = after.current;
    if (!video) return;
    if (!video.paused) video.pause();
    else
      video.play().catch((reason) => {
        if (reason.name !== "AbortError") setError(true);
      });
  }

  return (
    <div className="bg-black text-white">
      <div
        className={`relative mx-auto aspect-[9/16] w-full overflow-hidden ${compare ? "" : "max-h-[65dvh]"}`}
      >
        <video
          ref={after}
          className="absolute inset-0 size-full object-contain"
          aria-label={title}
          playsInline
          controls={!compare}
          preload={compare ? "metadata" : "none"}
          src={src}
          poster={src.startsWith("/galeri/") ? src.replace(".mp4", ".jpg") : undefined}
          onPlay={(e) => {
            setPlaying(true);
            onPlay(e.currentTarget);
          }}
          onPlaying={(e) => follow(e.currentTarget)}
          onLoadedMetadata={(e) => setDuration(e.currentTarget.duration)}
          onVolumeChange={(e) => setMuted(e.currentTarget.muted)}
          onTimeUpdate={(e) => {
            setTime(e.currentTarget.currentTime);
            sync(e.currentTarget);
          }}
          onSeeked={(e) => sync(e.currentTarget)}
          onRateChange={(e) => sync(e.currentTarget)}
          onPause={() => {
            setPlaying(false);
            before.current?.pause();
          }}
          onWaiting={() => before.current?.pause()}
          onEnded={() => before.current?.pause()}
          onError={() => {
            setError(true);
            onError();
          }}
        />
        {compare && (
          <>
            <div
              className="pointer-events-none absolute inset-0 bg-black"
              style={{ clipPath: `inset(0 ${100 - split}% 0 0)` }}
            >
              <video
                ref={before}
                muted
                playsInline
                preload="metadata"
                aria-hidden="true"
                src="/galeri/sebelum.mp4"
                poster="/galeri/sebelum.jpg"
                className="size-full object-cover object-[44%_center]"
                onLoadedMetadata={() => {
                  if (after.current) sync(after.current);
                }}
                onError={() => setError(true)}
              />
            </div>
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-2 top-3 flex justify-between text-xs font-medium"
            >
              <span
                className={`rounded-full bg-black/70 px-2 py-1 ${split < 30 ? "invisible" : ""}`}
              >
                {left}
              </span>
              <span
                className={`rounded-full bg-black/70 px-2 py-1 ${split > 70 ? "invisible" : ""}`}
              >
                {right}
              </span>
            </div>
            <input
              type="range"
              min="0"
              max="100"
              value={split}
              aria-label={`${title} · ${t("Geser pembatas", "Drag divider")}`}
              aria-valuetext={`${left} ${split}%, ${right} ${100 - split}%`}
              onChange={(e) => setSplit(e.target.valueAsNumber)}
              className="comparison-slider peer absolute inset-0 h-full w-full cursor-ew-resize touch-pan-y appearance-none opacity-0"
            />
            <div
              aria-hidden="true"
              style={{ left: `${split}%` }}
              className="pointer-events-none absolute inset-y-0 w-0.5 -translate-x-1/2 bg-white shadow-[0_0_6px_#0009]"
            />
            <span
              aria-hidden="true"
              style={{ left: `clamp(20px, ${split}%, 100% - 20px)` }}
              className="pointer-events-none absolute top-1/2 grid size-10 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border-2 border-white bg-black/75 shadow-lg peer-focus-visible:ring-4 peer-focus-visible:ring-primary"
            >
              <ChevronsLeftRight size={22} />
            </span>
          </>
        )}
      </div>
      {compare && (
        <div className="flex items-center gap-2 px-2 py-1">
          <button
            type="button"
            className="grid size-10 shrink-0 place-items-center"
            onClick={togglePlayback}
            aria-label={playing ? t("Jeda", "Pause") : t("Putar", "Play")}
          >
            {playing ? <Pause size={18} /> : <Play size={18} />}
          </button>
          <input
            className="h-9 min-w-0 flex-1 cursor-pointer accent-primary"
            type="range"
            min={0}
            max={duration}
            step={0.01}
            value={time}
            disabled={!duration}
            aria-label={t("Posisi video", "Video position")}
            onChange={(e) => {
              if (!after.current) return;
              after.current.currentTime = e.target.valueAsNumber;
              setTime(e.target.valueAsNumber);
              sync(after.current);
            }}
          />
          <span className="text-xs tabular-nums">
            0:{String(Math.floor(time)).padStart(2, "0")}
          </span>
          <button
            type="button"
            className="grid size-10 shrink-0 place-items-center"
            onClick={() => {
              if (after.current) after.current.muted = !muted;
            }}
            aria-label={muted ? t("Aktifkan suara", "Unmute") : t("Bisukan", "Mute")}
          >
            {muted ? <VolumeX size={18} /> : <Volume2 size={18} />}
          </button>
        </div>
      )}
      {error && (
        <p role="alert" className="p-3 text-sm">
          {t(
            "Perbandingan tidak tersedia. Muat ulang untuk mencoba lagi.",
            "Comparison unavailable. Reload to retry.",
          )}
        </p>
      )}
    </div>
  );
}
