"use client";

import { useEffect, useState } from "react";
import { CursorEffect } from "./CursorEffect";
import { Navbar } from "./Navbar";

export function NavbarMountGate() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return null;
  }

  return (
    <>
      <Navbar />
      <CursorEffect />
    </>
  );
}
