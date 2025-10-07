// src/components/MailDetail/MailDetail.tsx
import React from "react";
import { IMail } from "../../types/mail";

interface MailDetailProps {
  mail: IMail | null;
}

export const MailDetail: React.FC<MailDetailProps> = ({ mail }) => {
  if (!mail) {
    return (
      <div className="flex items-center justify-center h-full text-gray-400">
        Select an email to read
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full p-6 bg-white rounded-lg shadow-md overflow-auto">
      <h2 className="text-xl font-semibold mb-2 truncate">{mail.subject || "(No Subject)"}</h2>
      <div className="text-sm text-gray-500 mb-4 flex justify-between items-center">
        <div>
          <span className="font-semibold">From:</span> {mail.sender.name} &lt;{mail.sender.email}&gt;
        </div>
        <time className="text-xs text-gray-400">
          {new Date(mail.timestamp).toLocaleString()}
        </time>
      </div>
      <hr className="border-gray-200 mb-4" />
      <div className="whitespace-pre-wrap text-gray-800">{mail.body || "(No Content)"}</div>
    </div>
  );
};