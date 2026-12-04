// The studio's left-hand menu (the "Conținut" tool): settings as a single
// document, then articles, authors, categories, then any other type.
import {CogIcon} from '@sanity/icons/Cog'
import {DocumentTextIcon} from '@sanity/icons/DocumentText'
import {TagIcon} from '@sanity/icons/Tag'
import {UserIcon} from '@sanity/icons/User'

const LISTED = ['siteSettings', 'post', 'author', 'category']

export const structure = (S) =>
  S.list()
    .title('Conținut')
    .items([
      S.listItem()
        .title('Setări')
        .icon(CogIcon)
        .child(S.editor().id('siteSettings').schemaType('siteSettings').documentId('siteSettings')),
      S.listItem()
        .title('Articole')
        .icon(DocumentTextIcon)
        .schemaType('post')
        .child(S.documentTypeList('post').title('Articole')),
      S.listItem()
        .title('Autori')
        .icon(UserIcon)
        .schemaType('author')
        .child(S.documentTypeList('author').title('Autori')),
      S.listItem()
        .title('Categorii')
        .icon(TagIcon)
        .schemaType('category')
        .child(S.documentTypeList('category').title('Categorii')),
      // every other document type (e.g. Banner), except the media library's
      // own (media.tag, …), which it manages in its Media tool
      ...S.documentTypeListItems().filter((item) => !LISTED.includes(item.getId()) && !item.getId().startsWith('media.')),
    ])
