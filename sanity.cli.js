// For the `sanity` command line (dev, build).
import {defineCliConfig} from 'sanity/cli'

export default defineCliConfig({
  api: {projectId: 'w58sh5v7', dataset: 'production'},
  // the studio is built and hosted on Netlify, not deployed with `sanity deploy`
  deployment: {autoUpdates: false},
})
