import React, { useEffect, useState, useRef } from "react";
import "./EditorPage.css";
import Client from "./clients";
import Editor from "./Editor";
import { initSocket } from "../socket";
import { toast } from "react-hot-toast";
import { Navigate, useNavigate, useLocation, useParams } from "react-router-dom";

function EditorPage() {
  const [clients, setClient] = useState([]);
  const [socket, setSocket] = useState(null);
  const socketRef = useRef(null);
  const codeRef = useRef(null);
  const location = useLocation();
  const { roomId } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    const init = async () => {
      const s = await initSocket();
      socketRef.current = s;
      setSocket(s);

      const handleError = (e) => {
        console.log("socket error=>", e);
        toast.error("Socket connection failed");
        navigate("/");
      };

      s.on("connect_error", handleError);
      s.on("connect_failed", handleError);

      s.emit("join", {
        roomId,
        username: location.state?.username,
      });

      s.on("joined", ({ clients, username, socketId }) => {
        if (username !== location.state?.username) {
          toast.success(`${username} joined`);
          s.emit("sync-code", {
            code: codeRef.current,
            socketId,
          });
        }
        setClient(clients);
      });

      s.on("disconnected", ({ socketId, username }) => {
        toast.success(`${username} left`);
        setClient((prev) => {
          return prev.filter((client) => client.socketId !== socketId);
        });
      });
    };

    init();

    return () => {
      socketRef.current?.disconnect();
      socketRef.current?.off("joined");
      socketRef.current?.off("disconnected");
    };
  }, []);

  if (!location.state) {
    return <Navigate to="/" />;
  }

  const copyRoomId = async () => {
    try {
      await navigator.clipboard.writeText(roomId);
      toast.success("Room ID is copied");
    } catch (error) {
      toast.error("Unable to copy Room ID");
    }
  };

  const leaveRoom = () => {
    navigate("/");
  };

  return (
    <div className="container-fluid vh-100">
      <div className="row h-100">
        <div
          className="col-md-2 bg-dark text-light d-flex flex-column align-items-center h-100 px-0"
          style={{ boxShadow: "2px 0px 4px rgba(0, 0, 0, 0.1)" }}
        >
          <div className="logo-wrapper">
            <div className="logo-container">
              <img src="/images/codeSync.png" alt="CodeSync" />
            </div>
          </div>

          {/* client list container */}
          <div className="d-flex flex-column w-100 mt-4 px-3 overflow-auto">
            <span className="text-secondary small mb-3">Connected Members</span>
            {clients.map((client) => (
              <Client key={client.socketId} username={client.username} />
            ))}
          </div>

          {/* buttons */}
          <div className="mt-auto w-100 px-3">
            <hr />
            <button onClick={copyRoomId} className="btn btn-success w-100">
              Copy Room Id
            </button>
            <button onClick={leaveRoom} className="btn btn-danger mt-2 mb-3 w-100">
              Leave Room
            </button>
          </div>
        </div>

        {/* editor */}
        <div className="col-md-10 text-light d-flex flex-column h-100 px-0">
          <Editor
            socket={socket}
            roomId={roomId}
            onCodeChange={(code) => {
              codeRef.current = code;
            }}
          />
        </div>
      </div>
    </div>
  );
}

export default EditorPage;