"use client";
import {useState} from "react";

const NotificationPage = () => {
    const [reminders, setReminders] = useState("None");
    const [chexafEmail, setChexafEmail] = useState("Off");

    function handleSave() {
        // onSave?.({ reminders, chexafEmail });
    }

    return (
        <div className="max-w-4xl px-10 py-8">
            <h1 className="text-xl font-bold text-gray-900 mb-5">
                Notification Settings
            </h1>

            <div className="divide-y divide-gray-200">
                <SettingRow
                    title="Appointment Reminders"
                    description="Select which type of reminders and confirmations you would like to receive for upcoming appointments."
                    control={
                        <AppointmentReminderSelector
                            value={reminders}
                            onChange={setReminders}
                        />
                    }
                />

                <SettingRow
                    title="Chexaf Email"
                    description="Receive promotional emails from Chexaf. We won't bombard you."
                    control={
                        <OnOffToggle value={chexafEmail} onChange={setChexafEmail} />
                    }
                />
            </div>

            <div className="flex justify-end mt-4">
                <button
                    type="button"
                    onClick={handleSave}
                    className="px-5 py-2 text-sm font-medium text-white bg-green-700 rounded hover:bg-green-800 transition-colors focus:outline-none focus:ring-2 focus:ring-green-500"
                >
                    Save Changes
                </button>
            </div>
        </div>
    );
}

const AppointmentReminderSelector = ({ value = [], onChange }) => {
    const MULTI_OPTIONS = ["Email", "Text", "Push Notification"];

    function toggle(opt) {
        if (opt === "None") {
            onChange(["None"]);
            return;
        }
        // Remove "None" when picking a real option
        const without = value.filter((v) => v !== "None");
        const isActive = without.includes(opt);
        const next = isActive
            ? without.filter((v) => v !== opt)
            : [...without, opt];

        // Nothing left → fall back to None
        onChange(next.length ? next : ["None"]);
    }

    const isNone = value.length === 0 || value.includes("None");

    return (
        <div className="flex rounded-full border border-gray-300 overflow-hidden">
            {MULTI_OPTIONS.map((opt, i) => {
                const active = value.includes(opt);
                return (
                    <button
                        key={opt}
                        type="button"
                        onClick={() => toggle(opt)}
                        aria-pressed={active}
                        className={`px-4 py-1.5 text-sm transition-colors focus:outline-none focus:ring-2 focus:ring-inset focus:ring-green-500
              ${active ? "bg-green-700 text-white font-medium" : "bg-white text-gray-700 hover:bg-gray-50"}
              ${i > 0 ? "border-l border-gray-300" : ""}
            `}
                    >
                        {opt}
                    </button>
                );
            })}
            <button
                type="button"
                onClick={() => toggle("None")}
                aria-pressed={isNone}
                className={`px-4 py-1.5 text-sm transition-colors focus:outline-none focus:ring-2 focus:ring-inset focus:ring-green-500 border-l border-gray-300
          ${isNone ? "bg-green-700 text-white font-medium" : "bg-white text-gray-700 hover:bg-gray-50"}
        `}
            >
                None
            </button>
        </div>
    );
}

const OnOffToggle = ({ value, onChange }) => {
    return (
        <div className="flex rounded-full border border-gray-300 overflow-hidden">
            {["On", "Off"].map((opt) => {
                const active = value === opt;
                return (
                    <button
                        key={opt}
                        type="button"
                        onClick={() => onChange(opt)}
                        className={`px-4 py-1.5 text-sm transition-colors focus:outline-none focus:ring-2 focus:ring-inset focus:ring-green-500
              ${active ? "bg-green-700 text-white font-medium" : "bg-white text-gray-700 hover:bg-gray-50"}
              ${opt === "Off" ? "border-l border-gray-300" : ""}
            `}
                    >
                        {opt}
                    </button>
                );
            })}
        </div>
    );
}

const SettingRow = ({ title, description, control }) => {
    return (
        <div className="flex items-start justify-between gap-6 py-5">
            <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-gray-900">{title}</p>
                {description && (
                    <p className="text-sm text-gray-500 mt-0.5">{description}</p>
                )}
            </div>
            <div className="shrink-0 mt-0.5">{control}</div>
        </div>
    );
}

export default NotificationPage;