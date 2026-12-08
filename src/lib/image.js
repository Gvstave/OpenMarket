// With VITE_CLOUDINARY_CLOUD_NAME and VITE_CLOUDINARY_UPLOAD_PRESET set (an unsigned preset),
// photos are uploaded to Cloudinary and only the URL is stored. Without them the photo is shrunk
// and kept in the browser, which is only suitable for trying the app out.
const CLOUD_NAME = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME;
const UPLOAD_PRESET = import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET;
const MAX_FILE_BYTES = 10 * 1024 * 1024;

export const CLOUD_UPLOADS = Boolean(CLOUD_NAME && UPLOAD_PRESET);

function loadImage(file) {
    return new Promise((resolve, reject) => {
        const url = URL.createObjectURL(file);
        const img = new Image();
        img.onload = () => {
            URL.revokeObjectURL(url);
            resolve(img);
        };
        img.onerror = () => {
            URL.revokeObjectURL(url);
            reject(new Error("Could not read that image."));
        };
        img.src = url;
    });
}

function canvasToBlob(canvas, quality) {
    return new Promise((resolve, reject) => {
        canvas.toBlob((blob) => (blob ? resolve(blob) : reject(new Error("Could not process that image."))), "image/jpeg", quality);
    });
}

function blobToDataUrl(blob) {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result);
        reader.onerror = () => reject(new Error("Could not read that image."));
        reader.readAsDataURL(blob);
    });
}

async function shrink(file, maxSize, quality) {
    const img = await loadImage(file);
    const scale = Math.min(1, maxSize / Math.max(img.width, img.height));
    const canvas = document.createElement("canvas");
    canvas.width = Math.round(img.width * scale);
    canvas.height = Math.round(img.height * scale);
    canvas.getContext("2d").drawImage(img, 0, 0, canvas.width, canvas.height);
    return canvasToBlob(canvas, quality);
}

// Returns a URL (Cloudinary) or a small data URL (local fallback).
export async function uploadImage(file, { maxSize = 1200 } = {}) {
    if (!file || !file.type.startsWith("image/")) {
        throw new Error("Please choose an image file (JPG or PNG).");
    }
    if (file.size > MAX_FILE_BYTES) {
        throw new Error("That image is larger than 10 MB.");
    }

    if (CLOUD_UPLOADS) {
        const blob = await shrink(file, maxSize, 0.85);
        const body = new FormData();
        body.append("file", blob, "photo.jpg");
        body.append("upload_preset", UPLOAD_PRESET);
        const response = await fetch(`https://api.cloudinary.com/v1_1/${CLOUD_NAME}/image/upload`, { method: "POST", body }).catch(() => null);
        if (!response || !response.ok) {
            throw new Error("Image upload failed. Check your connection and try again.");
        }
        const data = await response.json();
        return data.secure_url;
    }

    return blobToDataUrl(await shrink(file, Math.min(maxSize, 800), 0.78));
}
