import { Route, Routes } from "react-router-dom";
import MainLayout from "@/layouts/MainLayout";
import routes from "@/routes/routes";

export default function App() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        {routes.map(({ path, element }) => (
          <Route key={path} path={path} element={element} />
        ))}
      </Route>
    </Routes>
  );
}
