import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";

function spanishTrailingSlash(): Plugin {
  const redirect = (
    req: { url?: string },
    res: {
      statusCode: number;
      setHeader: (name: string, value: string) => void;
      end: () => void;
    },
    next: () => void,
  ) => {
    const url = req.url ?? "";
    if (url === "/programador-valencia-carabobo" || url.startsWith("/programador-valencia-carabobo?")) {
      const search = url.includes("?") ? url.slice(url.indexOf("?")) : "";
      res.statusCode = 301;
      res.setHeader("Location", `/programador-valencia-carabobo/${search}`);
      res.end();
      return;
    }
    next();
  };

  return {
    name: "spanish-trailing-slash",
    configureServer(server) {
      server.middlewares.use(redirect);
    },
    configurePreviewServer(server) {
      server.middlewares.use(redirect);
    },
  };
}

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  appType: "mpa",
  server: {
    host: "::",
    port: 8080,
  },
  plugins: [react(), spanishTrailingSlash()].filter(Boolean),
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  build: {
    rollupOptions: {
      input: {
        main: path.resolve(__dirname, "index.html"),
        es: path.resolve(__dirname, "programador-valencia-carabobo/index.html"),
      },
    },
  },
}));
