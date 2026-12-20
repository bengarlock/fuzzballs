import {APP_BASE_PATH} from "@/app/config";
import {goToLogin} from "@/app/admin/session";

const SAMANTHA_API = `${APP_BASE_PATH}/api/samantha-status`;

async function readEnabled(response) {
    if (response.status === 401) goToLogin();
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
