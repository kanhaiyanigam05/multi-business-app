"use client";
import {useState} from "react";
import Tabs from "@/components/ui/Tab/Tabs";
import CustomSelect from "@/components/ui/forms/Select/CustomSelect";
import useQueryParam from "@/hooks/useQueryParam";


const FILTER_OPTIONS = [
    { value: "all", label: "All Products" },
    { value: "mine", label: "My Products" },
    { value: "family", label: "Family & Friend Product" },
];

const TABS = [
    { id: "pending", label: "Pending" },
    { id: "history", label: "History" },
];

const ProductsPage = () => {
    const [activeTab, setActiveTab] = useQueryParam("tab", "pending");
    const [filter, setFilter] = useState("all");

    const upcomingProducts = [];
    const pastProducts = [];
    const renderProduct = null;

    function handleTabChange(id) {
        setActiveTab(id);
    }

    const isUpcoming = activeTab === "pending";
    const products = isUpcoming ? upcomingProducts : pastProducts;
    const isEmpty = products.length === 0;

    return (
        <div className="px-10 py-8 flex flex-col min-h-[60vh]">
            <h1 className="text-xl font-bold text-gray-900 mb-4">Products</h1>

            {/* Tabs */}
            <Tabs tabs={TABS} activeTab={activeTab} onChange={handleTabChange} />

            {/* Tab content */}
            <div className="flex-1 flex flex-col">
                {isEmpty ? (
                    isUpcoming ? (
                        <PendingOrderEmptyState onViewPast={() => handleTabChange("history")} />
                    ) : (
                        <OrderHistoryEmptyState />
                    )
                ) : (
                    <div className="divide-y divide-gray-100 mt-2">
                        {products.map((appt, i) =>
                            renderProduct ? (
                                renderProduct(appt, i)
                            ) : (
                                <DefaultProductRow key={appt.id ?? i} appt={appt} />
                            )
                        )}
                    </div>
                )}
            </div>
        </div>
    );
}

function PendingOrderEmptyState({ onViewPast }) {
    return (
        <div className="flex-1 flex flex-col items-center justify-center text-center py-20 gap-3">
            <svg className="w-16 h-16 text-gray-400" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 19 16" fill="currentColor" width="24" height="24">
                <path xmlns="http://www.w3.org/2000/svg"
                      d="M16.75 4H17.25C17.6667 4 18.0208 4.14583 18.3125 4.4375C18.6042 4.72917 18.75 5.08333 18.75 5.5V14C18.75 14.4167 18.6042 14.7708 18.3125 15.0625C18.0208 15.3542 17.6667 15.5 17.25 15.5H11.75C11.3333 15.5 10.9792 15.3542 10.6875 15.0625C10.3958 14.7708 10.25 14.4167 10.25 14V5.5C10.25 5.08333 10.3958 4.72917 10.6875 4.4375C10.9792 4.14583 11.3333 4 11.75 4H12.25V2C12.25 1.58333 12.3958 1.22917 12.6875 0.9375C12.9792 0.645833 13.3333 0.5 13.75 0.5H15.25C15.6667 0.5 16.0208 0.645833 16.3125 0.9375C16.6042 1.22917 16.75 1.58333 16.75 2V4ZM15.75 2C15.75 1.86458 15.6979 1.75 15.5938 1.65625C15.5 1.55208 15.3854 1.5 15.25 1.5H13.75C13.6146 1.5 13.4948 1.55208 13.3906 1.65625C13.2969 1.75 13.25 1.86458 13.25 2V4H15.75V2ZM11.75 5C11.6146 5 11.4948 5.05208 11.3906 5.15625C11.2969 5.25 11.25 5.36458 11.25 5.5V14C11.25 14.1354 11.2969 14.2552 11.3906 14.3594C11.4948 14.4531 11.6146 14.5 11.75 14.5H17.25C17.3854 14.5 17.5 14.4531 17.5938 14.3594C17.6979 14.2552 17.75 14.1354 17.75 14V5.5C17.75 5.36458 17.6979 5.25 17.5938 5.15625C17.5 5.05208 17.3854 5 17.25 5H11.75ZM2.5 5L3.6875 11.5156H7.32812L8.51562 5H2.5ZM2.32812 4H8.70312L9.01562 2.32812L8.07812 3.20312L6.85938 1.9375L5.51562 3.1875L4.21875 1.95312L3.01562 3.20312L2.01562 2.29688L2.32812 4ZM2.75 11.9219L0.796875 1.15625C0.765625 1.01042 0.791667 0.875 0.875 0.75C0.96875 0.625 1.08854 0.546875 1.23438 0.515625C1.31771 0.505208 1.40104 0.510417 1.48438 0.53125C1.56771 0.552083 1.64062 0.59375 1.70312 0.65625L2.96875 1.8125L4.1875 0.53125L5.51562 1.8125L6.90625 0.546875L8.10938 1.79688L9.32812 0.65625C9.43229 0.5625 9.55729 0.515625 9.70312 0.515625C9.85938 0.515625 9.98958 0.572917 10.0938 0.6875C10.1562 0.75 10.1979 0.822917 10.2188 0.90625C10.25 0.989583 10.2552 1.07292 10.2344 1.15625L8.25 12.0781V14C8.25 14.4167 8.10417 14.7708 7.8125 15.0625C7.52083 15.3542 7.16667 15.5 6.75 15.5H4.25C3.83333 15.5 3.47917 15.3542 3.1875 15.0625C2.89583 14.7708 2.75 14.4167 2.75 14V11.9219ZM7.25 14V12.5H3.75V14C3.75 14.1354 3.79688 14.2552 3.89062 14.3594C3.99479 14.4531 4.11458 14.5 4.25 14.5H6.75C6.88542 14.5 7 14.4531 7.09375 14.3594C7.19792 14.2552 7.25 14.1354 7.25 14Z"></path>
            </svg>
            <p className="text-base font-semibold text-gray-800">No Products</p>
            <p className="text-sm text-gray-500">You have not purchased any products. Order products now and track pending orders here.</p>
        </div>
    );
}

