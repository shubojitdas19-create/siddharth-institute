"use client";

import { ChevronLeft, ChevronRight, ExternalLink, Play } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { getDriveViewUrl, type GalleryItem } from "@/data/gallery";
import { cn } from "@/lib/utils";

interface GalleryPhotoModalProps {
  photos: GalleryItem[];
  activeIndex: number | null;
  onClose: () => void;
  onStep: (delta: number) => void;
}

export function GalleryPhotoModal({
  photos,
  activeIndex,
  onClose,
  onStep,
}: GalleryPhotoModalProps) {
  const activePhoto = activeIndex !== null ? photos[activeIndex] ?? null : null;

  return (
    <Dialog
      open={activePhoto !== null}
      onOpenChange={(open) => {
        if (!open) onClose();
      }}
    >
      <DialogContent className="flex max-h-[92dvh] flex-col gap-0 overflow-hidden rounded-2xl border border-slate-200 bg-white p-0 sm:max-w-4xl">
        {activePhoto && activeIndex !== null && (
          <>
            <DialogHeader className="shrink-0 border-b border-slate-200 bg-surface-subtle px-4 py-3 pr-12 text-left sm:px-5 sm:py-3.5">
              <div className="flex items-center gap-2">
                <span className="rounded bg-gold-soft px-2 py-0.5 font-mono text-[11px] font-semibold text-gold-deep">
                  {activeIndex + 1} / {photos.length}
                </span>
                <span className="text-[11px] font-semibold text-slate-500">
                  {activePhoto.dateLabel ?? activePhoto.category}
                </span>
              </div>
              <DialogTitle className="mt-1 font-heading text-base font-semibold normal-case tracking-normal text-slate-950 sm:text-lg">
                {activePhoto.title}
              </DialogTitle>
              <DialogDescription className="mt-0.5 line-clamp-2 text-xs text-slate-600">
                {activePhoto.caption}
              </DialogDescription>
            </DialogHeader>

            <div className="flex min-h-0 flex-1 items-center justify-center overflow-hidden bg-slate-950 p-2 sm:p-4">
              <img
                src={activePhoto.src}
                alt={activePhoto.title}
                referrerPolicy="no-referrer"
                className="max-h-[62dvh] w-auto max-w-full rounded-lg object-contain"
              />
            </div>

            <div className="flex shrink-0 items-center justify-between gap-3 border-t border-slate-200 bg-white px-4 py-3 sm:px-5">
              <p className="hidden text-[11.5px] text-slate-500 sm:block">
                Use Left / Right arrow keys to browse photos.
              </p>
              <div className="grid w-full grid-cols-2 gap-2 sm:flex sm:w-auto sm:items-center">
                <button
                  type="button"
                  onClick={() => onStep(-1)}
                  className="inline-flex h-9 cursor-pointer items-center justify-center gap-1 rounded-lg border border-slate-300 bg-white px-3.5 text-xs font-semibold text-slate-700 transition-colors hover:border-primary hover:text-primary"
                >
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                  <span>Previous</span>
                </button>
                <button
                  type="button"
                  onClick={() => onStep(1)}
                  className="inline-flex h-9 cursor-pointer items-center justify-center gap-1 rounded-lg bg-primary px-3.5 text-xs font-semibold text-white transition-colors hover:bg-navy-deep"
                >
                  <span>Next Photo</span>
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}

interface GalleryVideoModalProps {
  videos: GalleryItem[];
  activeIndex: number | null;
  onClose: () => void;
  onSelectIndex: (index: number) => void;
}

export function GalleryVideoModal({
  videos,
  activeIndex,
  onClose,
  onSelectIndex,
}: GalleryVideoModalProps) {
  const activeVideo = activeIndex !== null ? videos[activeIndex] ?? null : null;

  return (
    <Dialog
      open={activeVideo !== null}
      onOpenChange={(open) => {
        if (!open) onClose();
      }}
    >
      <DialogContent className="flex max-h-[92dvh] flex-col gap-0 overflow-hidden rounded-2xl border border-slate-200 bg-white p-0 sm:max-w-3xl">
        {activeVideo && activeIndex !== null && (
          <>
            <DialogHeader className="shrink-0 border-b border-slate-200 bg-surface-subtle px-4 py-3 pr-12 text-left sm:px-5 sm:py-3.5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded bg-primary/10 px-2 py-0.5 font-mono text-[11px] font-semibold text-primary">
                  Video {activeIndex + 1} / {videos.length}
                </span>
                {activeVideo.dateLabel && (
                  <span className="text-[11px] font-semibold text-gold-deep">
                    {activeVideo.dateLabel}
                  </span>
                )}
              </div>
              <DialogTitle className="mt-1 font-heading text-base font-semibold normal-case tracking-normal text-slate-950 sm:text-lg">
                {activeVideo.title}
              </DialogTitle>
              <DialogDescription className="mt-0.5 line-clamp-2 text-xs text-slate-600">
                {activeVideo.caption}
              </DialogDescription>
            </DialogHeader>

            <div className="relative flex min-h-0 w-full items-center justify-center bg-slate-950">
              {activeVideo.driveFileId ? (
                <div className="aspect-video w-full max-h-[60dvh] bg-slate-950">
                  <iframe
                    key={activeVideo.id}
                    src={activeVideo.src}
                    title={activeVideo.title}
                    allow="autoplay; fullscreen; picture-in-picture"
                    allowFullScreen
                    className="h-full w-full border-0"
                  />
                </div>
              ) : (
                <video
                  key={activeVideo.id}
                  src={activeVideo.src}
                  poster={activeVideo.poster}
                  controls
                  autoPlay
                  playsInline
                  className="max-h-[60dvh] w-full object-contain"
                />
              )}
            </div>

            <div className="flex flex-col gap-2.5 border-t border-slate-200 bg-white px-4 py-3 sm:px-5">
              <div className="no-scrollbar flex items-center gap-2 overflow-x-auto pb-0.5">
                {videos.map((v, idx) => (
                  <button
                    key={v.id}
                    type="button"
                    onClick={() => onSelectIndex(idx)}
                    className={cn(
                      "inline-flex h-8.5 shrink-0 cursor-pointer items-center gap-1.5 rounded-lg border px-3 text-xs font-semibold transition-colors",
                      idx === activeIndex
                        ? "border-primary bg-primary text-white"
                        : "border-slate-300 bg-white text-slate-700 hover:border-primary hover:text-primary",
                    )}
                  >
                    <Play
                      className="h-3 w-3 shrink-0 fill-current"
                      aria-hidden="true"
                    />
                    <span>Clip {idx + 1}</span>
                  </button>
                ))}
              </div>

              {activeVideo.driveFileId && (
                <div className="flex items-center justify-between gap-2 border-t border-slate-100 pt-2 text-[11px] text-slate-500">
                  <span>Streamed from Google Drive for fast page loading.</span>
                  <a
                    href={getDriveViewUrl(activeVideo.driveFileId)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex shrink-0 items-center gap-1 font-semibold text-primary hover:underline"
                  >
                    <span>Open in Drive</span>
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </a>
                </div>
              )}
            </div>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
