import "./App.css";
import { Routes, Route } from "react-router-dom";
import PageLayout from "../src/components/layout/PageLayout";
import { ROUTES } from "./components/routes/routes";
import { Toaster } from "sonner";

function App() {
  return (
    <PageLayout>
      <Toaster position="bottom-right" />
      <Routes>
        {ROUTES.map((route) => (
          <Route key={route.path} path={route.path} element={route.element} />
        ))}
      </Routes>
    </PageLayout>
  );
}

export default App;
