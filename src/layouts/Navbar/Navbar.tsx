"use client";

import { useState } from "react";
import DesktopNav from "./DesktopNav";
import MobileNav from "./MobileNav";

export default function Navbar() {
  const [isLoggedIn, setIsLoggedIn] = useState(true);
  return (
    <header className="sticky top-0 z-10 bg-white">
      <MobileNav
        isLoggedIn={isLoggedIn}
        className="md:hidden"
      />
      <DesktopNav
        isLoggedIn={isLoggedIn}
        className="hidden md:flex"
      />
    </header>
  );
}
