import { useState } from "react";
import Toggle from "@/components/ui/forms/Checkbox/Toggle";
import ModalWrapper from "@/components/modals/ModalWrapper";

const RELATIONSHIPS = ["Parent", "Spouse", "Child", "Sibling", "Pet", "Friend"];
const GENDERS = ["Male", "Female", "Non-binary", "Prefer not to say"];

const COUNTRY_CODES = [
    { code: "US", dial: "+1", flag: "🇺🇸" },
    { code: "IN", dial: "+91", flag: "🇮🇳" },
    { code: "GB", dial: "+44", flag: "🇬🇧" },
    { code: "CA", dial: "+1", flag: "🇨🇦" },
    { code: "AU", dial: "+61", flag: "🇦🇺" },
];

export default function FamilyFriendsModal({isOpen = true, onClose = () => {}, onSave = () => {}, initialData = null, ownerName = "Himanshu Singh"}) {
    const isEdit = Boolean(initialData);

    const [relationship, setRelationship] = useState(
        initialData?.relationship || "Parent"
    );
    const [photo, setPhoto] = useState(initialData?.photo || null);
    const [photoPreview, setPhotoPreview] = useState(initialData?.photoPreview || null);
    const [email, setEmail] = useState(initialData?.email || "");
    const [emailTouched, setEmailTouched] = useState(false);
    const [countryCode, setCountryCode] = useState(
        initialData?.countryCode || "US"
    );
    const [phone, setPhone] = useState(initialData?.phone || "");
    const [firstName, setFirstName] = useState(initialData?.firstName || "");
    const [firstNameTouched, setFirstNameTouched] = useState(false);
    const [lastName, setLastName] = useState(initialData?.lastName || "");
    const [lastNameTouched, setLastNameTouched] = useState(false);
    const [gender, setGender] = useState(initialData?.gender || "");
    const [allowBook, setAllowBook] = useState(initialData?.allowBook ?? true);
    const [viewAppts, setViewAppts] = useState(initialData?.viewAppts ?? false);
    const [shareCard, setShareCard] = useState(initialData?.shareCard ?? false);

    const ownerFirst = ownerName.split(" ")[0];

    const emailInvalid = emailTouched && !email.trim();
    const firstNameInvalid = firstNameTouched && !firstName.trim();
    const lastNameInvalid = lastNameTouched && !lastName.trim();

    const selectedCountry = COUNTRY_CODES.find((c) => c.code === countryCode) || COUNTRY_CODES[0];

    function handlePhotoChange(e) {
        const file = e.target.files[0];
        if (file) {
            setPhoto(file);
            setPhotoPreview(URL.createObjectURL(file));
        }
    }

    function handleSave() {
        setEmailTouched(true);
        setFirstNameTouched(true);
        setLastNameTouched(true);
        if (!email.trim() || !firstName.trim() || !lastName.trim()) return;
        onSave({relationship, photo, email, countryCode, phone, firstName, lastName, gender, allowBook, viewAppts, shareCard});
    }

    if (!isOpen) return null;

    return (
        <ModalWrapper>
            <div className="relative bg-white rounded-lg shadow-2xl w-full max-w-2xl mx-4 max-h-[90vh] flex flex-col">
                {/* Header */}
                <div className="flex items-center justify-between px-6 pt-5 pb-4 border-b border-gray-200 shrink-0">
                    <h2 className="text-lg font-semibold text-gray-800">
                        Family &amp; Friends Sharing
                    </h2>
                    <button
                        onClick={onClose}
                        className="text-gray-500 hover:text-gray-700 text-xl leading-none w-7 h-7 flex items-center justify-center rounded hover:bg-gray-100 transition-colors cursor-pointer"
                    >
                        ×
                    </button>
                </div>

                {/* Scrollable body */}
                <div className="overflow-y-auto flex-1 px-6 py-5 space-y-5">
                    {/* Relationship */}
                    <div>
                        <p className="text-sm text-gray-700 mb-2">
                            Relationship to {ownerName}:
                        </p>
                        <div className="flex flex-wrap gap-0">
                            {RELATIONSHIPS.map((r, i) => (
                                <button
                                    key={r}
                                    type="button"
                                    onClick={() => setRelationship(r)}
                                    className={`px-4 py-1.5 text-sm border transition-colors focus:outline-none focus:ring-2 focus:ring-blue-400 focus:z-10
                    ${i === 0 ? "rounded-l" : ""}
                    ${i === RELATIONSHIPS.length - 1 ? "rounded-r" : ""}
                    ${
                                        relationship === r
                                            ? "bg-white border-blue-500 text-blue-600 font-medium z-10 relative"
                                            : "bg-white border-gray-300 text-gray-700 hover:bg-gray-50"
                                    }
                    ${i > 0 ? "-ml-px" : ""}
                  `}
                                >
                                    {r}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Photo + Email + Phone row */}
                    <div className="grid grid-cols-[140px_1fr_1fr] gap-4">
                        {/* Profile Photo */}
                        <div>
                            <p className="text-sm text-gray-700 mb-1">Profile Photo:</p>
                            <label className="block border-2 border-dashed border-gray-300 rounded cursor-pointer hover:border-gray-400 transition-colors">
                                <input
                                    type="file"
                                    accept="image/*"
                                    className="sr-only"
                                    onChange={handlePhotoChange}
                                />
                                <div className="h-24 flex flex-col items-center justify-center">
                                    {photoPreview ? (
                                        <img
                                            src={photoPreview}
                                            alt="Preview"
                                            className="h-full w-full object-cover rounded"
                                        />
                                    ) : (
                                        <>
                                            <svg
                                                className="w-8 h-8 text-gray-400 mb-1"
                                                fill="none"
                                                stroke="currentColor"
                                                viewBox="0 0 24 24"
                                            >
                                                <path
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                    strokeWidth={1.5}
                                                    d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5m-13.5-9L12 3m0 0l4.5 4.5M12 3v13.5"
                                                />
                                            </svg>
                                            <span className="text-blue-500 text-xs font-medium">
                        Choose File
                      </span>
                                        </>
                                    )}
                                </div>
                            </label>
                        </div>

                        {/* Email */}
                        <div>
                            <label className="block text-sm text-gray-700 mb-1">
                                <span className="text-red-500">*</span>Email:
                            </label>
                            <input
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                onBlur={() => setEmailTouched(true)}
                                placeholder="Enter Email Address"
                                className={`w-full border rounded px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-blue-400 ${
                                    emailInvalid
                                        ? "border-red-400 bg-red-50"
                                        : "border-gray-300"
                                }`}
                            />
                            {emailInvalid && (
                                <p className="text-red-500 text-xs mt-0.5 text-right">
                                    required
                                </p>
                            )}
                        </div>

                        {/* Phone */}
                        <div>
                            <label className="block text-sm text-gray-700 mb-1">
                                Primary Phone:
                            </label>
                            <div className="flex border border-gray-300 rounded overflow-hidden focus-within:ring-1 focus-within:ring-blue-400">
                                <div className="relative">
                                    <select
                                        value={countryCode}
                                        onChange={(e) => setCountryCode(e.target.value)}
                                        className="appearance-none bg-gray-50 border-r border-gray-300 pl-2 pr-6 py-2 text-sm focus:outline-none cursor-pointer"
                                    >
                                        {COUNTRY_CODES.map((c) => (
                                            <option key={c.code} value={c.code}>
                                                {c.flag} {c.dial}
                                            </option>
                                        ))}
                                    </select>
                                    <svg
                                        className="pointer-events-none absolute right-1 top-1/2 -translate-y-1/2 w-3 h-3 text-gray-500"
                                        fill="none"
                                        stroke="currentColor"
                                        viewBox="0 0 24 24"
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth={2}
                                            d="M19 9l-7 7-7-7"
                                        />
                                    </svg>
                                </div>
                                <input
                                    type="tel"
                                    value={phone}
                                    onChange={(e) => setPhone(e.target.value)}
                                    placeholder="Enter Primary Phone"
                                    className="flex-1 px-2 py-2 text-sm focus:outline-none min-w-0"
                                />
                            </div>
                        </div>
                    </div>

                    {/* First & Last Name */}
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm text-gray-700 mb-1">
                                <span className="text-red-500">*</span>First Name:
                            </label>
                            <input
                                type="text"
                                value={firstName}
                                onChange={(e) => setFirstName(e.target.value)}
                                onBlur={() => setFirstNameTouched(true)}
                                placeholder="Enter First Name"
                                className={`w-full border rounded px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-blue-400 ${
                                    firstNameInvalid ? "border-red-400 bg-red-50" : "border-gray-300"
                                }`}
                            />
                            {firstNameInvalid && (
                                <p className="text-red-500 text-xs mt-0.5">required</p>
                            )}
                        </div>
                        <div>
                            <label className="block text-sm text-gray-700 mb-1">
                                <span className="text-red-500">*</span>Last Name:
                            </label>
                            <input
                                type="text"
                                value={lastName}
                                onChange={(e) => setLastName(e.target.value)}
                                onBlur={() => setLastNameTouched(true)}
                                placeholder="Enter Last Name"
                                className={`w-full border rounded px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-blue-400 ${
                                    lastNameInvalid ? "border-red-400 bg-red-50" : "border-gray-300"
                                }`}
                            />
                            {lastNameInvalid && (
                                <p className="text-red-500 text-xs mt-0.5">required</p>
                            )}
                        </div>
                    </div>

                    {/* Gender */}
                    <div className="max-w-xs">
                        <label className="block text-sm text-gray-700 mb-1">Gender:</label>
                        <div className="relative">
                            <select
                                value={gender}
                                onChange={(e) => setGender(e.target.value)}
                                className="w-full appearance-none border border-gray-300 rounded px-3 py-2 text-sm text-gray-600 focus:outline-none focus:ring-1 focus:ring-blue-400 cursor-pointer bg-white"
                            >
                                <option value="">Select Gender (optional)</option>
                                {GENDERS.map((g) => (
                                    <option key={g} value={g}>
                                        {g}
                                    </option>
                                ))}
                            </select>
                            <svg
                                className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M19 9l-7 7-7-7"
                                />
                            </svg>
                        </div>
                    </div>

                    <hr className="border-gray-200" />

                    {/* Toggles */}
                    <div className="space-y-4">
                        {/* Allow Book */}
                        <div className="flex items-start gap-4">
                            <Toggle checked={allowBook} onChange={setAllowBook} />
                            <div>
                                <p className="text-sm font-medium text-gray-800">
                                    Allow This Person to Book for {ownerName}
                                </p>
                                <p className="text-xs text-gray-500 mt-0.5">
                                    Allow this person to book, receive appointment notifications,
                                    and view and pay for{" "}
                                    <span className="text-blue-500">{ownerName}</span>&#39;s
                                    appointments.
                                </p>
                            </div>
                        </div>

                        <hr className="border-gray-200" />

                        {/* View Appointments */}
                        <div className="flex items-start gap-4">
                            <Toggle checked={viewAppts} onChange={setViewAppts} />
                            <div>
                                <p className="text-sm font-medium text-gray-800">
                                    View This Person&#39;s Appointments
                                </p>
                                <p className="text-xs text-gray-500 mt-0.5">
                                    Appointments will be shared with {ownerName}.
                                </p>
                            </div>
                        </div>

                        <hr className="border-gray-200" />

                        {/* Share Credit Card */}
                        <div className="flex items-start gap-4">
                            <Toggle checked={shareCard} onChange={setShareCard} />
                            <div>
                                <p className="text-sm font-medium text-gray-800">
                                    Share {ownerFirst}&#39;s Credit Card on File
                                </p>
                                <p className="text-xs text-gray-500 mt-0.5">
                                    Allow this person to use{" "}
                                    <span className="text-blue-500">{ownerName}</span>&#39;s credit
                                    card on file when purchasing and booking at Chexaf businesses.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Footer */}
                <div className="flex items-center justify-end gap-3 px-6 py-4 border-t border-gray-200 shrink-0">
                    <button
                        type="button"
                        onClick={onClose}
                        className="px-5 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded hover:bg-gray-50 transition-colors focus:outline-none focus:ring-2 focus:ring-gray-400 cursor-pointer"
                    >
                        Close
                    </button>
                    <button
                        type="button"
                        onClick={handleSave}
                        className="px-5 py-2 text-sm font-medium text-white bg-green-700 rounded hover:bg-green-800 transition-colors focus:outline-none focus:ring-2 focus:ring-green-500 cursor-pointer"
                    >
                        {isEdit ? "Update" : "Save"}
                    </button>
                </div>
            </div>
        </ModalWrapper>
    );
}