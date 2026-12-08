import { readJSON, writeJSON } from "../lib/storage";
import { API_ENABLED, request } from "./api";

const REPORTS_KEY = "om_reports";

export const REPORT_REASONS = [
    "Scam or fraud",
    "Prohibited item",
    "Misleading listing",
    "Offensive content",
    "Other",
];

export async function submitReport(report) {
    if (API_ENABLED) {
        return request("/reports", { method: "POST", body: report });
    }
    const stored = readJSON(REPORTS_KEY, []);
    const saved = writeJSON(REPORTS_KEY, [...stored, { ...report, id: crypto.randomUUID(), createdAt: new Date().toISOString() }]);
    if (!saved) {
        throw new Error("Could not save your report. Please email support instead.");
    }
    return { ok: true };
}
