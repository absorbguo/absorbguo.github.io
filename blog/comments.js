(() => {
  const container = document.getElementById('comments');
  const discussion = container?.dataset.discussion;
  if (!discussion) return;

  const repo = 'absorbguo/absorbguo.github.io';
  const repoId = 'R_kgDOO5AB6w';
  const category = 'Announcements';
  const categoryId = 'DIC_kwDOO5AB684DOq7S';
  const status = container.querySelector('[role="status"]');
  status.textContent = '正在加载评论…';

  const script = document.createElement('script');
  script.src = 'https://giscus.app/client.js';
  script.crossOrigin = 'anonymous';
  script.async = true;
  Object.assign(script.dataset, {
    repo,
    repoId,
    category,
    categoryId,
    mapping: 'specific',
    term: discussion,
    strict: '1',
    reactionsEnabled: '1',
    emitMetadata: '0',
    inputPosition: 'top',
    theme: 'preferred_color_scheme',
    lang: document.documentElement.lang,
    loading: 'lazy',
  });
  script.addEventListener('load', () => { status.hidden = true; });
  script.addEventListener('error', () => {
    status.textContent = '评论暂时无法加载，请刷新页面重试。';
  });
  container.append(script);
})();
