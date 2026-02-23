'use client';

import { useState, useRef, useEffect } from 'react';
import { X, Link2, Check, Facebook, Twitter, Mail } from 'lucide-react';
import {createPortal} from "react-dom";
import ModalWrapper from "@/components/modals/ModalWrapper";

const ShareModal = ({ isOpen, onClose, url, title }) => {
    const [copied, setCopied] = useState(false);
    const overlayRef = useRef(null);

    const shareUrl = url || (typeof window !== 'undefined' ? window.location.href : '');
    const shareTitle = title || (typeof document !== 'undefined' ? document.title : '');

    const handleCopy = async () => {
        try {
            await navigator.clipboard.writeText(shareUrl);
        } catch {
            const el = document.createElement('input');
            el.value = shareUrl;
            document.body.appendChild(el);
            el.select();
            document.execCommand('copy');
            document.body.removeChild(el);
        }
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    useEffect(() => {
        if (!isOpen) return;
        const onKey = (e) => { if (e.key === 'Escape') onClose(); };
        window.addEventListener('keydown', onKey);
        return () => window.removeEventListener('keydown', onKey);
    }, [isOpen, onClose]);

    useEffect(() => {
        document.body.style.overflow = isOpen ? 'hidden' : '';
        return () => { document.body.style.overflow = ''; };
    }, [isOpen]);

    if (!isOpen) return null;

    const shareLinks = [
        {
            label: 'Facebook',
            icon: <Facebook className="w-5 h-5" />,
            color: 'bg-[#1877F2] hover:bg-[#166fe5]',
            href: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`,
        },
        {
            label: 'X / Twitter',
            icon: <Twitter className="w-5 h-5" />,
            color: 'bg-black hover:bg-gray-800',
            href: `https://twitter.com/intent/tweet?url=${encodeURIComponent(shareUrl)}&text=${encodeURIComponent(shareTitle)}`,
        },
        {
            label: 'Email',
            icon: <Mail className="w-5 h-5" />,
            color: 'bg-gray-600 hover:bg-gray-700',
            href: `mailto:?subject=${encodeURIComponent(shareTitle)}&body=${encodeURIComponent(shareUrl)}`,
        },
    ];

    return (
        <ModalWrapper
            ref={overlayRef}
            onClick={(e) => { if (e.target === overlayRef.current) onClose(); }}
        >
            <div className="relative bg-white rounded-xl shadow-2xl w-full max-w-md mx-4 p-6">
                <div className="flex items-center justify-between mb-5">
                    <h2 className="text-lg font-bold text-gray-900">Share</h2>
                    <button onClick={onClose} className="p-1.5 rounded-full hover:bg-gray-100 transition text-gray-500">
                        <X className="w-5 h-5" />
                    </button>
                </div>

                <div className="flex gap-3 mb-6">
                    {shareLinks.map((s) => (
                        <a
                            key={s.label}
                            href={s.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={`flex-1 flex flex-col items-center gap-2 py-3 rounded-lg text-white text-xs font-medium transition ${s.color}`}
                        >
                            {s.icon}
                            {s.label}
                        </a>
                    ))}
                </div>

                <p className="text-xs text-gray-500 mb-2 font-medium uppercase tracking-wide">Or copy link</p>
                <div className="flex items-center gap-2 border border-gray-200 rounded-lg px-3 py-2.5 bg-gray-50">
                    <Link2 className="w-4 h-4 text-gray-400 flex-shrink-0" />
                    <span className="text-sm text-gray-600 truncate flex-1">{shareUrl}</span>
                    <button
                        onClick={handleCopy}
                        className={`flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-md transition flex-shrink-0 ${
                            copied ? 'bg-green-100 text-green-700' : 'bg-gray-900 text-white hover:bg-gray-700'
                        }`}
                    >
                        {copied ? <><Check className="w-3.5 h-3.5" /> Copied!</> : 'Copy'}
                    </button>
                </div>
            </div>
        </ModalWrapper>
    );
};

export default ShareModal;