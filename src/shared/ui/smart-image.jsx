import { useState } from "react";

// Shows a neutral placeholder if the image URL fails to load.
export default function SmartImage({ src, alt, className = "" }) {
    const [failedSrc, setFailedSrc] = useState(null);

    if (!src || failedSrc === src) {
        return (
            <div className={`flex items-center justify-center bg-slate-100 text-slate-300 ${className}`}>
                <span aria-hidden="true" className="material-symbols-outlined text-4xl">image</span>
            </div>
        );
    }

    return <img src={src} alt={alt} loading="lazy" onError={() => setFailedSrc(src)} className={className} />;
}
