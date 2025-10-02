"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";

export const Hero: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-white via-cafe-50/30 to-cafe-100/50 dark:from-neutral-900 dark:via-neutral-900/95 dark:to-cafe-950/80 px-8 py-20 shadow-2xl border border-cafe-100/50 dark:border-cafe-800/30 backdrop-blur-sm">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_80%,_rgba(139,69,19,0.1)_0%,_transparent_50%)] dark:bg-[radial-gradient(circle_at_20%_80%,_rgba(139,69,19,0.2)_0%,_transparent_50%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,_rgba(160,82,45,0.1)_0%,_transparent_50%)] dark:bg-[radial-gradient(circle_at_80%_20%,_rgba(160,82,45,0.15)_0%,_transparent_50%)]" />

      {/* Floating Coffee Beans Animation */}
      <div className="absolute top-10 right-20 animate-bounce">
        <div className="w-3 h-3 bg-cafe-400 rounded-full opacity-60 animate-pulse" />
      </div>
      <div className="absolute top-32 right-32 animate-bounce delay-1000">
        <div className="w-2 h-2 bg-cafe-500 rounded-full opacity-40 animate-pulse delay-500" />
      </div>
      <div className="absolute bottom-20 left-20 animate-bounce delay-2000">
        <div className="w-4 h-4 bg-cafe-300 rounded-full opacity-50 animate-pulse delay-1000" />
      </div>

      <div
        className={`relative z-10 max-w-4xl mx-auto text-center transition-all duration-1000 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        }`}
      >
        {/* Welcome Badge */}
        <div
          className={`inline-flex items-center px-4 py-2 rounded-full bg-cafe-100/80 dark:bg-cafe-900/50 border border-cafe-200/50 dark:border-cafe-700/50 mb-8 transition-all duration-700 delay-300 ${
            isVisible ? "opacity-100 scale-100" : "opacity-0 scale-95"
          }`}
        >
          <span className="text-xs font-medium text-cafe-700 dark:text-cafe-300">
            ☕ Bem-vindo à nossa cafeteria online
          </span>
        </div>

        {/* Main Heading */}
        <h1
          className={`text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-balance mb-6 transition-all duration-700 delay-500 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
        >
          <span className="bg-gradient-to-r from-cafe-800 via-cafe-600 to-cafe-700 dark:from-cafe-200 dark:via-cafe-100 dark:to-cafe-300 bg-clip-text text-transparent">
            Café Especial
          </span>
          <br />
          <span className="text-neutral-700 dark:text-neutral-200 text-3xl sm:text-4xl lg:text-5xl">
            Entregue com Carinho
          </span>
        </h1>

        {/* Subtitle */}
        <p
          className={`text-lg sm:text-xl text-neutral-600 dark:text-neutral-300 leading-relaxed text-balance max-w-2xl mx-auto mb-10 transition-all duration-700 delay-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
        >
          Descubra uma seleção cuidadosamente curada de cafés especiais, blends
          exclusivos e acessórios únicos.
          <span className="text-cafe-600 dark:text-cafe-400 font-medium">
            {" "}
            Uma experiência sensorial completa
          </span>{" "}
          para os verdadeiros amantes do café.
        </p>

        {/* CTA Buttons */}
        <div
          className={`flex flex-col sm:flex-row items-center justify-center gap-4 transition-all duration-700 delay-900 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
        >
          <Link
            href="#cafes"
            className="group relative px-8 py-4 bg-gradient-to-r from-cafe-600 to-cafe-700 hover:from-cafe-700 hover:to-cafe-800 text-white font-semibold rounded-2xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 ease-out min-w-[200px]"
          >
            <span className="relative z-10">Explorar Cafés</span>
            <div className="absolute inset-0 bg-gradient-to-r from-cafe-700 to-cafe-800 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </Link>

          <Link
            href="#cafes-em-saco"
            className="group px-8 py-4 bg-white/80 dark:bg-neutral-800/80 backdrop-blur-sm border-2 border-cafe-200 dark:border-cafe-700 text-cafe-700 dark:text-cafe-300 font-semibold rounded-2xl hover:bg-cafe-50 dark:hover:bg-neutral-700 hover:border-cafe-300 dark:hover:border-cafe-600 transform hover:scale-105 transition-all duration-300 ease-out min-w-[200px]"
          >
            <span className="group-hover:text-cafe-800 dark:group-hover:text-cafe-200 transition-colors duration-300">
              Cafés Premium
            </span>
          </Link>
        </div>

        {/* Features Pills */}
        <div
          className={`flex flex-wrap items-center justify-center gap-3 mt-12 transition-all duration-700 delay-1100 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
        >
          <span className="px-4 py-2 bg-white/60 dark:bg-neutral-800/60 backdrop-blur-sm rounded-full text-sm font-medium text-neutral-600 dark:text-neutral-300 border border-neutral-200/50 dark:border-neutral-700/50">
            ⭐ Cafés Especiais
          </span>
          <span className="px-4 py-2 bg-white/60 dark:bg-neutral-800/60 backdrop-blur-sm rounded-full text-sm font-medium text-neutral-600 dark:text-neutral-300 border border-neutral-200/50 dark:border-neutral-700/50">
            🌱 Sustentável
          </span>
        </div>
      </div>

      {/* Enhanced Background Effects */}
      <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-gradient-to-br from-cafe-300/20 to-cafe-500/10 blur-3xl dark:from-cafe-700/20 dark:to-cafe-900/10 animate-pulse" />
      <div className="pointer-events-none absolute -left-24 -bottom-24 h-80 w-80 rounded-full bg-gradient-to-tr from-cafe-400/15 to-cafe-600/10 blur-3xl dark:from-cafe-800/20 dark:to-cafe-950/10 animate-pulse delay-1000" />
      <div
        className="pointer-events-none absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 h-[600px] w-[600px] rounded-full bg-gradient-radial from-transparent via-cafe-100/5 to-transparent dark:via-cafe-900/10 animate-spin"
        style={{ animationDuration: "20s" }}
      />
    </section>
  );
};
