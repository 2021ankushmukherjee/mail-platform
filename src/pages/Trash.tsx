import React, { useEffect, useState } from "react";
import { IMail } from "../types/mail";
import { fetchMailsByFolder } from "../services/mailService";
import { MailList } from "../components/MailList/MailList";
import { MailDetail } from "../components/MailDetails/MailDetails";

export const Trash: React.FC = () => {
  const [mails, setMails] = useState<IMail[]>([]);
  const [filteredMails, setFilteredMails] = useState<IMail[]>([]);
  const [loading, setLoading] = useState(false);
  const [selectedMailId, setSelectedMailId] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    setLoading(true);
    fetchMailsByFolder("trash").then((data) => {
      setMails(data);
      setFilteredMails(data);
      setLoading(false);
    });
  }, []);

  const handleSelect = (mail: IMail) => {
    setSelectedMailId(mail.id);
  };

  const selectedMail = mails.find((mail) => mail.id === selectedMailId) || null;

  // Update filtered mails when searchTerm or mails change
  useEffect(() => {
    if (!searchTerm) {
      setFilteredMails(mails);
      return;
    }
    const lowerSearch = searchTerm.toLowerCase();

    setFilteredMails(
      mails.filter(
        (mail) =>
          (mail.subject?.toLowerCase().includes(lowerSearch) ?? false) ||
          mail.sender.name.toLowerCase().includes(lowerSearch) ||
          mail.sender.email.toLowerCase().includes(lowerSearch)
      )
    );
  }, [searchTerm, mails]);

  return (
    <div className="flex flex-col h-full md:h-[calc(100vh-120px)]">
      <h1 className="text-2xl font-bold mb-4 px-4">Trash</h1>
      <div className="flex flex-1 border rounded-lg shadow-md overflow-hidden bg-white">
        {/* Left pane: search + mail list */}
        <div className="flex flex-col w-full max-w-md border-r border-gray-300">
          {/* Search input */}
          <div className="p-4 border-b border-gray-200">
            <input
              type="search"
              placeholder="Search trash mails"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full rounded-md border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
              aria-label="Search trash mails"
            />
          </div>

          {/* Loading, empty, or mail list */}
          {loading ? (
            <div className="flex-grow flex items-center justify-center text-gray-500">
              Loading mails...
            </div>
          ) : filteredMails.length === 0 ? (
            <div className="flex-grow flex items-center justify-center text-gray-500">
              No mails in trash.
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