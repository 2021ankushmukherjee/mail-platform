import React from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { IMail } from "../../types/mail";

interface SidebarProps {
  selectedFolder?: IMail["folder"];
  onFolderChange?: (folder: IMail["folder"]) => void;
}

const navLinkClass = "flex items-center px-4 py-2 rounded cursor-pointer text-gray-700 hover:bg-gray-200 hover:text-blue-600";
const activeClass = "bg-blue-100 text-blue-700 font-bold";

const folderToRoute: Record<IMail["folder"], string> = {
  inbox: "/inbox",
  sent: "/sent",
  drafts: "/drafts",
  trash: "/trash",
};

export const Sidebar: React.FC<SidebarProps> = ({ selectedFolder, onFolderChange }) => {
  const navigate = useNavigate();

  const folders: IMail["folder"][] = ["inbox", "sent", "drafts", "trash"];

  return (
    <aside className="w-64 bg-white border-r border-gray-200 flex flex-col">
      <button
        className="m-4 px-4 py-2 bg-blue-600 text-white rounded shadow hover:bg-blue-700 font-semibold"
        onClick={() => navigate("/compose")}
      >
        + Compose
      </button>

      <nav className="flex flex-col space-y-1 px-2">
        {folders.map((folder) => (
          <NavLink
            to={folderToRoute[folder]}
            key={folder}
            className={({ isActive }) =>
              navLinkClass + (isActive ? ` ${activeClass}` : "")
            }
            onClick={() => {
              if (onFolderChange) {
                onFolderChange(folder);
              }
            }}
          >
            {folder.charAt(0).toUpperCase() + folder.slice(1)}
          </NavLink>
        ))}
      </nav>

      <div className="mt-auto p-4 border-t border-gray-200 text-gray-500 text-sm">
        © 2024 YourMail
      </div>
    </aside>
  );
};