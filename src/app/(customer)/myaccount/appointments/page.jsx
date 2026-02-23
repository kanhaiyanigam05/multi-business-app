"use client";
import {useState} from "react";
import Tabs from "@/components/ui/Tab/Tabs";
import CustomSelect from "@/components/ui/forms/Select/CustomSelect";
import useQueryParam from "@/hooks/useQueryParam";


const FILTER_OPTIONS = [
    { value: "all", label: "All Appointments" },
    { value: "mine", label: "My Appointments" },
    { value: "family", label: "Family & Friend Appointment" },
];

const TABS = [
    { id: "upcoming", label: "Upcoming" },
    { id: "past", label: "Past" },
];

const AppointmentsPage = () => {
    const [activeTab, setActiveTab] = useQueryParam("tab", "upcoming");
    const [filter, setFilter] = useState("all");

    const upcomingAppointments = [];
    const pastAppointments = [];
    const renderAppointment = null;

    function handleTabChange(id) {
        setActiveTab(id);
    }

    const isUpcoming = activeTab === "upcoming";
    const appointments = isUpcoming ? upcomingAppointments : pastAppointments;
    const isEmpty = appointments.length === 0;

    return (
        <div className="px-10 py-8 flex flex-col min-h-[60vh]">
            <h1 className="text-xl font-bold text-gray-900 mb-4">Appointments</h1>

            {/* Filter dropdown */}
            <div className="mb-4">
                <CustomSelect options={FILTER_OPTIONS} value={filter} onChange={setFilter} />
            </div>

            {/* Tabs */}
            <Tabs tabs={TABS} activeTab={activeTab} onChange={handleTabChange} />

            {/* Tab content */}
            <div className="flex-1 flex flex-col">
                {isEmpty ? (
                    isUpcoming ? (
                        <UpcomingEmptyState onViewPast={() => handleTabChange("past")} />
                    ) : (
                        <PastEmptyState />
                    )
                ) : (
                    <div className="divide-y divide-gray-100 mt-2">
                        {appointments.map((appt, i) =>
                            renderAppointment ? (
                                renderAppointment(appt, i)
                            ) : (
                                <DefaultAppointmentRow key={appt.id ?? i} appt={appt} />
                            )
                        )}
                    </div>
                )}
            </div>
        </div>
    );
}

function UpcomingEmptyState({ onViewPast }) {
    return (
        <div className="flex-1 flex flex-col items-center justify-center text-center py-20 gap-3">
            <svg
                className="w-16 h-16 text-gray-400"
                fill="none"
                stroke="currentColor"
                strokeWidth={1.25}
                viewBox="0 0 24 24"
            >
                <rect x="3" y="4" width="18" height="18" rx="2" ry="2" strokeLinecap="round" strokeLinejoin="round" />
                <line x1="16" y1="2" x2="16" y2="6" strokeLinecap="round" />
                <line x1="8" y1="2" x2="8" y2="6" strokeLinecap="round" />
                <line x1="3" y1="10" x2="21" y2="10" strokeLinecap="round" />
            </svg>
            <p className="text-base font-semibold text-gray-800">Your Schedule is Open</p>
            <p className="text-sm text-gray-500">You don&#39;t have any upcoming appointments.</p>
            <button
                type="button"
                onClick={onViewPast}
                className="mt-1 px-5 py-2.5 text-sm font-semibold text-white bg-primary-600 rounded hover:bg-primary-700 transition-colors focus:outline-none focus:ring-2 focus:ring-primary-400 cursor-pointer"
            >
                View Past Appointments
            </button>
        </div>
    );
}

function PastEmptyState() {
    return (
        <div className="flex-1 flex flex-col items-center justify-center text-center py-20 gap-3">
            <svg
                className="w-16 h-16 text-gray-400"
                fill="none"
                stroke="currentColor"
                strokeWidth={1.25}
                viewBox="0 0 24 24"
            >
                <rect x="3" y="4" width="18" height="18" rx="2" ry="2" strokeLinecap="round" strokeLinejoin="round" />
                <line x1="16" y1="2" x2="16" y2="6" strokeLinecap="round" />
                <line x1="8" y1="2" x2="8" y2="6" strokeLinecap="round" />
                <line x1="3" y1="10" x2="21" y2="10" strokeLinecap="round" />
            </svg>
            <p className="text-base font-semibold text-gray-800">No Past Appointments</p>
            <p className="text-sm text-gray-500">You don&#39;t have any past appointments.</p>
            <button
                type="button"
                className="mt-1 px-5 py-2.5 text-sm font-semibold text-white bg-primary-600 rounded hover:bg-primary-700 transition-colors focus:outline-none focus:ring-2 focus:ring-primary-400 cursor-pointer"
            >
                Start Booking Now
            </button>
        </div>
    );
}

function DefaultAppointmentRow({ appt }) {
    return (
        <div className="py-4 flex items-start justify-between gap-4">
            <div>
                <p className="text-sm font-semibold text-gray-900">{appt.service}</p>
                <p className="text-xs text-gray-500 mt-0.5">{appt.business}</p>
                {appt.provider && (
                    <p className="text-xs text-gray-400">{appt.provider}</p>
                )}
            </div>
            <div className="text-right shrink-0">
                <p className="text-sm text-gray-700">{appt.date}</p>
                <p className="text-xs text-gray-500">{appt.time}</p>
            </div>
        </div>
    );
}

export default AppointmentsPage;