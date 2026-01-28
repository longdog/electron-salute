import { Outlet } from "@tanstack/react-router";
import { Toaster } from "sonner";
import { Header } from "./components/Header";
import { ConfigProvider } from "./features/config/api/useConfig";

function App() {
  return (
    <ConfigProvider>
      <div className="flex h-screen flex-col">
        <Header />
        <main className="flex-1 overflow-y-auto">
          <div className="container mx-auto p-4">
            <Outlet />
          </div>
        </main>
        <Toaster />
      </div>
    </ConfigProvider>
  );
}

export default App;
