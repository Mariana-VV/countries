import "./App.scss";
import { Header } from "./modules/Header/Header";
import { Outlet } from "react-router-dom";

export default function App() {
  return (
    <>
      <Header />

      <Outlet />
    </>
  );
}
