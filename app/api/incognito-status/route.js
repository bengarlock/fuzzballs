import {NextResponse} from 'next/server';
import {fetchJob, updateJob} from '../job-status';
import {requireAdmin} from '../admin-auth';

const INCOGNITO_JOB_NAME =
    process.env.FEATHERBALLS_INCOGNITO_JOB_NAME ||
    process.env.FUZZBALLS_INCOGNITO_JOB_NAME ||
    'fuzzballs_incognito';

export async function GET() {
    try {
        const {response, data, job} = await fetchJob(INCOGNITO_JOB_NAME);
        if (!response.ok) return NextResponse.json(data, {status: response.status});
        if (!job) {
            return NextResponse.json({message: 'Incognito job was not found.'}, {status: 404});
        }

        return NextResponse.json(job);
    } catch (error) {
        return NextResponse.json({message: error.message || 'Incognito lookup failed.'}, {status: 502});
    }
}

export async function PATCH(request) {
    const denied = await requireAdmin(request);
    if (denied) return denied;

    let payload;
    try {
        payload = await request.json();
    } catch {
        return NextResponse.json({message: 'Invalid JSON body.'}, {status: 400});
    }

    if (typeof payload?.running !== 'boolean') {
        return NextResponse.json({message: 'A boolean running value is required.'}, {status: 400});
    }

    try {
        const {response, data, job} = await fetchJob(INCOGNITO_JOB_NAME);
        if (!response.ok) return NextResponse.json(data, {status: response.status});
        if (!job?.id) {
            return NextResponse.json({message: 'Incognito job was not found.'}, {status: 404});
        }

        const update = await updateJob(job.id, payload.running);
        return NextResponse.json(update.data, {status: update.response.status});
    } catch (error) {
        return NextResponse.json({message: error.message || 'Incognito update failed.'}, {status: 502});
    }
}
