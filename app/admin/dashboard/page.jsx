"use client";

import React, { useEffect, useState } from "react";
import toast, { Toaster } from "react-hot-toast";
import { useRouter } from "next/navigation";

export default function AdminDashboard() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [terminalText, setTerminalText] = useState("");
  const router = useRouter();

  useEffect(() => {
    const isAdmin = localStorage.getItem("isAdmin");
    if (!isAdmin) {
      router.push("/admin");
      return;
    }

    const fetchUsers = async () => {
      try {
        const res = await fetch("/api/users");
        const data = await res.json();
        if (!res.ok) throw new Error(data.error);
        setUsers(data.users);
        simulateTerminalOutput(data.users.length);
      } catch (err) {
        toast.error(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, [router]);

  const simulateTerminalOutput = (userCount) => {
    const messages = [
      "> INITIATING SYSTEM SCAN...",
      "> CONNECTING TO DATABASE...",
      "> AUTHENTICATING ADMIN CREDENTIALS...",
      `> RETRIEVING USER RECORDS... [${userCount} FOUND]`,
      "> SYSTEM STATUS: SECURE",
      "> READY FOR ADMIN COMMANDS",
    ];

    let currentText = "";
    let messageIndex = 0;
    let charIndex = 0;

    const typeWriter = () => {
      if (messageIndex < messages.length) {
        if (charIndex < messages[messageIndex].length) {
          currentText += messages[messageIndex].charAt(charIndex);
          setTerminalText(currentText);
          charIndex++;
          setTimeout(typeWriter, 50);
        } else {
          currentText += "\n";
          messageIndex++;
          charIndex = 0;
          setTimeout(typeWriter, 200);
        }
      }
    };

    typeWriter();
  };

  const handleLogout = () => {
    localStorage.removeItem("isAdmin");
    router.push("/admin");
  };

  const handleUserAction = (action, username) => {
    const actions = {
      view: `> ACCESSING USER PROFILE: ${username}`,
      modify: `> MODIFYING USER: ${username}`,
      delete: `> DELETING USER: ${username}`,
    };
    setTerminalText((prev) => prev + `\n${actions[action]}`);
  };

  return (
    <div className="min-h-screen bg-black text-green-400 font-mono p-4 sm:p-8 relative overflow-hidden">
      {/* Background Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(0,255,0,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(0,255,0,0.03)_1px,transparent_1px)] bg-[size:3rem_3rem] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_50%,black,transparent)]"></div>

      {/* Toast */}
      <Toaster
        position="top-center"
        toastOptions={{
          className: "bg-black border border-green-500 text-green-400 font-mono",
        }}
      />

      {/* Header */}
      <div className="relative z-10 flex flex-col sm:flex-row sm:justify-between sm:items-center mb-6 sm:mb-8 p-4 border border-green-500 bg-black/80 backdrop-blur-sm rounded-lg shadow-lg shadow-green-500/20 space-y-3 sm:space-y-0">
        <div className="flex flex-wrap items-center space-x-3">
          <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
          <h1 className="text-lg sm:text-2xl font-bold text-green-400 glow text-center sm:text-left">
            ROOT_ACCESS // ADMIN_DASHBOARD
          </h1>
        </div>
        <button
          onClick={handleLogout}
          className="px-4 py-2 sm:px-6 border border-red-500 text-red-400 hover:bg-red-500/20 hover:text-red-300 transition-all duration-300 rounded-lg font-bold tracking-wider glow-red w-full sm:w-auto text-center"
        >
          [ TERMINATE_SESSION ]
        </button>
      </div>

      {/* Responsive Layout */}
      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Terminal Panel */}
        <div className="lg:col-span-1">
          <div className="border border-green-500 bg-black/90 rounded-lg p-4 h-80 sm:h-96 overflow-hidden">
            <div className="flex items-center space-x-2 mb-3">
              <div className="w-3 h-3 bg-red-500 rounded-full"></div>
              <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
              <div className="w-3 h-3 bg-green-500 rounded-full"></div>
              <span className="text-green-400 text-xs sm:text-sm">
                SYSTEM_TERMINAL
              </span>
            </div>
            <div className="font-mono text-xs leading-relaxed h-64 sm:h-72 overflow-y-auto terminal-scroll">
              <pre className="whitespace-pre-wrap">
                {terminalText}
                <span className="animate-blink">_</span>
              </pre>
            </div>
          </div>

          {/* Stats */}
          <div className="border border-green-500 bg-black/90 rounded-lg p-4 mt-4">
            <h3 className="text-green-400 mb-3 font-bold text-sm sm:text-base">
              SYSTEM_STATS
            </h3>
            <div className="grid grid-cols-2 gap-3 text-xs sm:text-sm">
              <div className="border border-green-500/50 p-2 rounded text-center">
                <div className="text-green-300">TOTAL_USERS</div>
                <div className="text-green-400 font-bold text-lg">
                  {users.length}
                </div>
              </div>
              <div className="border border-green-500/50 p-2 rounded text-center">
                <div className="text-green-300">ACTIVE_SESSIONS</div>
                <div className="text-green-400 font-bold text-lg">
                  {Math.floor(users.length * 0.3)}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Main User Table */}
        <div className="lg:col-span-2">
          <div className="border border-green-500 bg-black/90 rounded-lg p-4 sm:p-6">
            <div className="flex flex-col sm:flex-row justify-between items-center mb-4 sm:mb-6 gap-2">
              <h2 className="text-lg sm:text-xl font-bold text-green-400 glow">
                USER_DATABASE
              </h2>
              <div className="flex space-x-2">
                <button className="px-3 py-1 border border-green-500 text-green-400 hover:bg-green-500/20 text-xs rounded">
                  EXPORT_DATA
                </button>
                <button className="px-3 py-1 border border-blue-500 text-blue-400 hover:bg-blue-500/20 text-xs rounded">
                  REFRESH
                </button>
              </div>
            </div>

            {loading ? (
              <div className="text-center py-10">
                <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-green-500"></div>
                <p className="mt-2 text-green-400 text-sm">
                  DECRYPTING_USER_DATA...
                </p>
              </div>
            ) : users.length === 0 ? (
              <div className="text-center py-8 border border-green-500/30 rounded">
                <p className="text-green-400">NO_USER_RECORDS_FOUND</p>
                <p className="text-green-500/70 text-xs mt-2">
                  DATABASE_EMPTY
                </p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-xs sm:text-sm border-collapse">
                  <thead>
                    <tr className="bg-green-500/10 text-green-400 border-b border-green-500/30">
                      <th className="py-2 px-2 sm:px-4 text-left">#</th>
                      <th className="py-2 px-2 sm:px-4 text-left">USERNAME</th>
                      <th className="py-2 px-2 sm:px-4 text-left">PASSWORD</th>
                      <th className="py-2 px-2 sm:px-4 text-left">CREATED_AT</th>
                      <th className="py-2 px-2 sm:px-4 text-left">ACTIONS</th>
                    </tr>
                  </thead>
                  <tbody>
                    {users.map((user, idx) => (
                      <tr
                        key={user._id}
                        className="border-b border-green-500/10 hover:bg-green-500/5 transition-colors"
                      >
                        <td className="py-2 px-2 sm:px-4 text-green-300 font-mono">
                          #{String(idx + 1).padStart(3, "0")}
                        </td>
                        <td className="py-2 px-2 sm:px-4 text-green-400 font-mono break-all">
                          {user.username}
                        </td>
                        <td className="py-2 px-2 sm:px-4 text-green-500/70 font-mono break-all">
                          {user.password.length > 12
                            ? `${user.password.slice(0, 12)}...`
                            : user.password}
                        </td>
                        <td className="py-2 px-2 sm:px-4 text-green-500/70 text-xs font-mono">
                          {new Date(user.createdAt).toLocaleString()}
                        </td>
                        <td className="py-2 px-2 sm:px-4">
                          <div className="flex flex-wrap gap-1">
                            <button
                              onClick={() => handleUserAction("view", user.username)}
                              className="px-2 py-1 border border-blue-500 text-blue-400 hover:bg-blue-500/20 text-xs rounded"
                            >
                              VIEW
                            </button>
                            <button
                              onClick={() => handleUserAction("modify", user.username)}
                              className="px-2 py-1 border border-yellow-500 text-yellow-400 hover:bg-yellow-500/20 text-xs rounded"
                            >
                              EDIT
                            </button>
                            <button
                              onClick={() => handleUserAction("delete", user.username)}
                              className="px-2 py-1 border border-red-500 text-red-400 hover:bg-red-500/20 text-xs rounded"
                            >
                              DELETE
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </div>

      <style jsx global>{`
        @keyframes blink {
          0%, 100% {
            opacity: 1;
          }
          50% {
            opacity: 0;
          }
        }
        .animate-blink {
          animation: blink 1s infinite;
        }
        .glow {
          text-shadow: 0 0 10px rgba(0, 255, 0, 0.7);
        }
        .glow-red {
          text-shadow: 0 0 10px rgba(255, 0, 0, 0.7);
        }
        .terminal-scroll::-webkit-scrollbar {
          width: 6px;
        }
        .terminal-scroll::-webkit-scrollbar-thumb {
          background: rgba(0, 255, 0, 0.3);
          border-radius: 3px;
        }
      `}</style>
    </div>
  );
}
