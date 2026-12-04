// All document and object types of the studio (sanity.config.jsx).
// Document types
import author from './documents/author'
import banner from './documents/banner'
import category from './documents/category'
import post from './documents/post'
import siteSettings from './documents/siteSettings'

// Object types, used as { type: '<name>' } in the documents
import authorReference from './objects/authorReference'
import bioPortableText from './objects/bioPortableText'
import bodyPortableText from './objects/bodyPortableText'
import excerptPortableText from './objects/excerptPortableText'
import fbvideo from './objects/fbvideo'
import mainImage from './objects/mainImage'
import youtube from './objects/youtube'

export const schemaTypes = [
  siteSettings,
  post,
  category,
  author,
  banner,
  mainImage,
  authorReference,
  bodyPortableText,
  bioPortableText,
  excerptPortableText,
  youtube,
  fbvideo,
]
