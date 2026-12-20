import {NextResponse} from 'next/server';

// Shared sign-in cookie used by the other bengarlock.com apps.
export const AUTH_COOKIE_NAME = 'portfolioAuthToken';
const AUTH_COOKIE_MAX_AGE = 60 * 60 * 24 * 30;

const VERIFY_TOKEN_API_URL =
    process.env.FEATHERBALLS_VERIFY_TOKEN_API_URL ||
    'https://bengarlock.com/api/login/verify-token/';

function cookieSecure() {
    if (process.env.AUTH_COOKIE_SECURE === 'true') return true;
    if (process.env.AUTH_COOKIE_SECURE === 'false') return false;
    return process.env.NODE_ENV === 'production';
}

function cookieDomain() {
    if (process.env.AUTH_COOKIE_DOMAIN !== undefined) {
        const domain = process.env.AUTH_COOKIE_DOMAIN.trim();
        return domain ? {domain} : {};
    }
    return process.env.NODE_ENV === 'production' ? {domain: '.bengarlock.com'} : {};
}

export function authCookieOptions(maxAge = AUTH_COOKIE_MAX_AGE) {
    return {
        httpOnly: true,
        secure: cookieSecure(),
        sameSite: 'lax',
        path: '/',
        maxAge,
        ...cookieDomain(),
    };
}

// Returns 'admin', 'forbidden' (valid but not a staff account), 'invalid' or
// 'unavailable'. Anything other than 'admin' must be denied.
export async function checkAdminToken(token) {
    if (!token) return 'invalid';

    try {
        const response = await fetch(VERIFY_TOKEN_API_URL, {
            headers: {Accept: 'application/json', Authorization: `Token ${token}`},
            cache: 'no-store',
            signal: AbortSignal.timeout(10000),
        });
        if (response.status === 401 || response.status === 403) return 'invalid';
        if (!response.ok) return 'unavailable';

        const data = await response.json();
        if (data?.valid !== true) return 'invalid';
        return data.is_staff === true && data.is_demo !== true ? 'admin' : 'forbidden';
    } catch (error) {
        console.error('Admin token verification failed:', error.message);
        return 'unavailable';
    }
}

const DENIALS = {
    invalid: {status: 401, message: 'Please sign in.'},
    forbidden: {status: 403, message: 'This account does not have admin access.'},
    unavailable: {status: 502, message: 'Sign-in could not be checked. Please try again.'},
};

export function denialResponse(result) {
    const {status, message} = DENIALS[result];
    return NextResponse.json({message}, {status});
}

// Returns a denial response, or null when the request comes from an admin.
export async function requireAdmin(request) {
    const result = await checkAdminToken(request.cookies.get(AUTH_COOKIE_NAME)?.value);
    return result === 'admin' ? null : denialResponse(result);
}
