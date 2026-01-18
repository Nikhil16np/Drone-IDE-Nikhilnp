import { useState } from "react";
import { useNavigate } from "react-router-dom";

import { Sidebar } from "../components/Sidebar";
import MonacoEditor from "../components/MonacoEditor";
import CodeTopBar from "../components/CodeTopBar";
import { generateCode } from "../services/codeGenerator";

import "../styles/editor.css";

export default function CodeViewScreen() {
  const navigate = useNavigate();
  const [language, setLanguage] = useState<"cpp" | "python">("cpp");

  const code = generateCode(language);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(code);
  };

  const handleDownload = () => {
    const blob = new Blob([code], { type: "text/plain" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download =
      language === "cpp" ? "drone_code.cpp" : "drone_code.py";
    link.click();
    URL.revokeObjectURL(link.href);
  };

  return (
    <div className="flex h-screen w-screen overflow-hidden">
      {/* Sidebar */}
      <Sidebar />

      {/* Main area */}
      <div className="flex flex-col flex-1 overflow-hidden">
        {/* Top bar */}
        <CodeTopBar
          language={language}
          onLanguageChange={setLanguage}
          onCopy={handleCopy}
          onDownload={handleDownload}
          onBack={() => navigate("/workspace")}
        />

        {/* Editor */}
        <div className="editor-wrapper">
          <div className="monaco-container">
            <MonacoEditor code={code} language={language} />
          </div>
        </div>
      </div>
    </div>
  );
}
