// youtube.js
import React from 'react'
import getYouTubeId from 'get-youtube-id'
import YouTube from 'react-youtube'

// The editor's preview: the video itself. Preview components receive the
// values chosen in `preview.select` as props.
const Preview = ({url}) => {
  const id = url && getYouTubeId(url)
  if (!id) return <div style={{padding: '1em'}}>YouTube: lipește linkul videoului</div>
  return <YouTube videoId={id} opts={{width: '100%'}} />
}

export default {
  name: 'youtube',
  type: 'object',
  title: 'YouTube Embed',
  fields: [
    {
      name: 'url',
      type: 'url',
      title: 'YouTube video URL'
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
