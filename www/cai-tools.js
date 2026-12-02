/* Browser client for the Artificial Intelligence integration tool registry.
 * The registry is the source of truth: this file executes its x-cai routes
 * with the current user's own Home Assistant credentials.
 */
(function (root) {
  'use strict';

  const API = '/api/artificial_intelligence';
  const MAX_TEXT = 20000;
  let headersFactory = () => ({});
  let tools = [];
  let guide = '';
  let context = {};
  let byName = Object.create(null);

  function makeError(message, extra = {}) {
    const error = new Error(message || 'The Home Assistant request failed.');
    Object.assign(error, extra);
    return error;
  }

  function asText(value) {
    if (typeof value === 'string') return value;
    try { return JSON.stringify(value, null, 2); } catch { return String(value); }
  }

  function format(name, data) {
    if (!data || typeof data !== 'object') return asText(data);
    if (name === 'fs_read' && data.content != null) {
      const offset = Number(data.offset || 0);
      const content = String(data.content);
      const more = data.truncated ? `, more: pass offset ${offset + content.length}` : '';
      return `${data.path || ''} (characters ${offset}-${offset + content.length} of ${data.total_chars ?? '?' }${more})\n${content}`;
    }
    if (name === 'fs_list' && Array.isArray(data.entries)) {
      const lines = data.entries.map(item => `${item.type === 'dir' ? '[dir] ' : ''}${item.name || ''}${item.size == null ? '' : ` (${item.size} bytes)`}`);
      return `${data.path || '(all locations)'}:\n${lines.join('\n')}`;
    }
    if (name === 'python_run') return `Exit code: ${data.exit_code}${data.ok ? '' : ' (failed)'}\n${data.output || '(no output)'}`;
    if (name === 'python_hass') {
      let out = data.ok ? 'OK' : 'FAILED';
      if (data.output) out += `\nOutput:\n${data.output}`;
      if (data.error) out += `\nError:\n${data.error}`;
      if (data.result !== undefined) out += `\nResult: ${asText(data.result).slice(0, 8000)}`;
      return out;
    }
    if (name === 'describe_capabilities') return String(data.text || '');
    if (data.result !== undefined && Object.keys(data).length === 1) return asText(data.result);
    return asText(data).slice(0, MAX_TEXT);
  }

  async function request(path, method, body, options = {}) {
    const headers = { Accept: 'application/json', ...headersFactory() };
    if (body !== undefined) headers['Content-Type'] = 'application/json';
    if (options.approval) headers['X-AI-Approval'] = options.approval;
    let response;
    try {
      response = await fetch(API + path, {
        method,
        cache: 'no-store',
        headers,
        body: body === undefined ? undefined : JSON.stringify(body),
        signal: options.signal,
      });
    } catch (error) {
      if (error.name === 'AbortError') throw error;
      throw makeError(`Could not reach Home Assistant: ${error.message}`);
    }
    const raw = await response.text();
    let data = {};
    try { data = raw ? JSON.parse(raw) : {}; } catch { data = { text: raw }; }
    if (!response.ok) {
      throw makeError(data.error || data.message || `Home Assistant returned HTTP ${response.status}.`, {
        approval: data.needs_approval ? data.approval : undefined,
        status: response.status,
      });
    }
    return data;
  }

  function build(route, args) {
    const values = { ...(route.fixed || {}), ...(args || {}) };
    for (const [key, value] of Object.entries(route.inject || {})) {
      values[key] = value === '$origin' ? root.location.origin : value;
    }
    let path = route.path || '';
    path = path.replace(/\{(\w+)\}/g, (_match, key) => {
      const value = values[key];
      delete values[key];
      return encodeURIComponent(value == null ? '' : String(value));
    });
    const method = String(route.method || 'GET').toUpperCase();
    if (method === 'GET') {
      const query = new URLSearchParams();
      for (const [key, value] of Object.entries(values)) {
        if (value === undefined || value === null || value === '') continue;
        query.set(key, Array.isArray(value) ? value.join(',') : (typeof value === 'object' ? JSON.stringify(value) : String(value)));
      }
      const suffix = query.toString();
      return { path: suffix ? `${path}?${suffix}` : path, method, body: undefined };
    }
    return { path, method, body: values };
  }

  async function executeSpecial(name, route, args, options) {
    if (route.special === 'run_command') {
      const machine = String(args.machine || 'ha').trim();
      const body = { command: args.command, cwd: args.cwd, timeout: args.timeout || 120 };
      const isHa = !machine || /^(ha|home ?assistant)$/i.test(machine);
      const path = isHa ? '/term' : `/agents/${encodeURIComponent(machine)}/term`;
      const data = await request(path, 'POST', isHa ? { action: 'run', ...body } : body, options);
      return { text: `Machine: ${isHa ? 'Home Assistant' : machine}\nExit code: ${data.code}\n${data.output || '(no output)'}`, images: [] };
    }
    if (route.special === 'browser') {
      const machine = String(args.machine || '').trim();
      if (!machine || /^(ha|home ?assistant)$/i.test(machine)) throw makeError('The browser tool needs an agent machine. Call list_machines and pass its name.');
      const body = { ...args };
      delete body.machine;
      const data = await request(`/agents/${encodeURIComponent(machine)}/browser`, 'POST', body, options);
      return { text: asText(data).slice(0, MAX_TEXT), images: data.image ? [data.image] : [] };
    }
    throw makeError(`Unsupported tool route: ${name}`);
  }

  const CAI = {
    tools,
    byName,
    guide,
    context,
    loaded: false,

    init(options = {}) {
      headersFactory = typeof options.headers === 'function' ? options.headers : () => ({});
    },

    async load() {
      const data = await request('/tools', 'GET');
      tools = Array.isArray(data.tools) ? data.tools : [];
      byName = Object.create(null);
      for (const tool of tools) {
        const name = tool?.function?.name;
        if (name) byName[name] = tool;
      }
      guide = String(data.guide || '');
      context = data.context || {};
      CAI.tools = tools;
      CAI.byName = byName;
      CAI.guide = guide;
      CAI.context = context;
      CAI.loaded = true;
      return data;
    },

    groups() {
      const groups = Object.create(null);
      for (const tool of tools) {
        const group = tool.group || 'other';
        (groups[group] ||= []).push(tool.function.name);
      }
      return groups;
    },

    defs() { return tools.map(tool => ({ type: 'function', function: tool.function })); },

    risk(name) {
      const route = byName[name]?.['x-cai'] || {};
      if (String(byName[name]?.group || '').startsWith('mcp:')) return 'mcp';
      if (route.special) return 'write';
      const readPost = new Set(['camera_analyze', 'describe_capabilities']);
      return String(route.method || 'GET').toUpperCase() === 'GET' || readPost.has(name) ? 'read' : 'write';
    },

    summarise(name, args = {}) {
      const fields = Object.entries(args).filter(([, value]) => value !== undefined && value !== '').map(([key, value]) => `${key}: ${typeof value === 'string' ? value : JSON.stringify(value)}`);
      return `Call ${name}${fields.length ? ` (${fields.join(', ')})` : ''}`;
    },

    async exec(name, args = {}, options = {}) {
      const tool = byName[name];
      if (!tool) throw makeError(`Unknown or disabled Home Assistant tool: ${name}`);
      const route = tool['x-cai'] || {};
      if (route.special) return executeSpecial(name, route, args, options);
      const built = build(route, args);
      const data = await request(built.path, built.method, built.body, options);
      const images = route.returns_image && data.base64 ? [data.base64] : [];
      return { text: route.returns_image ? `Snapshot of ${data.camera || 'camera'} (channel ${data.channel ?? ''}) captured.` : format(name, data), images };
    },
  };

  root.CAI = CAI;
})(window);
