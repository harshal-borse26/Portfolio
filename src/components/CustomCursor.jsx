import { useEffect } from "react";

const CustomCursor = () => {
  useEffect(() => {
    const cursor = document.createElement("div");
    cursor.id = "cursor-dot";
    cursor.className = "fixed w-3 h-3 bg-[#4f8cff] rounded-full pointer-events-none z-[999] mix-blend-difference transition-transform duration-100";
    const ring = document.createElement("div");
    ring.id = "cursor-ring";
    ring.className = "fixed w-9 h-9 border-2 border-white/30 rounded-full pointer-events-none z-[998] transition-all duration-300";
    document.body.appendChild(cursor);
    document.body.appendChild(ring);

    const move = (e) => {
      cursor.style.left = e.clientX + "px";
      cursor.style.top = e.clientY + "px";
      ring.style.left = e.clientX - 18 + "px";
      ring.style.top = e.clientY - 18 + "px";
    };

    const handleMouseOver = (e) => {
      const target = e.target;
      if (target.closest('a, button, .interactive')) {
        document.body.classList.add('hover-interactive');
      } else {
        document.body.classList.remove('hover-interactive');
      }
    };

    window.addEventListener("mousemove", move);
    document.addEventListener("mouseover", handleMouseOver);
    return () => {
      window.removeEventListener("mousemove", move);
      document.removeEventListener("mouseover", handleMouseOver);
      cursor.remove();
      ring.remove();
    };
  }, []);
  return null;
};

export default CustomCursor;