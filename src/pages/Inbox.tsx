import React, { useEffect, useState } from "react";
import { IMail } from "../types/mail";
import { fetchMailsByFolder } from "../services/mailService";
import { MailList } from "../components/MailList/MailList";
import { MailDetail } from "../components/MailDetails/MailDetails";

export const Inbox: React.FC = () => {
    const [mails, setMails] = useState<IMail[]>([]);
    const [filteredMails, setFilteredMails] = useState<IMail[]>([]);
    const [loading, setLoading] = useState(false);
    const [selectedMailId, setSelectedMailId] = useState<string | null>(null);
    const [searchTerm, setSearchTerm] = useState("");

    useEffect(() => {
        setLoading(true);
        fetchMailsByFolder("inbox").then((data) => {
            setMails(data);
            setFilteredMails(data);
            setLoading(false);
        });
    }, []);

    const handleSelect = (mail: IMail) => {
        setSelectedMailId(mail.id);
    };

    const selectedMail = mails.find((m) => m.id === selectedMailId) || null;

    // Filter mails when searchTerm changes
    useEffect(() => {
        if (!searchTerm) {
            setFilteredMails(mails);
            return;
        }
        const lowerTerm = searchTerm.toLowerCase();
        setFilteredMails(
            mails.filter(
                (m) =>
                    (m.subject?.toLowerCase().includes(lowerTerm) ?? false) ||
                    m.sender.name.toLowerCase().includes(lowerTerm) ||
                    m.sender.email.toLowerCase().includes(lowerTerm)
            )
        );
    }, [searchTerm, mails]);

    return (
        <div className="flex flex-col h-full md:h-[calc(100vh-120px)]">
            <h1 className="text-2xl font-bold mb-4 px-4">Inbox</h1>
            <div className="flex flex-1 border rounded-lg shadow-md overflow-hidden bg-white">
                {/* Left pane: search + mail list */}
                <div className="flex flex-col w-full max-w-md border-r border-gray-300">
                    <div className="p-4 border-b border-gray-200">
                        <input
                            type="search"
                            placeholder="Search mail"
                            className="w-full rounded-md border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            aria-label="Search mails"
                        />
                    </div>
                    {loading ? (
                        <div className="flex-grow flex items-center justify-center text-gray-500">
                            Loading mails...
                        </div>
                    ) : filteredMails.length === 0 ? (
                        <div className="flex-grow flex items-center justify-center text-gray-500">
                            No mails found.
                        </div>
                    ) : (
                        <MailList
                            mails={filteredMails}
                            selectedMailId={selectedMailId}
                            onSelect={handleSelect}
                        />
                    )}
                </div>

                {/* Right pane: mail detail */}
                <div className="flex-1 min-w-0">
                    <MailDetail mail={selectedMail} />
                </div>
            </div>
        </div>
    );
};