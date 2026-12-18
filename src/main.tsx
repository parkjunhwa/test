import { StrictMode } from "react"
import { createRoot } from "react-dom/client"

import "./index.css"
import App from "./App.tsx"
import { ColorTokenProvider } from "@/components/color-token-provider.tsx"
import { ThemeProvider } from "@/components/theme-provider.tsx"
import { Toaster as SonnerToaster } from "@/components/ui/sonner.tsx"
import { Toaster } from "@/components/ui/toast.tsx"
import { TooltipProvider } from "@/components/ui/tooltip.tsx"

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ThemeProvider>
      <ColorTokenProvider>
        <TooltipProvider>
          <App />
          <SonnerToaster />
          <Toaster />
        </TooltipProvider>
      </ColorTokenProvider>
    </ThemeProvider>
  </StrictMode>
)
