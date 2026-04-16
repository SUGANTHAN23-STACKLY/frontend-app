import { createContext, useState } from "react";

export const AppContext = createContext();

function AppProvider({ children }) {
  // Global User State
  const [user, setUser] = useState(null);

  // Theme Setting
  const [darkMode, setDarkMode] = useState(false);

  // API State
  const [loading, setLoading] = useState(false);
  const [apiMessage, setApiMessage] = useState("");

  return (
    <AppContext.Provider
      value={{
        user,
        setUser,

        darkMode,
        setDarkMode,

        loading,
        setLoading,

        apiMessage,
        setApiMessage
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export default AppProvider;