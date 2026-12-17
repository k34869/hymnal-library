export function conditionalCompile(defines = {}) {
  return {
    name: 'conditional-compile',
    enforce: 'pre',

    transform(code, id) {
      // 暂时只处理 JS / TS 文件
      if (!/\.[jt]sx?$/.test(id.split('?')[0])) {
        return null;
      }

      const lines = code.split(/\r?\n/);
      const output = [];
      const stack = [];

      let active = true;

      for (const line of lines) {
        const match = line.match(
          /^\s*\/\/\s*#(ifdef|ifndef|else|endif)\s*(\w+)?\s*$/,
        );

        if (!match) {
          if (active) output.push(line);
          continue;
        }

        const [, directive, name] = match;

        if (directive === 'ifdef' || directive === 'ifndef') {
          const condition = Boolean(defines[name]);

          stack.push({
            parent: active,
            condition: directive === 'ifdef' ? condition : !condition,
            elseUsed: false,
          });

          active = active && stack.at(-1).condition;
        } else if (directive === 'else') {
          const current = stack.at(-1);

          if (!current || current.elseUsed) {
            throw new Error('Invalid #else directive');
          }

          current.elseUsed = true;
          active = current.parent && !current.condition;
        } else if (directive === 'endif') {
          const current = stack.pop();

          if (!current) {
            throw new Error('Unexpected #endif directive');
          }

          active = current.parent;
        }
      }

      if (stack.length) {
        throw new Error('Missing #endif directive');
      }

      return {
        code: output.join('\n'),
        map: null,
      };
    },
  };
}

export function htmlConditionalCompile(defines = {}) {
  return {
    name: 'html-conditional-compile',
    transformIndexHtml(html) {
      const pattern =
        /<!--\s*#ifdef\s+(\w+)\s*-->([\s\S]*?)<!--\s*#endif\s*-->/g;

      return html.replace(pattern, (_, name, content) => {
        return defines[name] ? content : '';
      });
    },
  };
}
