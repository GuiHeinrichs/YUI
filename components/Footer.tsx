import React from "react";

export const Footer: React.FC = () => {
  return (
    <footer className="mt-20 border-t py-10 text-center text-xs opacity-70">
      <p>
        Cafeteria Online · {new Date().getFullYear()} · Projeto demonstrativo
      </p>
    </footer>
  );
};
