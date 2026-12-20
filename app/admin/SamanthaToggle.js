'use client';

import {useEffect, useState} from "react";
import ToggleSwitch from "@/app/admin/ToggleSwitch";
import {getSamanthaEnabled, updateSamanthaEnabled} from "@/app/admin/samanthaStatus";

export default function SamanthaToggle() {
    const [enabled, setEnabled] = useState(null);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState("");

    useEffect(() => {
        getSamanthaEnabled()
            .then(setEnabled)
            .catch((err) => {
                console.log(err);
                setError("Couldn't load Samantha's setting.");
            });
    }, []);

    const handleToggle = async () => {
        setSaving(true);
        setError("");
        try {
            setEnabled(await updateSamanthaEnabled(!enabled));
        } catch (err) {
            console.log(err);
            setError("Couldn't save Samantha's setting.");
        } finally {
            setSaving(false);
        }
    };

    return (
        <section className="mt-8 flex flex-col items-center">
            <h2 className="text-xl font-semibold mb-4">Samantha</h2>
            <ToggleSwitch
                label="Samantha"
                checked={enabled === true}
                disabled={enabled === null || saving}
                onChange={handleToggle}
            />
            <p className="mt-2 min-h-5 text-sm text-red-300" role="status">{error}</p>
        </section>
    );
}
