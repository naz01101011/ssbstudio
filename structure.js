// The studio's left-hand menu (the "Conținut" tool): settings as a single
// document, then articles (all, by category, without one, pages), authors,
// then any other type.
import {CogIcon} from '@sanity/icons/Cog'
import {DocumentIcon} from '@sanity/icons/Document'
import {DocumentTextIcon} from '@sanity/icons/DocumentText'
import {TagIcon} from '@sanity/icons/Tag'
import {UserIcon} from '@sanity/icons/User'
import {WarningOutlineIcon} from '@sanity/icons/WarningOutline'
import {CATEGORIES} from './schemas/categories'

// Shown elsewhere in the menu, or not at all: the old categories (now fixed
// in code, schemas/categories.js)
const LISTED = ['siteSettings', 'post', 'author', 'category']
const API_VERSION = '2024-01-01'
const NEWEST_FIRST = [{field: 'publishedAt', direction: 'desc'}]

// Articles matching a GROQ filter, newest first
const posts = (S, title, filter, params = {}) =>
  S.documentList()
    .title(title)
    .schemaType('post')
    .apiVersion(API_VERSION)
    .filter(`_type == "post" && ${filter}`)
    .params(params)
    .defaultOrdering(NEWEST_FIRST)

const articles = (S) =>
  S.list()
    .title('Articole')
    .items([
      S.listItem()
        .title('Toate articolele')
        .icon(DocumentTextIcon)
        .schemaType('post')
        .child(S.documentTypeList('post').title('Toate articolele').defaultOrdering(NEWEST_FIRST)),
      S.divider(),
      ...CATEGORIES.map(({value, title}) =>
        S.listItem()
          .id(`categorie-${value}`)
          .title(title)
          .icon(TagIcon)
          .child(posts(S, title, 'category == $category', {category: value})),
      ),
      S.listItem()
        .id('fara-categorie')
        .title('Fără categorie')
        .icon(WarningOutlineIcon)
        .child(posts(S, 'Fără categorie', 'defined(publishedAt) && !defined(category)')),
      S.divider(),
      S.listItem()
        .id('pagini')
        .title('Pagini (fără dată)')
        .icon(DocumentIcon)
        .child(posts(S, 'Pagini (fără dată)', '!defined(publishedAt)')),
    ])

export const structure = (S) =>
  S.list()
    .title('Conținut')
    .items([
      S.listItem()
        .title('Setări')
        .icon(CogIcon)
        .child(S.editor().id('siteSettings').schemaType('siteSettings').documentId('siteSettings')),
      S.listItem().id('articole').title('Articole').icon(DocumentTextIcon).child(articles(S)),
      S.listItem()
        .title('Autori')
        .icon(UserIcon)
        .schemaType('author')
        .child(S.documentTypeList('author').title('Autori')),
      // every other document type (e.g. Banner), except the media library's
      // own (media.tag, …), which it manages in its Media tool
      ...S.documentTypeListItems().filter((item) => !LISTED.includes(item.getId()) && !item.getId().startsWith('media.')),
    ])
