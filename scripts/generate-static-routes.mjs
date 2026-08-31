import { copyFile, mkdir } from "node:fs/promises"
import { resolve } from "node:path"

const outputDirectory = resolve("dist.nosync")
const entryFile = resolve(outputDirectory, "index.html")
const routes = ["talks", "vision", "os", "case-studies", "contact"]

await Promise.all(
  routes.map(async (route) => {
    const routeDirectory = resolve(outputDirectory, route)
    await mkdir(routeDirectory, { recursive: true })
    await copyFile(entryFile, resolve(routeDirectory, "index.html"))
  }),
)
