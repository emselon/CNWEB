"use client";

import { useState, useEffect } from "react";
import styles from "./admin.module.css";
import "@fortawesome/fontawesome-free/css/all.min.css";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div style={{ display: "flex", width: "100%" }}>
      {children}
    </div>
  );
}