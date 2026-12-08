"use client";

import { useState } from "react";

type OfficeRndEmbedProps = {
  src: string;
  title: string;
};

/** Same fixed height as the legacy iframe (prevents CLS). */
const IFRAME_HEIGHT = 700;

const OfficeRndEmbed = ({ src, title }: OfficeRndEmbedProps) => {
  const [loaded, setLoaded] = useState(false);

  return (
    <div
      className="relative bg-white rounded-2xl overflow-hidden shadow-lg"
      style={{ minHeight: `${IFRAME_HEIGHT}px` }}
    >
      {!loaded && (
        <div
          aria-hidden="true"
          className="absolute inset-0 flex flex-col items-center justify-center gap-4 bg-gray-50"
        >
          <div className="w-10 h-10 rounded-full border-4 border-gray-200 border-t-gray-900 animate-spin" />
          <div className="w-48 h-4 bg-gray-200 rounded-full animate-pulse" />
          <div className="w-32 h-4 bg-gray-200 rounded-full animate-pulse" />
        </div>
      )}
      <iframe
        title={title}
        width="100%"
        height={IFRAME_HEIGHT}
        src={src}
        allow="geolocation; payment"
        sandbox="allow-scripts allow-same-origin allow-popups allow-forms allow-modals allow-popups-to-escape-sandbox"
        className="border-0 w-full relative"
        style={{ minHeight: `${IFRAME_HEIGHT}px` }}
        onLoad={() => setLoaded(true)}
      />
    </div>
  );
};

export default OfficeRndEmbed;
