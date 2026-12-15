import { useState } from "react";
import usePageCost from "../hooks/usePageCost";

const formatBytes = (b) =>
  b >= 1024 * 1024
    ? `${(b / 1024 / 1024).toFixed(1)} MB`
    : `${Math.max(1, Math.round(b / 1024))} KB`;

const formatTime = (ms) =>
  ms < 1000 ? `${ms} ms` : `${(ms / 1000).toFixed(1)} s`;

export default function PageCost() {
  const { bytes, loadMs } = usePageCost();
  const [open, setOpen] = useState(false);

  // Hide only until there's something to show
  if (!bytes && loadMs == null) return null;

  return (
    <div className="text-xs text-gray-500 text-center py-3">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        className="hover:text-gray-700 underline-offset-2 hover:underline"
      >
        This page used at least {formatBytes(bytes)}
        {loadMs != null ? ` · loaded in ${formatTime(loadMs)}` : ""} ⓘ
      </button>

      {open && (
        <p className="mt-2 max-w-md mx-auto leading-relaxed">
          Many people pay for data by the megabyte, so we show how much this
          page costs to load and work to keep it small. Some map data isn't
          counted, so the real number may be a little higher.{" "}
          <a href="/about#contact" className="underline">
            Tell us how it loads for you
          </a>
          .
        </p>
      )}
    </div>
  );
}
