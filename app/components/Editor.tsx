"use client";
import React, { useEffect, useMemo, useState } from "react";
import CodeMirror from "@uiw/react-codemirror";
import { javascript } from "@codemirror/lang-javascript";
import { python } from "@codemirror/lang-python";
// add java

import { useSocket } from "../hooks/useSocket";

// Server URL
// const SERVER_URL = "http://192.168.100.12:4000";
const SERVER_URL = "https://peer.broddiescollection.com/";

// Cursor type
type CursorPosition = {
  x: number;
  y: number;
};

// State from server when joining a room
// interface RoomState {
//   code?: string;
//   language?: string;
//   users?: number;
// }

// Props
interface EditorProps {
  roomId: string;
}

export default function Editor({ roomId }: EditorProps) {
  const socketRef = useSocket(SERVER_URL);

  const [code, setCode] = useState<string>("");
  const [language, setLanguage] = useState<"javascript" | "python">(
    "javascript"
  );
  const [users, setUsers] = useState<number>(1);
  const [cursors, setCursors] = useState<Record<string, CursorPosition>>({});

  // Switch language extensions dynamically
  const extensions = useMemo(() => {
    return language === "python" ? [python()] : [javascript()];
  }, [language]);

  // Join room & listen for server events
  // useEffect(() => {
  //   const socket = socketRef.current;
  //   if (!socket) return;

  //   socket.emit("room:join", { roomId, username: "guest" });

  //   socket.on("room:state", ({ code, language, users }: RoomState) => {
  //     setCode(code || "");
  //     setLanguage((language as "javascript" | "python") || "javascript");
  //     setUsers(users || 1);
  //   });

  //   socket.on("mouse-update", ({ id, pos }: { id: string; pos: CursorPosition }) => {
  //     setCursors((prev) => ({ ...prev, [id]: pos }));
  //   });

  //   socket.on("presence:update", ({ users }: { users: number }) => setUsers(users));

  //   socket.on("code:remote", ({ code }: { code: string }) => setCode(code));

  //   socket.on("lang:remote", ({ language }: { language: "javascript" | "python" }) =>
  //     setLanguage(language)
  //   );

  //   return () => {
  //     socket.off("room:state");
  //     socket.off("mouse-update");
  //     socket.off("presence:update");
  //     socket.off("code:remote");
  //     socket.off("lang:remote");
  //   };
  // }, [roomId, socketRef]);
  useEffect(() => {
    const socket = socketRef.current;
    if (!socket) return;

    socket.emit("room:join", { roomId, username: "guest" });

    socket.on("room:state", ({ code, language, users }) => {
      setCode(code || "");
      setLanguage(language || "javascript");
      setUsers(users || 1);
    });

    socket.on("mouse-update", ({ id, pos }) => {
      setCursors((prev) => ({ ...prev, [id]: pos }));
    });

    socket.on("presence:update", ({ users }) => setUsers(users));
    socket.on("code:remote", ({ code }) => setCode(code));
    socket.on("lang:remote", ({ language }) => setLanguage(language));

    return () => {
      socket.off("room:state");
      socket.off("mouse-update");
      socket.off("presence:update");
      socket.off("code:remote");
      socket.off("lang:remote");
    };
  }, [roomId, socketRef]);

  // Debounce sending code updates
  useEffect(() => {
    const socket = socketRef.current;
    if (!socket) return;
    const tid = setTimeout(() => {
      socket.emit("code:update", { roomId, code });
    }, 150);
    return () => clearTimeout(tid);
  }, [code, roomId, socketRef]);

  // Language change handler
  const changeLang = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const lang = e.target.value as "javascript" | "python";
    setLanguage(lang);
    socketRef.current?.emit("lang:update", { roomId, language: lang });
  };

  return (
    <div
      className="bg-black text-white w-full "
      style={{ position: "relative" }}
    >
      <div className="toolbar w-full sm:px-16 px-6">
        <label>
          Language:&nbsp;
          <select value={language} onChange={changeLang}>
            <option value="javascript">JavaScript</option>
            <option value="python">Python</option>
          </select>
        </label>
        <div className="presence">{users} online</div>
      </div>

      <CodeMirror
        value={code}
        height="100vh"
        theme="dark"
        extensions={extensions}
        onChange={(val) => setCode(val)}
        basicSetup={{ lineNumbers: true, highlightActiveLine: true }}
        className="bg-black h-full w-full"
      />

      {Object.entries(cursors).map(([id, pos]) => (
        <div
          key={id}
          style={{
            position: "absolute",
            top: pos.y,
            left: pos.x,
            transform: "translate(-50%, -50%)",
            width: "12px",
            height: "12px",
            borderRadius: "50%",
            background: "red",
            pointerEvents: "none",
          }}
        />
      ))}
    </div>
  );
}
