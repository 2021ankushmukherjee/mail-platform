// src/App.tsx
import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation, useNavigate } from "react-router-dom";
import { Layout } from "./components/Layout/Layout";
import { Inbox } from "./pages/Inbox";
import { Sent } from "./pages/Sent";
import { Compose } from "./pages/Compose";
import { IMail } from "./types/mail";
import { Draft } from "./pages/Draft";
import { Trash } from "./pages/Trash";

const folderRoutes: Record<IMail["folder"], string> = {
  inbox: "/inbox",
  sent: "/sent",
  drafts: "/drafts",
  trash: "/trash",
};

const getFolderFromPath = (pathname: string): IMail["folder"] => {
  if (pathname.startsWith("/inbox")) return "inbox";
  if (pathname.startsWith("/sent")) return "sent";
  if (pathname.startsWith("/drafts")) return "drafts";
  if (pathname.startsWith("/trash")) return "trash";
  return "inbox"; // default
};

const AppWrapper: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const selectedFolder = getFolderFromPath(location.pathname);

  const handleFolderChange = (folder: IMail["folder"]) => {
    const targetPath = folderRoutes[folder];
    if (location.pathname !== targetPath) {
      navigate(targetPath);
    }
  };

  return (
    <Layout selectedFolder={selectedFolder} onFolderChange={handleFolderChange}>
      <Routes>
        <Route path="/inbox" element={<Inbox />} />
        <Route path="/sent" element={<Sent />} />
        <Route path="/drafts" element={<Draft />} />
        <Route path="/trash" element={<Trash />} />
        <Route path="/compose" element={<Compose />} />
        <Route path="*" element={<Navigate to="/inbox" replace />} />
      </Routes>
    </Layout>
  );
};

const App: React.FC = () => {
  return (
    <Router>
      <AppWrapper />
    </Router>
  );
};

export default App;