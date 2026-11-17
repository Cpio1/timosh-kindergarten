"use client";

import { useEffect } from "react";

/**
 * Если страницу открыли по ссылке с якорем (#gallery и т.п.),
 * повторно прокручиваем к разделу после загрузки шрифтов,
 * чтобы заголовок точно не оказался под шапкой из-за сдвига вёрстки.
 */
export function HashScroll() {
  useEffect(() => {
    const id = decodeURIComponent(window.location.hash.slice(1));
    if (!id) return;
    const scroll = () => document.getElementById(id)?.scrollIntoView({ block: "start" });
    const fonts = (document as Document & { fonts?: FontFaceSet }).fonts;
    if (fonts?.ready) fonts.ready.then(() => requestAnimationFrame(scroll));
    else requestAnimationFrame(scroll);
  }, []);
  return null;
}
