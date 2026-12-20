import {APP_BASE_PATH} from "@/app/config";

export function goToLogin() {
    // Full page load so the server re-checks the sign-in cookie.
    // eslint-disable-next-line @next/next/no-location-assign-relative-destination
    window.location.assign(`${APP_BASE_PATH}/admin/login`);
}

export async function signOut() {
    const response = await fetch(`${APP_BASE_PATH}/api/logout`, {method: "POST"});
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    goToLogin();
}
