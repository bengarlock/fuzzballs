import {NextResponse} from 'next/server';
import {AUTH_COOKIE_NAME, authCookieOptions, checkAdminToken, denialResponse} from '../admin-auth';
import {LOGIN_API_URL} from '../backend-auth';

export async function POST(request) {
    let payload;
    try {
        payload = await request.json();
    } catch {
        return NextResponse.json({message: 'Invalid JSON body.'}, {status: 400});
    }

    const {username, password} = payload ?? {};
    if (typeof username !== 'string' || typeof password !== 'string' || !username.trim() || !password) {
        return NextResponse.json({message: 'Username and password are required.'}, {status: 400});
    }

    let response;
    let data;
    try {
        response = await fetch(LOGIN_API_URL, {
            method: 'POST',
            headers: {Accept: 'application/json', 'Content-Type': 'application/json'},
            body: JSON.stringify({username: username.trim(), password}),
            cache: 'no-store',
            signal: AbortSignal.timeout(10000),
        });
        data = await response.json().catch(() => ({}));
    } catch {
        return denialResponse('unavailable');
    }

    if (!response.ok || !data?.token) {
        return NextResponse.json(
            {message: data?.message || data?.detail || 'Sign-in failed.'},
            {status: response.ok ? 502 : response.status},
        );
    }

    const result = await checkAdminToken(data.token);
    if (result !== 'admin') return denialResponse(result);

    const success = NextResponse.json({authenticated: true});
    success.cookies.set(AUTH_COOKIE_NAME, data.token, authCookieOptions());
    return success;
}
