
"use client";
import {useEffect, useRef, useState} from "react";
import FamilyFriendsModal from "@/components/modals/FamilyFriendsModal";
import ConfirmModal from "@/components/modals/ConfirmModal";

const SAMPLE_MEMBERS = [
    { id: 1, name: "Micheal Parker", relationship: "Parent", status: "Invitation Pending", group: "Family" },
    { id: 2, name: "Sarah Parker", relationship: "Spouse", status: "Active", group: "Family" },
    { id: 3, name: "Jake Wilson", relationship: "Friend", status: "Active", group: "Friends" },
];


const FamilyFriendsPage = () => {
    const [isOpen, setIsOpen] = useState({
        memberModal: false,
        resendInvitationModal: false,
        removeModal: false,
    });
    const [members, setMembers] = useState(SAMPLE_MEMBERS);
    const [selectedMember, setSelectedMember] = useState(null); // Track which member to remove
    const [isRemoving, setIsRemoving] = useState(false);

    const familyMembers = members.filter((m) => m.group === "Family");
    const friendMembers = members.filter((m) => m.group === "Friends");
    const hasMembers = members.length > 0;

    function handleRemove(member) {
        setMembers((prev) => prev.filter((m) => m.id !== member.id));
    }

    function handleAdd() {
        setIsOpen(prev => ({
            ...prev,
            memberModal: true,
        }));
    }

    function handleOpenModal(modalName) {
        setIsOpen(prev => ({
            ...prev,
            [modalName]: true,
        }));
    }

    function handleCloseModal(modalName) {
        setIsOpen(prev => ({
            ...prev,
            [modalName]: false,
        }));
        // Clear selected member when closing remove modal
        if (modalName === 'removeModal') {
            setSelectedMember(null);
        }
    }

    function handleOpenRemoveModal(member) {
        setSelectedMember(member);
        handleOpenModal('removeModal');
    }

    async function handleConfirmRemove() {
        if (!selectedMember) return;

        setIsRemoving(true);

        try {
            // Simulate API call delay - replace with actual API call
            await new Promise(resolve => setTimeout(resolve, 1000));

            // Remove the member from the list
            handleRemove(selectedMember);

            // Close modal and reset state
            handleCloseModal('removeModal');
        } catch (error) {
            console.error('Failed to remove member:', error);
            // Handle error - you might want to show an error message
        } finally {
            setIsRemoving(false);
        }
    }

    return (
        <div className="max-w-4xl px-10 py-8">
            {/* Page heading */}
            <h1 className="text-xl font-bold text-gray-900 mb-1">
                Family &amp; Friends
            </h1>
            <h2 className="text-base font-semibold text-gray-800 mb-1">
                Share with Family and Friends
            </h2>
            <p className="text-sm text-gray-500 mb-6">
                Share memberships and packages with your family and friends. You can
                also book, pay and receive notifications on your family and friend&#39;s
                behalf.
            </p>

            {hasMembers ? (
                <>
                    <MemberGroup
                        title="Family"
                        members={familyMembers}
                        onEdit={() => handleOpenModal('memberModal')}
                        onResend={() => handleOpenModal('resendInvitationModal')}
                        onRemove={handleOpenRemoveModal}
                    />
                    <MemberGroup
                        title="Friends"
                        members={friendMembers}
                        onEdit={() => handleOpenModal('memberModal')}
                        onResend={() => handleOpenModal('resendInvitationModal')}
                        onRemove={handleOpenRemoveModal}
                    />
                    <button
                        onClick={() => handleOpenModal('memberModal')}
                        className="text-sm text-blue-600 hover:text-blue-700 hover:underline transition-colors mt-1 focus:outline-none cursor-pointer"
                    >
                        Add Family &amp; Friends
                    </button>
                </>
            ) : (
                <EmptyState onAdd={() => handleOpenModal('memberModal')} />
            )}

            <FamilyFriendsModal isOpen={isOpen.memberModal} onClose={() => handleCloseModal('memberModal')} />
            <ConfirmModal
                isOpen={isOpen.resendInvitationModal}
                title="Resend Invitation"
                description="Are you sure you want to resend the invitation to this member?"
                confirmText="Resend"
                confirmVariant="blue"
                onCancel={() => handleCloseModal('resendInvitationModal')}
                onConfirm={() => handleCloseModal('resendInvitationModal')}
            />
            <ConfirmModal
                isOpen={isOpen.removeModal}
                title="Remove Member"
                description={selectedMember ? `Are you sure you want to remove ${selectedMember.name} from your family and friends? This action cannot be undone.` : ""}
                confirmText="Remove"
                confirmVariant="red"
                loading={isRemoving}
                onCancel={() => handleCloseModal('removeModal')}
                onConfirm={handleConfirmRemove}
            />
        </div>
    );
}

const Avatar = ({ name, photo, size = "md" }) => {
    const initials = name
        .split(" ")
        .map((n) => n[0])
        .join("")
        .slice(0, 2)
        .toUpperCase();

    const sz = size === "lg" ? "w-14 h-14 text-lg" : "w-10 h-10 text-sm";

    if (photo) {
        return (
            <img
                src={photo}
                alt={name}
                className={`${sz} rounded-full object-cover shrink-0`}
            />
        );
    }

    return (
        <div
            className={`${sz} rounded-full bg-gray-400 text-white font-semibold flex items-center justify-center shrink-0`}
        >
            {initials}
        </div>
    );
}

