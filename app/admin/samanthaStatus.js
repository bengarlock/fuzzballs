import {APP_BASE_PATH} from "@/app/config";

const SAMANTHA_API = `${APP_BASE_PATH}/api/samantha-status`;

async function readEnabled(response) {
    const result = await response.json().catch(() => ({}));
    if (!response.ok || typeof result.enabled !== "boolean") {
        throw new Error(result.message || result.detail || `HTTP ${response.status}`);
    }
    return result.enabled;
}

export async function getSamanthaEnabled() {
    return readEnabled(await fetch(SAMANTHA_API, {
        headers: {Accept: "application/json"},
    }));
}

export async function updateSamanthaEnabled(enabled) {
    return readEnabled(await fetch(SAMANTHA_API, {
        method: "PATCH",
        headers: {
            Accept: "application/json",
            "Content-Type": "application/json",
        },
        body: JSON.stringify({enabled}),
    }));
}
