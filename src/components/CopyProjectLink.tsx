"use client";

import { useState } from "react";

export function CopyProjectLink() {
  const [message, setMessage] = useState("");

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setMessage("Link copied");
    } catch {
      setMessage("Copy the link from your address bar.");
    }
  }

  return (
    <div className="project-share">
      <button type="button" onClick={copyLink}>Copy project link</button>
      <span role="status">{message}</span>
    </div>
  );
}
