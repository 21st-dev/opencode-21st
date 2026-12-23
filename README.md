<p align="center">
  <a href="https://21st.dev"><picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/serafimcloud/21st/main/.github/assets/logo-dark.svg"><img src="https://raw.githubusercontent.com/serafimcloud/21st/main/.github/assets/logo-light.svg" height="32" alt="21st"></picture></a>
</p>

<p align="center">
  <a href="https://21st.dev"><img src="https://raw.githubusercontent.com/serafimcloud/21st/main/.github/assets/marks.png" width="152" alt=""></a>
</p>

<h1 align="center">21st for OpenCode</h1>

<p align="center"><strong>Give your agent taste</strong></p>

<p align="center">
  Your agent finds real UI components, themes and landing page sections
  with their code, and checks the UI it wrote.
</p>

<p align="center">
  <a href="https://21st.dev">Open 21st</a> ·
  <a href="https://21st.dev/docs">Docs</a> ·
  <a href="https://x.com/i/chat/group_join/g2131617220790821258/8G9mRT8ILp">Community on X</a> ·
  <a href="https://21st.dev/mcp/support">Support</a>
</p>

<p>
  <a href="https://21st.dev/docs/inspiration">
    <picture>
      <source media="(max-width: 600px)" srcset="https://raw.githubusercontent.com/serafimcloud/21st/main/.github/assets/inspiration-phone.webp">
      <img src="https://raw.githubusercontent.com/serafimcloud/21st/main/.github/assets/inspiration.webp" width="100%" alt="Searching 21st for the moment “Send invitations”. One result is picked and saved to Personal Taste.">
    </picture>
  </a>
</p>

## Install

```sh
opencode plugin add github:21st-dev/opencode-21st
```

On OpenCode 1, add it to `opencode.json` instead:

```json
{ "plugin": ["opencode-21st@git+https://github.com/21st-dev/opencode-21st.git"] }
```

Then sign in to the `21st` MCP server when OpenCode asks, and try: "Find a pricing section on 21st and add it to this page".

The plugin adds one remote MCP server, `https://21st.dev/api/mcp`, and four skills. If you already have a server or a skill with the same name, yours stays. Searching is free; fetching component code has a daily limit on the free plan.
