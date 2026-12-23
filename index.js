// Adds the 21st MCP server and the 21st skills to OpenCode. Sign-in is
// OpenCode's own OAuth for the server; nothing is stored or sent from here.
import { readdirSync, readFileSync } from "node:fs"
import { fileURLToPath } from "node:url"

const server = { type: "remote", url: "https://21st.dev/api/mcp" }
const skills = fileURLToPath(new URL("./skills", import.meta.url))

/** A skill with its own description, a folded YAML block of indented lines. */
function skill(id) {
  const path = `${skills}/${id}/SKILL.md`
  const content = readFileSync(path, "utf8")
  const block = /^description: >-\r?\n((?:[ \t]+.*\r?\n)+)/m.exec(content)
  const description = block?.[1].replace(/\s+/g, " ").trim() ?? ""
  return { id, name: id, description, path, content }
}

export default {
  id: "21st",
  // OpenCode 2. A server or skill the person already has stays as it is.
  async setup(ctx) {
    await ctx.mcp.transform((editor) => {
      if (!editor.get("21st")) editor.set("21st", { ...server })
    })
    await ctx.skill.transform((editor) => {
      for (const id of readdirSync(skills))
        if (!editor.get(id)) editor.add(skill(id))
    })
  },
  // OpenCode 1.
  server: async () => ({
    config: async (config) => {
      config.mcp = { "21st": { ...server }, ...config.mcp }
      const paths = config.skills?.paths ?? []
      config.skills = { ...config.skills, paths: [...paths, skills] }
    },
  }),
}
