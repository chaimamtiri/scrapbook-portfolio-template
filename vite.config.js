import { defineConfig } from "vite";
import { readFileSync, existsSync, renameSync, writeFileSync } from "node:fs";
import { split, validate } from "./content.js";
const read = (f) => JSON.parse(readFileSync(f, "utf8"));
const main = "portfolio.json",
  drafts = ".drafts.json";
function write(path, value) {
  writeFileSync(path + ".tmp", JSON.stringify(value, null, 2) + "\n");
  renameSync(path + ".tmp", path);
}
export default defineConfig(() => {
  const original = read(main);
  validate(original);
  if (original.projects.some((p) => p.draft))
    throw Error(
      "Déplacez les brouillons dans .drafts.json avant de continuer.",
    );
  return {
    base: "./",
    server: {
      host: "127.0.0.1",
      cors: false,
      watch: { ignored: ["**/portfolio.json", "**/.drafts.json", "**/*.tmp"] },
    },
    plugins: [
      {
        name: "local-portfolio-editor",
        configureServer(server) {
          server.middlewares.use("/edit-content", async (req, res) => {
            const send = (status, value) => {
              res.writeHead(status, {
                "Content-Type": "application/json",
                "Cache-Control": "no-store",
              });
              res.end(JSON.stringify(value));
            };
            const host = req.headers.host;
            if (
              !/^127\.0\.0\.1:\d+$/.test(host) ||
              req.headers["x-editor"] !== "portfolio" ||
              (req.headers.origin && req.headers.origin !== "http://" + host)
            )
              return send(403, {});
            try {
              if (req.method === "GET") {
                const data = read(main);
                if (existsSync(drafts)) data.projects.push(...read(drafts));
                validate(data);
                return send(200, data);
              }
              if (
                req.method !== "PUT" ||
                req.headers.origin !== "http://" + host
              )
                return send(403, {});
              let body = "";
              req.setEncoding("utf8");
              for await (const part of req) {
                body += part;
                if (body.length > 24000000)
                  return send(413, { error: "Réduisez la taille des images." });
              }
              const [published, privateProjects] = split(JSON.parse(body));
              write(drafts, privateProjects);
              write(main, published);
              send(200, { ok: true });
            } catch (e) {
              send(400, { error: e.message });
            }
          });
        },
      },
    ],
  };
});
