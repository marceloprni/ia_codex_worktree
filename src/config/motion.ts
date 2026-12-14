export const shouldAnimateInitialRender =
  typeof document !== 'undefined' && !document.getElementById('root')?.hasChildNodes()
