// SSB Studio: the editor for Știri de Sibiu's content (Sanity project
// w58sh5v7, dataset production). Hosted on Netlify: https://ssbstudio.netlify.app
import {defineConfig} from 'sanity'
import {structureTool} from 'sanity/structure'
import {dashboardTool, projectUsersWidget} from '@sanity/dashboard'
import {netlifyWidget} from 'sanity-plugin-dashboard-widget-netlify'
import {documentListWidget} from 'sanity-plugin-dashboard-widget-document-list'
import {media, mediaAssetSource} from 'sanity-plugin-media'
import {table} from '@sanity/table'
import {schemaTypes} from './schemas'
import {structure} from './structure'

const SINGLETONS = ['siteSettings']

export default defineConfig({
  name: 'default',
  title: 'SSB Studio',
  projectId: 'w58sh5v7',
  dataset: 'production',

  plugins: [
    structureTool({title: 'Conținut', structure}),
    dashboardTool({
      title: 'Panou',
      widgets: [
        netlifyWidget({
          title: 'Site-urile SSB',
          description: 'Statusul celor două site-uri ale platformei SSB',
          sites: [
            {
              title: 'SSB Studio',
              name: 'ssbstudio',
              apiId: '9857e5c0-4089-40d3-8493-1985bf3e7583',
              buildHookId: '5e578a151448fda181a695a2',
            },
            {
              title: 'Știri de Sibiu',
              name: 'stiridesibiu',
              apiId: 'b3fc12cb-83c0-4ce4-9361-cf5132493104',
              buildHookId: '5e5794c8da2f1331aba9764e',
            },
          ],
        }),
        documentListWidget({title: 'Articole recente', order: '_createdAt desc', types: ['post'], layout: {width: 'medium'}}),
        projectUsersWidget({layout: {height: 'auto'}}),
      ],
    }),
    media(),
    table(),
  ],

  schema: {
    types: schemaTypes,
    // Not in "create new": "Setări" (a single document), the old categories
    // (now fixed in code: schemas/categories.js) and the media library's own
    // types (made in its Media tool)
    templates: (templates) =>
      templates.filter(
        ({schemaType}) =>
          !SINGLETONS.includes(schemaType) && schemaType !== 'category' && !schemaType.startsWith('media.'),
      ),
  },

  document: {
    // ...and it can only be edited and published, not duplicated or deleted
    actions: (actions, {schemaType}) =>
      SINGLETONS.includes(schemaType)
        ? actions.filter(({action}) => ['publish', 'discardChanges', 'restore'].includes(action))
        : actions,
  },

  form: {
    // images and files are picked from (and uploaded to) the media library
    image: {assetSources: () => [mediaAssetSource]},
    file: {assetSources: () => [mediaAssetSource]},
  },
})
