import type MarkdownIt from 'markdown-it'

function embedUrl(href: string) {
  if (!/^https?:\/\//i.test(href)) return
  let url: URL
  try {
    url = new URL(href)
  } catch {
    return
  }

  const { hostname, pathname, searchParams } = url
  let id: string | null | undefined
  if (hostname === 'youtu.be') {
    id = pathname.slice(1)
  } else if (/^(?:(?:www|m)\.)?youtube\.com$/.test(hostname)) {
    id = pathname === '/watch'
      ? searchParams.get('v')
      : pathname.match(/^\/(?:shorts|embed|live)\/([^/]+)\/?$/)?.[1]
  }
  if (!id || !/^[\w-]{11}$/.test(id)) return

  const src = new URL('https://www.youtube-nocookie.com/embed/' + id)
  const time = searchParams.get('t') ?? searchParams.get('start') ?? (url.hash.startsWith('#t=') ? url.hash.slice(3) : '')
  const parts = time.match(/^(?:(\d+)h)?(?:(\d+)m)?(\d+)?s?$/)
  if (parts) {
    const seconds = Number(parts[1] || 0) * 3600 + Number(parts[2] || 0) * 60 + Number(parts[3] || 0)
    if (seconds > 0 && Number.isSafeInteger(seconds)) src.searchParams.set('start', String(seconds))
  }
  if (searchParams.get('mute') === '1') src.searchParams.set('mute', '1')
  return src.href
}

export function youtube(md: MarkdownIt) {
  md.core.ruler.push('youtube', state => {
    for (const [i, block] of state.tokens.entries()) {
      if (block.type !== 'inline' || state.tokens[i - 1]?.type !== 'paragraph_open') continue
      const tokens = block.children
      if (!tokens) continue
      const boundary = (index: number) => !tokens[index] || ['softbreak', 'hardbreak'].includes(tokens[index].type)
      for (let j = 0; j < tokens.length; j++) {
        if (tokens[j].type !== 'link_open' || !boundary(j - 1)) continue
        const src = embedUrl(tokens[j].attrGet('href') ?? '')
        if (!src) continue
        let end = j + 1
        while (end < tokens.length && tokens[end].type !== 'link_close') end++
        if (end === tokens.length || !boundary(end + 1)) continue
        const frame = new state.Token('html_inline', '', 0)
        frame.content = '<iframe src="' + md.utils.escapeHtml(src) + '" title="YouTube 動画" loading="lazy" allowfullscreen allow="encrypted-media; picture-in-picture" referrerpolicy="strict-origin-when-cross-origin" style="display:block;width:100%;aspect-ratio:16/9;border:0;margin:1em 0 .5em"></iframe>'
        tokens.splice(j, end - j + 1, frame)
      }
    }
  })
}
