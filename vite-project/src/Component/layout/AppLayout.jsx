import React from "react";
import Header from "../ui/navigation/header";
import Footer from "./Footer";

function AppLayout({ children }) {
  return (
    <div className="min-h-screen w-full flex flex-col">
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
}

export default AppLayout;
