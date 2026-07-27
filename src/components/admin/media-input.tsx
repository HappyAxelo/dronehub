"use client";

import { useState } from "react";
import { UploadCloud, X } from "lucide-react";
import { UploadButton } from "@/lib/uploadthing";
import { inputCls } from "@/components/admin/form-kit";

/**
 * A URL text field paired with a file uploader. On successful upload the
 * returned URL is written into the field. Works as a plain URL input even
 * before UploadThing is configured (just paste a link).
 */
export function MediaInput({
  name,
  defaultValue,
  endpoint = "imageUploader",
  placeholder = "https://…  or upload a file",
  preview = true,
}: {
  name: string;
  defaultValue?: string | null;
  endpoint?: "imageUploader" | "mediaUploader";
  placeholder?: string;
  preview?: boolean;
}) {
  const [url, setUrl] = useState(defaultValue ?? "");
  const [error, setError] = useState<string | null>(null);

  return (
    <div className="space-y-3">
      <div className="flex flex-col gap-2 sm:flex-row">
        <input
          name={name}
          type="url"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          placeholder={placeholder}
          className={inputCls}
        />
        <div className="shrink-0">
          <UploadButton
            endpoint={endpoint}
            onClientUploadComplete={(res) => {
              const uploaded = res?.[0]?.url ?? res?.[0]?.serverData?.url;
              if (uploaded) setUrl(uploaded);
              setError(null);
            }}
            onUploadError={(e) => setError(e.message)}
            appearance={{
              button:
                "ut-ready:bg-deepblue-600 ut-uploading:bg-deepblue-800 flex h-[46px] items-center gap-2 rounded-xl bg-deepblue-600 px-4 text-sm font-semibold text-white",
              allowedContent: "hidden",
            }}
            content={{
              button: (
                <span className="flex items-center gap-2">
                  <UploadCloud className="h-4 w-4" /> Upload
                </span>
              ),
            }}
          />
        </div>
      </div>

      {error && <p className="text-xs text-amber-300">Upload: {error}</p>}

      {preview && url && (
        <div className="relative inline-block">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={url}
            alt="preview"
            className="h-24 w-auto rounded-lg border border-white/10 object-cover"
          />
          <button
            type="button"
            onClick={() => setUrl("")}
            aria-label="Clear"
            className="absolute -right-2 -top-2 flex h-6 w-6 items-center justify-center rounded-full bg-navy text-white ring-1 ring-white/20"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      )}
    </div>
  );
}