function OrderHistoryEmptyState() {
    return (
        <div className="flex-1 flex flex-col items-center justify-center text-center py-20 gap-3">
            <svg className="w-16 h-16 text-gray-400" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 19 16" fill="currentColor" width="24" height="24">
                <path xmlns="http://www.w3.org/2000/svg"
                      d="M16.75 4H17.25C17.6667 4 18.0208 4.14583 18.3125 4.4375C18.6042 4.72917 18.75 5.08333 18.75 5.5V14C18.75 14.4167 18.6042 14.7708 18.3125 15.0625C18.0208 15.3542 17.6667 15.5 17.25 15.5H11.75C11.3333 15.5 10.9792 15.3542 10.6875 15.0625C10.3958 14.7708 10.25 14.4167 10.25 14V5.5C10.25 5.08333 10.3958 4.72917 10.6875 4.4375C10.9792 4.14583 11.3333 4 11.75 4H12.25V2C12.25 1.58333 12.3958 1.22917 12.6875 0.9375C12.9792 0.645833 13.3333 0.5 13.75 0.5H15.25C15.6667 0.5 16.0208 0.645833 16.3125 0.9375C16.6042 1.22917 16.75 1.58333 16.75 2V4ZM15.75 2C15.75 1.86458 15.6979 1.75 15.5938 1.65625C15.5 1.55208 15.3854 1.5 15.25 1.5H13.75C13.6146 1.5 13.4948 1.55208 13.3906 1.65625C13.2969 1.75 13.25 1.86458 13.25 2V4H15.75V2ZM11.75 5C11.6146 5 11.4948 5.05208 11.3906 5.15625C11.2969 5.25 11.25 5.36458 11.25 5.5V14C11.25 14.1354 11.2969 14.2552 11.3906 14.3594C11.4948 14.4531 11.6146 14.5 11.75 14.5H17.25C17.3854 14.5 17.5 14.4531 17.5938 14.3594C17.6979 14.2552 17.75 14.1354 17.75 14V5.5C17.75 5.36458 17.6979 5.25 17.5938 5.15625C17.5 5.05208 17.3854 5 17.25 5H11.75ZM2.5 5L3.6875 11.5156H7.32812L8.51562 5H2.5ZM2.32812 4H8.70312L9.01562 2.32812L8.07812 3.20312L6.85938 1.9375L5.51562 3.1875L4.21875 1.95312L3.01562 3.20312L2.01562 2.29688L2.32812 4ZM2.75 11.9219L0.796875 1.15625C0.765625 1.01042 0.791667 0.875 0.875 0.75C0.96875 0.625 1.08854 0.546875 1.23438 0.515625C1.31771 0.505208 1.40104 0.510417 1.48438 0.53125C1.56771 0.552083 1.64062 0.59375 1.70312 0.65625L2.96875 1.8125L4.1875 0.53125L5.51562 1.8125L6.90625 0.546875L8.10938 1.79688L9.32812 0.65625C9.43229 0.5625 9.55729 0.515625 9.70312 0.515625C9.85938 0.515625 9.98958 0.572917 10.0938 0.6875C10.1562 0.75 10.1979 0.822917 10.2188 0.90625C10.25 0.989583 10.2552 1.07292 10.2344 1.15625L8.25 12.0781V14C8.25 14.4167 8.10417 14.7708 7.8125 15.0625C7.52083 15.3542 7.16667 15.5 6.75 15.5H4.25C3.83333 15.5 3.47917 15.3542 3.1875 15.0625C2.89583 14.7708 2.75 14.4167 2.75 14V11.9219ZM7.25 14V12.5H3.75V14C3.75 14.1354 3.79688 14.2552 3.89062 14.3594C3.99479 14.4531 4.11458 14.5 4.25 14.5H6.75C6.88542 14.5 7 14.4531 7.09375 14.3594C7.19792 14.2552 7.25 14.1354 7.25 14Z"></path>
            </svg>
            <p className="text-base font-semibold text-gray-800">No Products</p>
            <p className="text-sm text-gray-500">You have not purchased any products. Order products now and track orders here.</p>
        </div>
    );
}

function DefaultProductRow({appt}) {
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

export default ProductsPage;