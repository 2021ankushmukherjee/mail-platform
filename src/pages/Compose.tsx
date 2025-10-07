import React, { useState } from "react";

export const Compose: React.FC = () => {
  const [to, setTo] = useState("");
  const [subject, setSubject] = useState("");
  const [body, setBody] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert(`Sending mail to ${to} with subject "${subject}"`);
    // TODO: Add send mail logic
  };

  const isFormValid = to.trim() !== "" && subject.trim() !== "" && body.trim() !== "";

  return (
    <div className="flex justify-center items-center bg-gray-50 min-h-screen px-4 py-8">
      {/* On lg screens and above, take full height and width */}
      <div className="flex flex-col w-full h-full max-w-4xl bg-white rounded-lg shadow-md p-8 sm:p-12 lg: rounded-none lg:max-w-none lg:w-full lg:h-full lg:p-16">
        <h1 className="text-3xl font-semibold text-gray-900 mb-8">Compose Mail</h1>
        <form className="flex flex-col space-y-6 flex-1 overflow-auto" onSubmit={handleSubmit} noValidate>
          {/* To */}
          <div>
            <label htmlFor="to" className="block text-sm font-medium text-gray-700 mb-2">
              To
            </label>
            <input
              id="to"
              type="email"
              required
              value={to}
              onChange={(e) => setTo(e.target.value)}
              placeholder="recipient@example.com"
              className="block w-full rounded-md border border-gray-300 px-4 py-3 text-base placeholder-gray-400 shadow-sm
                focus:border-blue-500 focus:ring-2 focus:ring-blue-400 focus:outline-none transition duration-200"
            />
          </div>

          {/* Subject */}
          <div>
            <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-2">
              Subject
            </label>
            <input
              id="subject"
              type="text"
              required
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              placeholder="Subject"
              className="block w-full rounded-md border border-gray-300 px-4 py-3 text-base placeholder-gray-400 shadow-sm
                focus:border-blue-500 focus:ring-2 focus:ring-blue-400 focus:outline-none transition duration-200"
            />
          </div>

          {/* Body */}
          <div className="flex flex-col flex-1 min-h-[180px]">
            <label htmlFor="body" className="block text-sm font-medium text-gray-700 mb-2">
              Body
            </label>
            <textarea
              id="body"
              required
              value={body}
              onChange={(e) => setBody(e.target.value)}
              placeholder="Write your message here"
              className="flex-grow resize-y rounded-md border border-gray-300 px-4 py-3 text-base placeholder-gray-400 shadow-sm
                focus:border-blue-500 focus:ring-2 focus:ring-blue-400 focus:outline-none transition duration-200 min-h-[180px]"
            />
          </div>

          {/* Submit */}
          <div>
            <button
              type="submit"
              disabled={!isFormValid}
              className={`w-full py-3 rounded-md text-white font-semibold text-lg transition duration-300 ${
                isFormValid
                  ? "bg-blue-600 hover:bg-blue-700 focus:ring-4 focus:ring-blue-300 cursor-pointer"
                  : "bg-gray-400 cursor-not-allowed"
              }`}
            >
              Send
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};