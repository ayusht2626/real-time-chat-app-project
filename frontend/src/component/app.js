import React, { useState } from "react";
import Login from "./components/Login";
import Chat from "./components/Chat";

function App() {
  const [user, setUser] = useState(null);

  return (
    <div className="min-h-screen bg-gray-900 text-white flex items-center justify-center">
      {!user ? (
        <Login onLogin={setUser} />
      ) : (
        <Chat user={user} />
      )}
    </div>
  );
}

export default App;
