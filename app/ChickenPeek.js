'use client';

import {useEffect, useState} from "react";
import {getSamanthaEnabled} from "@/app/admin/samanthaStatus";
import {APP_BASE_PATH} from "@/app/config";

export default function ChickenPeek() {
    // Stay hidden until the setting loads so she never appears while switched off.
    const [enabled, setEnabled] = useState(false);

    useEffect(() => {
        getSamanthaEnabled()
            .then(setEnabled)
            .catch((error) => {
                console.log(error);
                setEnabled(true);
            });
    }, []);

    if (!enabled) return null;

    return (
        <div
            className="chicken-peek"
            aria-hidden="true"
        >
            <img
                src={`${APP_BASE_PATH}/media/peeks/chicken.png`}
                alt=""
                width={928}
                height={1485}
            />
        </div>
    );
}
