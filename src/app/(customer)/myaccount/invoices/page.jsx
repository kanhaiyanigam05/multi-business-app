"use client";
import {useState} from "react";
import Tabs from "@/components/ui/Tab/Tabs";
import CustomSelect from "@/components/ui/forms/Select/CustomSelect";
import useQueryParam from "@/hooks/useQueryParam";
import {FileText} from "lucide-react";

const FILTER_OPTIONS = [
    { value: "all", label: "All Appointments" },
    { value: "mine", label: "My Appointments" },
    { value: "family", label: "Family & Friend Appointment" },
];

const TABS = [
    { id: "outstanding", label: "Outstanding" },
    { id: "paid", label: "Paid" },
];

const InvoicesPage = () => {
    const [activeTab, setActiveTab] = useQueryParam("tab", "outstanding");
    const [filter, setFilter] = useState("all");

    const upcomingAppointments = [];
    const pastAppointments = [];
    const renderAppointment = null;

    function handleTabChange(id) {
        setActiveTab(id);
    }

    const isUpcoming = activeTab === "outstanding";
    const appointments = isUpcoming ? upcomingAppointments : pastAppointments;
    const isEmpty = appointments.length === 0;

    return (
        <div className="px-10 py-8 flex flex-col min-h-[60vh]">
            <h1 className="text-xl font-bold text-gray-900 mb-4">Invoices</h1>

            {/* Tabs */}
            <Tabs tabs={TABS} activeTab={activeTab} onChange={handleTabChange} />

            {/* Tab content */}
            <div className="flex-1 flex flex-col">
                {isEmpty ? (
                    isUpcoming ? (
                        <OutstandingEmptyState onViewPast={() => handleTabChange("paid")} />
                    ) : (
                        <PaidEmptyState />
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

function OutstandingEmptyState({ onViewPast }) {
    return (
        <div className="flex-1 flex flex-col items-center justify-center text-center py-20 gap-3">
            <FileText className="w-16 h-16 text-gray-800" />
            <p className="text-base font-semibold text-gray-800">No Outstanding Invoice</p>
        </div>
    );
}

function PaidEmptyState() {
    return (
        <div className="flex-1 flex flex-col items-center justify-center text-center py-20 gap-3">
            <FileText className="w-16 h-16 text-gray-800" />
            <p className="text-base font-semibold text-gray-800">No Paid Invoice</p>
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

export default InvoicesPage;