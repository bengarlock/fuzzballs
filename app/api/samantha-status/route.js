import {NextResponse} from 'next/server';
import {createJob, fetchJob, updateJob} from '../job-status';
import {requireAdmin} from '../admin-auth';

const SAMANTHA_JOB_NAME = 'fuzzballs_samantha';

// The flag lives in the backend job status table. The row is created the first
// time the switch is used; until then Samantha is on.
export async function GET() {
    try {
        const {response, data, job} = await fetchJob(SAMANTHA_JOB_NAME);
        if (!response.ok) return NextResponse.json(data, {status: response.status});

        return NextResponse.json({enabled: job?.running ?? true});
    } catch (error) {
        return NextResponse.json({message: error.message || 'Samantha lookup failed.'}, {status: 502});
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

    if (typeof payload?.enabled !== 'boolean') {
        return NextResponse.json({message: 'A boolean enabled value is required.'}, {status: 400});
    }

    try {
        const {response, data, job} = await fetchJob(SAMANTHA_JOB_NAME);
        if (!response.ok) return NextResponse.json(data, {status: response.status});

        const result = job
            ? await updateJob(job.id, payload.enabled)
            : await createJob(SAMANTHA_JOB_NAME, payload.enabled);
        if (!result.response.ok) {
            return NextResponse.json(result.data, {status: result.response.status});
        }

        return NextResponse.json({enabled: result.data.running});
    } catch (error) {
        return NextResponse.json({message: error.message || 'Samantha update failed.'}, {status: 502});
    }
}
