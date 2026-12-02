![CSH Core logo](logo.png)

# Artificial Intelligence

Custom Home Assistant integration for the CSH Core setup, including AI agents, tools, chat APIs, project support, Hikvision camera features, and the CSH MCP server.

## Installation

**Home Assistant 2026.11 and later:** Go to **Settings → Marketplace → Add from link**, enter this repository URL, and install the integration. Follow the setup flow.

**Earlier Home Assistant versions:** Add this repository to HACS as a custom repository with type **Integration**, install it, restart Home Assistant, then add **Artificial Intelligence** from **Settings → Devices & services → Add integration**.

Configure service credentials through the integration flow. Do not put credentials in this repository.

## MCP server

This integration includes an MCP server and MCP client. The server exposes the enabled CSH tools to MCP clients over Streamable HTTP.

- **Endpoint:** `https://<your-home-assistant-host>/api/artificial_intelligence/mcp`
- **Authentication:** Home Assistant long-lived access token, sent as `Authorization: Bearer <token>`
- **Enable and choose tool groups:** In the Artificial Intelligence settings in `ai-cloud.html`, open **Settings → Tools and MCP**.
- **Access:** The server requires an authenticated Home Assistant administrator. Disabled tool groups are not exposed, and write actions are subject to the integration’s access controls.

Keep the access token private. Do not publish it in a repository, issue, screenshot, or shared MCP client configuration.

See [API map](API_MAP.md) and [release notes](RELEASE_NOTES.md).

## Support

[Report an issue](https://github.com/Davorin940720/csh-core-artificial-intelligence/issues).
