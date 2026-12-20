export default function ToggleSwitch({label, checked, disabled = false, onChange}) {
    return (
        <label className={`relative inline-flex items-center ${disabled ? 'cursor-wait opacity-60' : 'cursor-pointer'}`}>
            <input
                type="checkbox"
                role="switch"
                aria-label={label}
                className="sr-only peer"
                checked={checked}
                disabled={disabled}
                onChange={onChange}
            />

            <div className="relative rounded-full peer-focus-visible:ring-2 peer-focus-visible:ring-white">
                <div
                    className={`w-14 h-8 rounded-full shadow-inner transition-colors ${
                        checked ? 'bg-green-500' : 'bg-gray-300'
                    }`}
                ></div>
                <div
                    className={`absolute top-1 w-6 h-6 bg-white rounded-full shadow transition-transform ${
                        checked ? 'transform translate-x-7' : 'transform translate-x-0'
                    }`}
                ></div>
            </div>
        </label>
    );
}
