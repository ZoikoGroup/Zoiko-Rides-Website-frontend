"use client";

import { useState } from "react";
import Image from "next/image";
import { Upload } from "lucide-react";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

export default function EvidenceAndAttachmentsSection() {
  const [dragActive, setDragActive] = useState(false);
  const [uploadedFiles, setUploadedFiles] = useState<string[]>([]);

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const fileNames = Array.from(e.dataTransfer.files).map((f) => f.name);
      setUploadedFiles((prev) => [...prev, ...fileNames]);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const fileNames = Array.from(e.target.files).map((f) => f.name);
      setUploadedFiles((prev) => [...prev, ...fileNames]);
    }
  };

  return (
    <section id="evidence-attachments" className="w-full bg-white py-16 sm:py-20 lg:py-24">
      <ScrollReveal className="mx-auto flex w-full max-w-[1360px] flex-col gap-6 px-6 sm:px-10 lg:px-16">
        {/* Header Area */}
        <div className="flex flex-col items-start gap-2">
          <div className="pb-0.5">
            <span className="font-['Space_Grotesk'] text-xs font-semibold uppercase tracking-tight text-zinc-500">
              ONLY WHERE THE TOPIC NEEDS IT
            </span>
          </div>
          <div className="flex flex-col items-start gap-3">
            <h2 className="font-['Space_Grotesk'] text-3xl font-bold leading-10 text-zinc-900 sm:text-4xl">
              Evidence &amp; attachments
            </h2>
            <p className="max-w-[640px] font-['Inter'] text-base font-normal leading-7 text-zinc-600">
              Shown conditionally, with clear file guidance, security scanning and an accessible alternative path.
            </p>
          </div>
        </div>

        {/* 2-Column Content Layout */}
        <div className="grid grid-cols-1 items-start gap-10 pt-2 lg:grid-cols-12 lg:gap-11">
          {/* Left Column: Upload Dropzone & Policy Points */}
          <div className="flex flex-col gap-5 lg:col-span-6">
            {/* Upload Box Card */}
            <div
              onDragEnter={handleDrag}
              onDragLeave={handleDrag}
              onDragOver={handleDrag}
              onDrop={handleDrop}
              className={`relative flex flex-col items-center justify-center rounded-[20px] border-2 px-6 py-10 text-center transition ${
                dragActive
                  ? "border-blue-600 bg-blue-50/50"
                  : "border-stone-200 bg-white hover:border-blue-400"
              }`}
            >
              <input
                id="evidence-file-input"
                type="file"
                multiple
                accept=".jpg,.jpeg,.png,.pdf"
                onChange={handleFileChange}
                className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
              />

              {/* Upload Icon Container */}
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-50 text-blue-600">
                <Upload className="h-6 w-6 stroke-[2.2]" />
              </div>

              {/* Title & Subtext */}
              <h3 className="pt-2.5 font-['Inter'] text-base font-bold leading-6 text-zinc-900">
                Drag a photo or file here, or browse
              </h3>
              <p className="pb-3 font-['Inter'] text-xs font-normal leading-5 text-zinc-600">
                Supports JPG, PNG or PDF, up to 10MB per file — used only for this report.
              </p>

              {/* Choose File Pill */}
              <button
                type="button"
                className="inline-flex items-center justify-center rounded-full border border-blue-600 bg-white px-4 py-2.5 font-['Inter'] text-sm font-bold text-blue-600 transition hover:bg-blue-50 cursor-pointer"
              >
                Choose file
              </button>

              {/* 3 Indicators */}
              <div className="flex flex-wrap items-center justify-center gap-4 pt-4 text-xs font-['Inter'] text-zinc-500">
                <span>🔒 Scanned on upload</span>
                <span>Access restricted</span>
                <span>Governed retention</span>
              </div>
            </div>

            {/* Uploaded File List */}
            {uploadedFiles.length > 0 && (
              <div className="flex flex-col gap-2 rounded-xl bg-slate-50 p-3.5 border border-stone-200">
                <span className="font-['Space_Grotesk'] text-xs font-bold uppercase tracking-wider text-zinc-700">
                  Selected attachments ({uploadedFiles.length})
                </span>
                <ul className="space-y-1">
                  {uploadedFiles.map((fn, idx) => (
                    <li key={idx} className="flex items-center justify-between font-mono text-xs text-zinc-600">
                      <span>📄 {fn}</span>
                      <button
                        type="button"
                        onClick={() => setUploadedFiles(uploadedFiles.filter((_, i) => i !== idx))}
                        className="text-[11px] text-red-500 hover:text-red-700 cursor-pointer"
                      >
                        Remove
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* 2 Bullet Points Below Dropzone */}
            <div className="flex flex-col gap-3">
              <div className="flex items-start gap-2">
                <span className="text-xs">✅</span>
                <p className="font-['Inter'] text-xs font-normal leading-5 text-zinc-600">
                  Prefer not to upload? Use the alternative evidence path — fully keyboard and screen-reader accessible.
                </p>
              </div>
              <div className="flex items-start gap-2">
                <span className="text-xs">✅</span>
                <p className="font-['Inter'] text-xs font-normal leading-5 text-zinc-600">
                  Attachments are never collected just because the interface allows it — only when your topic requires them.
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Evidence Photo Illustration */}
          <div className="relative h-72 w-full overflow-hidden rounded-[20px] shadow-md sm:h-80 lg:col-span-6 lg:h-[340px]">
            <Image
              src="/images/report-an-issue/Taking a photo for evidence.png"
              alt="Taking a photo for evidence"
              fill
              className="object-cover object-center"
              sizes="(max-width: 1024px) 100vw, 600px"
            />
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}
