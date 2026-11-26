"use client";

import { ClerkProvider } from "@clerk/nextjs";
import { dark } from "@clerk/ui/themes";
import { useTheme } from "@/contexts/ThemeContext";

interface ClerkThemeProviderProps {
  children: React.ReactNode;
}

export default function ClerkThemeProvider({
  children,
}: ClerkThemeProviderProps) {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  return (
    <ClerkProvider
      appearance={{
        theme: isDark ? dark : undefined,
        variables: {
          colorPrimary: "#3b82f6",
          colorBackground: isDark ? "#070d1a" : "#ffffff",
          colorInput: isDark ? "#0b1424" : "#f4f7ff",
          colorInputForeground: isDark ? "#e6edfb" : "#0a1424",
          colorForeground: isDark ? "#e6edfb" : "#0a1424",
          colorMutedForeground: isDark ? "#93a3c0" : "#55637d",
          borderRadius: "0.85rem",
        },
        elements: {
          formButtonPrimary: {
            background:
              "linear-gradient(180deg, #3b82f6 0%, #2563eb 48%, #1d4ed8 100%)",
            color: "#ffffff",
            border: "1px solid rgba(147,197,253,0.35)",
            boxShadow:
              "inset 0 1px 0 rgba(255,255,255,0.45), 0 12px 26px -12px rgba(37,99,235,0.9)",
            "&:hover": {
              background:
                "linear-gradient(180deg, #60a5fa 0%, #3b82f6 48%, #2563eb 100%)",
            },
          },
          card: {
            backgroundColor: isDark
              ? "rgba(7,13,26,0.92)"
              : "rgba(255,255,255,0.92)",
            border: isDark
              ? "1px solid rgba(96,165,250,0.18)"
              : "1px solid rgba(37,99,235,0.14)",
            boxShadow: isDark
              ? "0 30px 70px -30px rgba(0,0,0,0.9), inset 0 1px 0 rgba(255,255,255,0.06)"
              : "0 30px 60px -32px rgba(15,23,42,0.28)",
            backdropFilter: "blur(16px)",
          },
          headerTitle: {
            color: isDark ? "#f2f6ff" : "#0a1424",
            fontWeight: "700",
          },
          headerSubtitle: {
            color: isDark ? "#93a3c0" : "#55637d",
          },
          socialButtonsBlockButton: {
            border: isDark
              ? "1px solid rgba(96,165,250,0.2)"
              : "1px solid rgba(37,99,235,0.14)",
            backgroundColor: isDark
              ? "rgba(14,23,40,0.7)"
              : "rgba(244,247,255,0.9)",
            color: isDark ? "#e6edfb" : "#0a1424",
          },
          dividerLine: {
            backgroundColor: isDark
              ? "rgba(96,165,250,0.18)"
              : "rgba(37,99,235,0.12)",
          },
          formFieldInput: {
            backgroundColor: isDark
              ? "rgba(8,14,27,0.85)"
              : "rgba(244,247,255,0.9)",
            border: isDark
              ? "1px solid rgba(96,165,250,0.22)"
              : "1px solid rgba(37,99,235,0.14)",
            color: isDark ? "#e6edfb" : "#0a1424",
          },
          footerActionLink: {
            color: "#3b82f6",
          },
        },
      }}
    >
      {children}
    </ClerkProvider>
  );
}
