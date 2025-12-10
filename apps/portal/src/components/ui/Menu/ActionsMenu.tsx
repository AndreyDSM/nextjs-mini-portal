"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import "./actions-menu.css";

interface Option {
  label: string;
  onClick: () => void;
  danger?: boolean;
  icon?: React.ReactNode;
}

interface Props {
  options: Option[];
}

export default function ActionsMenu({ options }: Props) {
  const [open, setOpen] = useState(false);
  const [coords, setCoords] = useState({ top: 0, left: 0 });
  const buttonRef = useRef<HTMLButtonElement>(null);
  const portalRef = useRef<HTMLDivElement | null>(null);

  function toggle() {
    if (!buttonRef.current) return;

    const rect = buttonRef.current.getBoundingClientRect();

    setCoords({
      top: rect.bottom + window.scrollY,
      left: rect.left + window.scrollX - 140 + 32,
    });

    setOpen((prev) => !prev);
  }

  // FECHAR AO CLICAR FORA
  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (!open) return;
      const target = e.target as Node;

      // clique no botão → não fecha
      if (buttonRef.current?.contains(target)) return;

      // clique dentro do menu → não fecha
      if (portalRef.current?.contains(target)) return;

      // clique fora → fecha
      setOpen(false);
    }

    window.addEventListener("click", handleClickOutside);
    return () => window.removeEventListener("click", handleClickOutside);
  }, [open]);

  return (
    <>
      <button ref={buttonRef} className="actions-button" onClick={toggle}>
        ⋮
      </button>

      {open &&
        createPortal(
          <div
            ref={portalRef}
            className="actions-dropdown-portal"
            style={{
              position: "absolute",
              top: coords.top,
              left: coords.left,
              zIndex: 999999,
            }}
          >
            {options.map((opt, i) => (
              <button
                key={i}
                className={opt.danger ? "danger" : ""}
                onClick={() => {
                  setOpen(false); // fecha primeiro
                  setTimeout(() => opt.onClick(), 0); // aciona ação SEM bloquear
                }}
              >
                {opt.icon && <span className="icon">{opt.icon}</span>}
                {opt.label}
              </button>
            ))}
          </div>,
          document.body
        )}
    </>
  );
}
