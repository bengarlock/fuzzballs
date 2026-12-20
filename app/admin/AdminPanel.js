'use client'
import {globalStore} from "@/app/globalstore";
import {useEffect, useState} from "react";
import getIncognitoStatus from "@/app/admin/getIncognitoStatus";
import Image from "next/image";
import incognitoImage from "@/public/media/incognito.png";
import {APP_BASE_PATH} from "@/app/config";
import ToggleSwitch from "@/app/admin/ToggleSwitch";
import SamanthaToggle from "@/app/admin/SamanthaToggle";
import {goToLogin, signOut} from "@/app/admin/session";

const AdminPanel = () => {

    const {incognitoJob, setIncognitoJob} = globalStore()
    const [error, setError] = useState("");

    useEffect(() => {
        getIncognitoStatus(setIncognitoJob);
    }, [setIncognitoJob]);

    const handleToggle = () => {
        const payload = {
            method: 'PATCH',
            headers: {
                "Accept": "application/json",
                "content-type": "application/json",
            },
            body: JSON.stringify(
                {
                    running: !incognitoJob.running
                }
            )
        }

        let newIncognitoJob = {...incognitoJob}
        newIncognitoJob.running = !newIncognitoJob.running

        fetch(`${APP_BASE_PATH}/api/incognito-status`, payload)
            .then(res => {
                if (res.status === 401) goToLogin();
                if (!res.ok) throw new Error(`HTTP ${res.status}`);
                setError("");
                setIncognitoJob(newIncognitoJob);
            })
            .catch(err => {
                console.log(err);
                setError("Couldn't save Incognito Mode.");
            })

    };

    return (
        <>
            {incognitoJob.id ? (
                <div className="flex flex-col items-center bg-gray-800 p-8 min-h-screen w-full">
                    <h1>ADMIN</h1>
                    <h2 className="text-xl font-semibold mb-4">Incognito Mode</h2>
                    <ToggleSwitch
                        label="Incognito Mode"
                        checked={incognitoJob.running}
                        onChange={handleToggle}
                    />
                    <p className="mt-2 min-h-5 text-sm text-red-300" role="status">{error}</p>
                    <SamanthaToggle/>
                    <div className='m-3'>
                        <a href='https://bengarlock.com/featherballs/'>Home</a>
                    </div>
                    <button
                        type="button"
                        className="text-sm text-white/70 underline hover:text-white"
                        onClick={() => signOut().catch(() => setError("Couldn't sign out."))}
                    >
                        Sign out
                    </button>
                </div>
            ) : (
                <div className="flex flex-col items-center bg-gray-800 p-8 min-h-screen w-full">
                    <div className="flex items-center justify-center mt-20">
                        <Image
                            className="rounded-full overflow-hidden w-[300px] h-[300px] animate-bounce"
                            src={incognitoImage}
                            alt="Loading"
                        />
                    </div>
                    <div>
                        Loading...
                    </div>
                </div>
            )
            }
        </>
    )
}

export default AdminPanel
