import React, { useState } from "react";
import { Sandpack } from "@codesandbox/sandpack-react";
import "./CipherStudio.css";

export default function CipherStudio() {
  const [files, setFiles] = useState({
    "/App.js": {
      code: `export default function App() { 
  return <h1>Hello CipherStudio!</h1>; 
}`,
    },
    "/index.js": {
      code: `import ReactDOM from "react-dom/client";
import App from "./App";

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<App />);`,
    },
  });

  const [theme, setTheme] = useState("light"); // 🌗 for theme switch

  // File operations
  function createFile() {
    const name = prompt("Enter file name (e.g. /NewFile.js):");
    if (!name) return;
    if (files[name]) return alert("File already exists!");
    setFiles({ ...files, [name]: { code: `// ${name}\n` } });
  }

  function deleteFile() {
    const name = prompt("Enter file name to delete:");
    if (!name || !files[name]) return alert("File not found!");
    const updated = { ...files };
    delete updated[name];
    setFiles(updated);
  }

  function renameFile() {
    const oldName = prompt("Enter current file name:");
    const newName = prompt("Enter new file name:");
    if (!oldName || !newName || !files[oldName]) return;
    const updated = { ...files };
    updated[newName] = { ...updated[oldName] };
    delete updated[oldName];
    setFiles(updated);
  }

  // 🌗 Toggle theme
  const toggleTheme = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };

  return (
    <div className="cipherstudio-container">
      {/* Sidebar */}
      <div className="sidebar">
        <h3>Files</h3>
        {Object.keys(files).map((f) => (
          <div key={f} className="file-item">
            {f}
          </div>
        ))}

        <div className="buttons">
          <button onClick={createFile}> New File</button>
          <button onClick={deleteFile}> Delete</button>
          <button onClick={renameFile}> Rename</button>
        </div>

        {/* 🌗 Theme switch button */}
        <div style={{ marginTop: "20px" }}>
          <button onClick={toggleTheme}>
            {theme === "light" ? "🌙 Dark Mode" : "☀️ Light Mode"}
          </button>
        </div>
      </div>

      {/* Editor + Preview */}
      <div className="editor-area">
        <Sandpack
          template="react"
          theme={theme} // ✅ Use dynamic theme
          files={files}
          options={{
            showTabs: true,
            showNavigator: true,
            showLineNumbers: true,
          }}
        />
      </div>
    </div>
  );
}
