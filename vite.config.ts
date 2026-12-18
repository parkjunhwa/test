import { existsSync, readFileSync } from "node:fs"
import { resolve } from "node:path"
import tailwindcss from "@tailwindcss/vite"
import react from "@vitejs/plugin-react"
import { defineConfig, type Plugin } from "vite"

const iconSetVirtualId = "virtual:lucide-icon-set"
const iconSetResolvedId = "\0" + iconSetVirtualId

function iconCodes() {
  const text = readFileSync(
    resolve(import.meta.dirname, "src/lib/icon-codes.ts"),
    "utf8"
  )
  return [...text.matchAll(/"([^"]+)"/g)].map((match) => match[1])
}

function lucideIconSet(): Plugin {
  return {
    name: "lucide-icon-set",
    resolveId(id) {
      if (id === iconSetVirtualId) {
        return iconSetResolvedId
      }
    },
    transformIndexHtml: {
      order: "post",
      handler(html, ctx) {
        const file = Object.values(ctx.bundle ?? {}).find(
          (item) =>
            item.type === "chunk" && item.fileName.includes("lucide-icon-set")
        )
        if (!file || file.type !== "chunk") {
          return html
        }
        return html.replace(
          '<script type="module"',
          `<link rel="modulepreload" crossorigin href="/${file.fileName}">\n    <script type="module"`
        )
      },
    },
    load(id) {
      if (id !== iconSetResolvedId) {
        return
      }

      const codes = iconCodes()
      if (this.environment.config.command === "serve") {
        return `import * as Lucide from "lucide-react"
const codes = ${JSON.stringify(codes)}
function componentName(code) {
  return code.split("-").map((part) => part.charAt(0).toUpperCase() + part.slice(1)).join("") + "Icon"
}
export const iconSet = Object.fromEntries(codes.map((code) => [code, Lucide[componentName(code)]]))
`
      }

      const iconsDir = resolve(
        import.meta.dirname,
        "node_modules/lucide-react/dist/esm/icons"
      )
      const imports: string[] = []
      const entries: string[] = []
      for (const [index, code] of codes.entries()) {
        if (!existsSync(resolve(iconsDir, `${code}.mjs`))) {
          this.error(`없는 아이콘 파일입니다: ${code}`)
        }
        imports.push(`import i${index} from "lucide-react/icons/${code}"`)
        entries.push(`"${code}": i${index}`)
      }
      return `${imports.join("\n")}\nexport const iconSet = { ${entries.join(",")} }\n`
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss(), lucideIconSet()],
  resolve: {
    alias: {
      "@": resolve(import.meta.dirname, "./src"),
    },
  },
})
