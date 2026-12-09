/*
 * 主题没有 mermaid 支持，hexo-filter-mermaid-diagrams 在构建时把 ```mermaid 转成
 * <div class="mermaid">，mermaid 自己会在 DOMContentLoaded 自动渲染。
 * 这里只在本脚本同步执行时改配置（早于自动渲染），把配色拉回站点深色系。
 */
(function () {
  if (typeof mermaid === 'undefined') return;
  mermaid.initialize({
    startOnLoad: true,
    theme: 'base',
    securityLevel: 'loose',
    fontFamily: 'inherit',
    flowchart: { htmlLabels: true, curve: 'basis', padding: 14, nodeSpacing: 46, rankSpacing: 54, wrappingWidth: 300 },
    themeCSS: [
      '.node rect,.node polygon,.node circle,.node path{fill:#26262c !important;stroke:#6b6b7a !important}',
      '.nodeLabel,.nodeLabel p,.edgeLabel,.edgeLabel p{color:#e8e8ee !important;background:transparent !important}',
      '.flowchart-link,.edgePath path{stroke:#8f8fa0 !important}',
      '.marker{fill:#8f8fa0 !important;stroke:#8f8fa0 !important}'
    ].join(''),
    themeVariables: {
      darkMode: true,
      background: '#1c1c20',
      primaryColor: '#26262c',
      primaryTextColor: '#e8e8ee',
      primaryBorderColor: '#6b6b7a',
      lineColor: '#8f8fa0',
      textColor: '#e8e8ee',
      fontSize: '14px'
    }
  });
})();
