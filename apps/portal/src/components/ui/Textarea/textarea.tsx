"use client";

import React from "react";
import "./textarea.css";

type TextareaProps = {
  label?: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void;
  placeholder?: string;
  rows?: number;
};

export function Textarea({
  label,
  value,
  onChange,
  placeholder,
  rows = 4,
}: TextareaProps) {
  return (
    <div className="textarea-wrapper">
      {label && <label className="textarea-label">{label}</label>}

      <textarea
        className="textarea-input"
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        rows={rows}
      />
    </div>
  );
}
