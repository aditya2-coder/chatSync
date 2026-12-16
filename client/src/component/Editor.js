import React, { useRef, useEffect } from "react";
import "codemirror/lib/codemirror.css";
import "codemirror/mode/javascript/javascript";
import "codemirror/theme/dracula.css";
import "codemirror/addon/edit/closetag";
import "codemirror/addon/edit/closebrackets";
import CodeMirror from "codemirror";

function Editor({ socket, roomId, onCodeChange }) {
  const editorRef = useRef(null);
  const socketRef = useRef(null);
  socketRef.current = socket;

  useEffect(() => {
    const editor = CodeMirror.fromTextArea(
      document.getElementById("realTimeEditor"),
      {
        mode: { name: "javascript", json: true },
        theme: "dracula",
        autoCloseTags: true,
        autoCloseBrackets: true,
        lineNumbers: true,
      }
    );

    editorRef.current = editor;
    editor.setSize(null, "100%");

    editor.on("change", (instance, changes) => {
      const { origin } = changes;
      const code = instance.getValue();
      onCodeChange(code);
      if (origin !== "setValue" && socketRef.current) {
        socketRef.current.emit("code-change", {
          roomId,
          code,
        });
      }
    });

    return () => {
      editor.toTextArea();
    };
  }, []);

  // Receive real-time code changes from server
  useEffect(() => {
    if (!socket) return;

    const handleCodeChange = ({ code }) => {
      if (
        code !== null &&
        editorRef.current &&
        editorRef.current.getValue() !== code
      ) {
        editorRef.current.setValue(code);
      }
    };

    socket.on("code-change", handleCodeChange);

    return () => {
      socket.off("code-change", handleCodeChange);
    };
  }, [socket]);

  return (
    <div style={{ height: "100%" }}>
      <textarea id="realTimeEditor"></textarea>
    </div>
  );
}

export default Editor;