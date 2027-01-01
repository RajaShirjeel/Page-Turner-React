import { Outlet } from "react-router";

export default function AppLayout() {
  return (
    <div>
      <h1 className="text-red-400">Page Turner</h1>
      <Outlet />
    </div>
  );
}
