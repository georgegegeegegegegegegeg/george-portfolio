import { useEffect, useState } from "react";
import Home from "./pages/Home";
import LoadingScreen from "./components/ui/LoadingScreen";
import { Toaster } from "react-hot-toast";
function App() {

  
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2500);

    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return <LoadingScreen />;
  }

  return (
    <>
      <Toaster
        position="top-right"
        toastOptions={{
          style: {
            background: "#0f172a",
            color: "#fff",
            border: "1px solid #22d3ee",
          },
        }}
      />

      <Home />
    </>
  );
}

export default App;