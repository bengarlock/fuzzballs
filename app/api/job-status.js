import {backendAuthHeaders, clearBackendAuthorization} from './backend-auth';

const JOB_STATUS_API_URL =
    process.env.FEATHERBALLS_JOB_STATUS_API_URL ||
    process.env.FUZZBALLS_JOB_STATUS_API_URL ||
    'https://bengarlock.com/api/v1/competition/job_status/';

async function request(url, options, failureLabel) {
    const response = await fetch(url, {...options, cache: 'no-store'});
    const data = await response.json().catch(() => ({
        message: `${failureLabel} failed with HTTP ${response.status}.`,
    }));

    if (response.status === 401 || response.status === 403) clearBackendAuthorization();
    return {response, data};
}

function jobList(data) {
    if (Array.isArray(data)) return data;
    if (Array.isArray(data?.results)) return data.results;
    return [];
}

export async function fetchJob(jobName) {
    const {response, data} = await request(JOB_STATUS_API_URL, {
        method: 'GET',
        headers: await backendAuthHeaders(),
    }, 'Job status lookup');

    const job = response.ok
        ? jobList(data).find((item) => item?.job_name === jobName) ?? null
        : null;
    return {response, data, job};
}

export async function updateJob(id, running) {
    return request(`${JOB_STATUS_API_URL}${id}/`, {
        method: 'PATCH',
        headers: await backendAuthHeaders({'Content-Type': 'application/json'}),
        body: JSON.stringify({running}),
    }, 'Job status update');
}

export async function createJob(jobName, running) {
    return request(JOB_STATUS_API_URL, {
        method: 'POST',
        headers: await backendAuthHeaders({'Content-Type': 'application/json'}),
        body: JSON.stringify({job_name: jobName, running}),
    }, 'Job status creation');
}
