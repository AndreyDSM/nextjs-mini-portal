"use client";

import { useEffect, useState } from "react";
import {
  FiMoon,
  FiSun,
  FiPlus,
  FiMinus,
  FiEye,
  FiUnderline,
  FiType,
  FiRefreshCw,
  FiBookOpen,
  FiGrid,
  FiMousePointer
} from "react-icons/fi";

export default function AccessibilityBar() {
  const [fontSize, setFontSize] = useState(16);
  const [contrast, setContrast] = useState(false);
  const [grayscale, setGrayscale] = useState(false);
  const [underline, setUnderline] = useState(false);
  const [spacing, setSpacing] = useState(false);
  const [reading, setReading] = useState(false);
  const [cursorLarge, setCursorLarge] = useState(false);

  useEffect(() => {
    const savedFont = localStorage.getItem("fontSize");
    const savedContrast = localStorage.getItem("contrast");
    const savedGray = localStorage.getItem("grayscale");
    const savedUnderline = localStorage.getItem("underline");
    const savedSpacing = localStorage.getItem("spacing");
    const savedReading = localStorage.getItem("reading");
    const savedCursor = localStorage.getItem("cursorLarge");

    if (savedFont) applyFont(parseInt(savedFont));
    if (savedContrast === "true") toggleClass("high-contrast", true, setContrast);
    if (savedGray === "true") toggleClass("grayscale", true, setGrayscale);
    if (savedUnderline === "true") toggleClass("underline-links", true, setUnderline);
    if (savedSpacing === "true") toggleClass("large-spacing", true, setSpacing);
    if (savedReading === "true") toggleClass("reading-mode", true, setReading);
    if (savedCursor === "true") toggleClass("large-cursor", true, setCursorLarge);
  }, []);

  const applyFont = (size: number) => {
    setFontSize(size);
    document.documentElement.style.fontSize = size + "px";
    localStorage.setItem("fontSize", size.toString());
  };

  const toggleClass = (
    className: string,
    newValue: boolean,
    setter: (value: boolean) => void
  ) => {
    setter(newValue);
    localStorage.setItem(className, newValue.toString());
    document.documentElement.classList.toggle(className, newValue);
  };

  const resetAll = () => {
    applyFont(16);
    [
      "high-contrast",
      "grayscale",
      "underline-links",
      "large-spacing",
      "reading-mode",
      "large-cursor"
    ].forEach(cls => document.documentElement.classList.remove(cls));

    localStorage.clear();

    setContrast(false);
    setGrayscale(false);
    setUnderline(false);
    setSpacing(false);
    setReading(false);
    setCursorLarge(false);
  };

  return (
    <>
      <div className="accessibility-container" role="toolbar" aria-label="Ferramentas de acessibilidade">
        
      <button 
        aria-label="Ativar alto contraste" 
        title="Alto contraste"
        onClick={() => toggleClass("high-contrast", !contrast, setContrast)}
      >
        {contrast ? <FiSun /> : <FiMoon />}
      </button>

      <button 
        aria-label="Diminuir tamanho da fonte" 
        title="Diminuir fonte"
        onClick={() => applyFont(Math.max(12, fontSize - 2))}
      >
        <FiMinus />
      </button>

      <button 
        aria-label="Aumentar tamanho da fonte" 
        title="Aumentar fonte"
        onClick={() => applyFont(fontSize + 2)}
      >
        <FiPlus />
      </button>

      <button 
        aria-label="Ativar tons de cinza"
        title="Tons de cinza"
        onClick={() => toggleClass("grayscale", !grayscale, setGrayscale)}
      >
        <FiGrid />
      </button>

      <button 
        aria-label="Sublinhar todos os links"
        title="Sublinhar links"
        onClick={() => toggleClass("underline-links", !underline, setUnderline)}
      >
        <FiUnderline />
      </button>

      <button 
        aria-label="Aumentar espaçamento dos textos"
        title="Espaçamento do texto"
        onClick={() => toggleClass("large-spacing", !spacing, setSpacing)}
      >
        <FiType />
      </button>

      <button 
        aria-label="Ativar modo leitura"
        title="Modo leitura (remove imagens)"
        onClick={() => toggleClass("reading-mode", !reading, setReading)}
      >
        <FiBookOpen />
      </button>

      <button 
        aria-label="Ativar cursor ampliado"
        title="Cursor ampliado"
        onClick={() => toggleClass("large-cursor", !cursorLarge, setCursorLarge)}
      >
        <FiMousePointer />
      </button>

      <button
        aria-label="Redefinir acessibilidade"
        title="Redefinir acessibilidade"
        onClick={resetAll}
      >
        <FiRefreshCw />
      </button>

      </div>
    </>
  );
}
