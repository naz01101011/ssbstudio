// fbvideo.js - Facebook video or reel, embedded by URL.
// The type name stays 'fbvideo' so the ~1,200 existing blocks keep working.
import React from 'react'

// facebook.com/reel/<id>, /reels/<id>, /<page>/videos/<id>, /watch/[live/]?[...&]v=<id>,
// /share/r/<code>, /share/v/<code>, and fb.watch/<code>
export const FB_VIDEO_URL = /^https:\/\/((www|m|web)\.)?(facebook\.com\/(reels?\/|watch\/?(live\/)?\?([^#]*&)?v=|share\/[rv]\/|[^/?#]+\/videos\/|video\.php\?)|fb\.watch\/)\S+$/i
const isReel = (url) => /facebook\.com\/(reels?\/|share\/r\/)/i.test(url || '')

// Preview components receive the values chosen in `preview.select` as props
const Preview = ({url}) => {
  if (!url || !FB_VIDEO_URL.test(url)) {
    return <div style={{padding: '1em'}}>Facebook: lipește linkul unui video sau reel</div>
  }
  const reel = isReel(url)
  const src = 'https://www.facebook.com/plugins/video.php?show_text=false&href=' + encodeURIComponent(url)
  return (
    <div style={{maxWidth: reel ? 270 : 480, aspectRatio: reel ? '9 / 16' : '16 / 9'}}>
      <iframe
        title={reel ? 'Facebook reel' : 'Facebook video'}
        src={src}
        style={{width: '100%', height: '100%', border: 0}}
        scrolling='no'
        allow='encrypted-media; picture-in-picture'
        allowFullScreen
      />
    </div>
  )
}

export default {
  name: 'fbvideo',
  type: 'object',
  title: 'Facebook video / reel',
  fields: [
    {
      name: 'url',
      type: 'url',
      title: 'Link Facebook (video sau reel)',
      description: 'Ex: https://www.facebook.com/reel/1234567890 sau https://www.facebook.com/pagina/videos/1234567890. Videoul trebuie sa fie public.',
      validation: Rule => Rule.required().uri({scheme: ['https']}).custom(url =>
        !url || FB_VIDEO_URL.test(url) ? true : 'Nu pare un link de video sau reel Facebook'
      )
    }
  ],
  preview: {
    select: {
      url: 'url'
    }
  },
  components: {
    preview: Preview
  }
}
