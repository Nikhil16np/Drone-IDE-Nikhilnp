import Editor from "@monaco-editor/react";

interface Props {
  code: string;
  language: "cpp" | "python";
}

export default function MonacoEditor({ code, language }: Props) {
  return (
    <Editor
      height="100%"
      language={language === "cpp" ? "cpp" : "python"}
      value={code}
      theme="vs-light"
      options={{
        fontSize: 14,
        minimap: { enabled: false },
        automaticLayout: true,
        scrollBeyondLastLine: true,
        wordWrap: "off",
      }}
    />
  );
}
