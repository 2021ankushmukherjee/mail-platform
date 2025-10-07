import React from "react";
import { IMail } from "../../types/mail";

interface MailListProps {
    mails: IMail[];
    selectedMailId: string | null;
    onSelect: (mail: IMail) => void;
}

export const MailList: React.FC<MailListProps> = ({ mails, selectedMailId, onSelect }) => {
    if (!mails.length) {
        return <p className="p-4 text-center text-gray-500">No mails found.</p>;
    }

    return (
        <ul className="overflow-y-auto max-h-full">
            {mails.map((mail) => {
                const isSelected = mail.id === selectedMailId;
                const isUnread = !mail.isRead;

                return (
                    <li
                        key={mail.id}
                        onClick={() => onSelect(mail)}
                        className={`cursor-pointer border-l-4 pr-4 mb-1 flex flex-col p-3 hover:bg-blue-50 ${isSelected ? "border-blue-600 bg-blue-100 font-semibold" : "border-transparent bg-white"
                            }`}
                    >
                        <div className="flex justify-between items-center">
                            {/* Subject */}
                            <p
                                className={`relative max-w-xs mb-1 text-base transition-colors duration-200 ${isUnread
                                        ? "font-semibold text-gray-900 before:absolute before:left-0 before:top-1/2 before:-translate-y-1/2 before:h-2 before:w-2 before:rounded-full before:bg-blue-600"
                                        : "font-normal text-gray-700"
                                    } line-clamp-2 pl-4`}
                                title={mail.subject || "(No Subject)"}
                            >
                                {mail.subject || "(No Subject)"}
                            </p>
                            {/* Date */}
                            <time className="text-xs text-gray-400">
                                {new Date(mail.timestamp).toLocaleDateString()}
                            </time>
                        </div>

                        {/* Sender */}
                        <p
                            className={`text-sm truncate max-w-xs ${isUnread ? "text-gray-700" : "text-gray-500"
                                }`}
                        >
                            From: {mail.sender.name} &lt;{mail.sender.email}&gt;
                        </p>
                    </li>
                );
            })}
        </ul>
    );
};