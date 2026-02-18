import { useState, useEffect, useCallback } from 'react';

function stripHtml(html: string): string {
  return html
    .replace(/<br\s*\/?>/gi, ' ')
    .replace(/<[^>]*>/g, '')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&nbsp;/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function useStickySelection() {
  const [stickyText, setStickyText] = useState('');

  const checkSelection = useCallback(async () => {
    try {
      const selection = await miro.board.getSelection();
      const sticky = selection.find((item: any) => item.type === 'sticky_note') as any;
      if (sticky) {
        setStickyText(stripHtml(sticky.content ?? ''));
      } else {
        setStickyText('');
      }
    } catch {
      // fail silently
    }
  }, []);

  useEffect(() => {
    checkSelection();
    const interval = setInterval(checkSelection, 600);
    return () => clearInterval(interval);
  }, [checkSelection]);

  return { stickyText };
}
