"use client";

import { useCallback, useState } from "react";
import {
  getAdmissionOptionsByTrack,
  type BatchSelectionPayload,
  type TrackId,
} from "@/data/batches";
import { Hero } from "./Hero";
import { CoursesSection } from "./CoursesSection";
import { AdvanceMethod } from "./AdvanceMethod";
import { DirectorSpotlight } from "./DirectorSpotlight";
import { ResultsPreview } from "./ResultsPreview";
import { GalleryPreview } from "./GalleryPreview";
import { AdmissionsSection } from "./AdmissionsSection";

export function HomePageClient() {
  const [track, setTrack] = useState<TrackId>("academic");
  const [batchId, setBatchId] = useState<string>("class-5-em");
  const [syncedLabel, setSyncedLabel] = useState<string | null>(null);
  const [formResetKey, setFormResetKey] = useState(0);

  const handleSelectBatch = useCallback((payload: BatchSelectionPayload) => {
    setTrack(payload.track);
    setBatchId(payload.batchId);
    setSyncedLabel(payload.batchLabel);
    setFormResetKey((k) => k + 1);

    const admissionsEl = document.getElementById("admissions");
    if (admissionsEl) {
      admissionsEl.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, []);

  const handleTrackChange = useCallback((nextTrack: TrackId) => {
    setTrack(nextTrack);
    const nextOptions = getAdmissionOptionsByTrack(nextTrack);
    if (nextOptions.length > 0) {
      setBatchId(nextOptions[0].id);
    }
    setSyncedLabel(null);
  }, []);

  const handleBatchChange = useCallback((nextBatchId: string) => {
    setBatchId(nextBatchId);
    setSyncedLabel(null);
  }, []);

  return (
    <>
      <Hero />
      <CoursesSection onSelectBatch={handleSelectBatch} />
      <AdvanceMethod />
      <DirectorSpotlight />
      <ResultsPreview />
      <GalleryPreview />
      <AdmissionsSection
        track={track}
        batchId={batchId}
        syncedLabel={syncedLabel}
        formResetKey={formResetKey}
        onTrackChange={handleTrackChange}
        onBatchChange={handleBatchChange}
      />
    </>
  );
}
