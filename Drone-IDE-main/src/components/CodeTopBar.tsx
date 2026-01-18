import {
  FaCopy,
  FaDownload,
  FaArrowLeft,
} from "react-icons/fa";

interface CodeTopBarProps {
  language: "cpp" | "python";
  onLanguageChange: (lang: "cpp" | "python") => void;
  onCopy: () => void;
  onDownload: () => void;
  onBack: () => void;
}

export default function CodeTopBar({
  language,
  onLanguageChange,
  onCopy,
  onDownload,
  onBack,
}: CodeTopBarProps) {
  return (
    <div className="code-top-bar">
      {/* LEFT SECTION */}
      <div className="code-top-bar-left">
        <h2>Generated Code Preview</h2>

        <div className="code-top-bar-actions">
          <button className="code-btn" onClick={onCopy}>
            <FaCopy />
            Copy Code
          </button>

          <button className="code-btn" onClick={onDownload}>
            <FaDownload />
            Download Code
          </button>

          <button className="code-btn" onClick={onBack}>
            <FaArrowLeft />
            Back to Blocks
          </button>
        </div>
      </div>

      {/* RIGHT SECTION */}
      <div className="code-top-bar-actions">
        <button
          className={`code-btn ${language === "cpp" ? "active" : ""}`}
          onClick={() => onLanguageChange("cpp")}
        >
          C++ View
        </button>

        <button
          className={`code-btn ${language === "python" ? "active" : ""}`}
          onClick={() => onLanguageChange("python")}
        >
          Python View
        </button>
      </div>
    </div>
  );
}