const StatusBadge = ({ status }) => {
    const styles = {
        "Invitation Pending": "bg-yellow-500 text-white",
        Active: "bg-green-600 text-white",
        Inactive: "bg-gray-400 text-white",
    };
    const cls = styles[status] || "bg-gray-300 text-gray-700";
    return (
        <span className={`text-xs font-medium px-2 py-0.5 rounded ${cls}`}>
      {status}
    </span>
    );
}

const MemberMenu = ({ member, onEdit, onResend, onRemove }) => {
    const [open, setOpen] = useState(false);
    const ref = useRef(null);

    useEffect(() => {
        function handleClick(e) {
            if (ref.current && !ref.current.contains(e.target)) setOpen(false);
        }
        document.addEventListener("mousedown", handleClick);
        return () => document.removeEventListener("mousedown", handleClick);
    }, []);

    const menuItems = [
        { label: "Edit", action: () => { onEdit(member); setOpen(false); } },
        ...(member.status === "Invitation Pending"
            ? [{ label: "Resend Invitation", action: () => { onResend(member); setOpen(false); } }]
            : []),
        { label: "Remove", action: () => { onRemove(member); setOpen(false); }, danger: true },
    ];

    return (
        <div className="relative" ref={ref}>
            <button
                onClick={() => setOpen((v) => !v)}
                className="p-1.5 rounded hover:bg-gray-100 transition-colors focus:outline-none cursor-pointer"
                aria-label="Member options"
            >
                <svg className="w-5 h-5 text-gray-500" fill="currentColor" viewBox="0 0 24 24">
                    <circle cx="12" cy="5" r="1.5" />
                    <circle cx="12" cy="12" r="1.5" />
                    <circle cx="12" cy="19" r="1.5" />
                </svg>
            </button>

            {open && (
                <div className="absolute right-0 top-8 z-20 bg-white border border-gray-200 rounded-lg shadow-lg py-1 w-44">
                    {menuItems.map((item) => (
                        <button
                            key={item.label}
                            onClick={item.action}
                            className={`w-full text-left px-4 py-2 text-sm hover:bg-gray-50 transition-colors cursor-pointer ${
                                item.danger ? "text-red-600" : "text-gray-700"
                            }`}
                        >
                            {item.label}
                        </button>
                    ))}
                </div>
            )}
        </div>
    );
}

const MemberRow = ({ member, onEdit, onResend, onRemove }) => {
    return (
        <div className="flex items-center gap-3 py-2">
            <Avatar name={member.name} photo={member.photo} />
            <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
          <span className="text-sm font-semibold text-gray-900 truncate">
            {member.name}
          </span>
                    {member.status && <StatusBadge status={member.status} />}
                </div>
                <p className="text-xs text-gray-500">{member.relationship}</p>
            </div>
            <MemberMenu
                member={member}
                onEdit={onEdit}
                onResend={onResend}
                onRemove={onRemove}
            />
        </div>
    );
}

const MemberGroup = ({ title, members, onEdit, onResend, onRemove }) => {
    if (!members.length) return null;
    return (
        <div className="mb-4">
            <h3 className="text-sm font-semibold text-gray-800 mb-2">{title}</h3>
            <div className="divide-y divide-gray-100">
                {members.map((m) => (
                    <MemberRow
                        key={m.id}
                        member={m}
                        onEdit={onEdit}
                        onResend={onResend}
                        onRemove={onRemove}
                    />
                ))}
            </div>
        </div>
    );
}

const EmptyState = ({ onAdd }) => {
    return (
        <div className="flex flex-col items-center justify-center py-14 text-center">
            <div className="w-16 h-16 rounded-full bg-gray-100 flex items-center justify-center mb-4">
                <svg
                    className="w-8 h-8 text-gray-400"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={1.5}
                    viewBox="0 0 24 24"
                >
                    <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M18 18.72a9.094 9.094 0 003.741-.479 3 3 0 00-4.682-2.72m.94 3.198l.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0112 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 016 18.719m12 0a5.971 5.971 0 00-.941-3.197m0 0A5.995 5.995 0 0012 12.75a5.995 5.995 0 00-5.058 2.772m0 0a3 3 0 00-4.681 2.72 8.986 8.986 0 003.74.477m.94-3.197a5.971 5.971 0 00-.94 3.197M15 6.75a3 3 0 11-6 0 3 3 0 016 0zm6 3a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0zm-13.5 0a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0z"
                    />
                </svg>
            </div>
            <p className="text-sm font-medium text-gray-700 mb-1">
                No family or friends yet
            </p>
            <p className="text-xs text-gray-500 max-w-xs mb-5">
                Share memberships and packages with your family and friends by adding
                them here.
            </p>
            <button
                onClick={onAdd}
                className="px-4 py-2 text-sm font-medium text-white bg-green-700 rounded hover:bg-green-800 transition-colors focus:outline-none focus:ring-2 focus:ring-green-500"
            >
                Add Family &amp; Friends
            </button>
        </div>
    );
}

export default FamilyFriendsPage;