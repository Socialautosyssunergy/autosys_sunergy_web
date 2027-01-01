import {defineConfig} from 'sanity'
import {structureTool} from 'sanity/structure'
import {codeInput} from '@sanity/code-input'
import {autoFillPlugin} from './plugins/autoFill'

// Import all schemas from index
import {schemaTypes} from './schemas'

/**
 * Sanity CMS Configuration — Autosys Sunergy
 * Project qwykrhsh, dataset production. Studio: /studio
 *
 * Desk structure (simple labels):
 * - Services    -> /services page ki services
 * - Products    -> /products trading catalogue
 * - Blog Posts  -> blog posts + unki categories/authors
 * - Projects    -> project entries
 * - Site Media  -> site ki photos/videos
 *
 * Jab tak Services/Products mein kuch publish nahi hota, website apna
 * static data dikhati hai (fallback) — khaali page kabhi nahi aayega.
 * Client guide: repo root mein SANITY-GUIDE.md
 */
export default defineConfig({
  name: 'default',
  title: 'AutoSys Sunergy CMS',

  projectId: 'qwykrhsh',
  dataset: 'production',

  plugins: [
    structureTool({
      structure: (S) =>
        S.list()
          .title('Content')
          .items([
            S.listItem()
              .title('Services')
              .schemaType('service')
              .child(S.documentTypeList('service').title('Services')),
            S.listItem()
              .title('Products')
              .schemaType('product')
              .child(S.documentTypeList('product').title('Products')),
            S.listItem()
              .title('Blog Posts')
              .schemaType('post')
              .child(
                S.list()
                  .title('Blog Posts')
                  .items([
                    S.listItem()
                      .title('All Blog Posts')
                      .schemaType('post')
                      .child(S.documentTypeList('post').title('Blog Posts')),
                    S.listItem()
                      .title('Blog Categories')
                      .schemaType('category')
                      .child(S.documentTypeList('category').title('Blog Categories')),
                    S.listItem()
                      .title('Blog Authors')
                      .schemaType('author')
                      .child(S.documentTypeList('author').title('Blog Authors')),
                  ]),
              ),
            S.listItem()
              .title('Projects')
              .schemaType('project')
              .child(S.documentTypeList('project').title('Projects')),
            S.listItem()
              .title('Site Media')
              .schemaType('siteMedia')
              .child(S.documentTypeList('siteMedia').title('Site Media')),
          ]),
    }),
    codeInput(),
    autoFillPlugin(),
  ],

  schema: {
    types: schemaTypes,
  },

  basePath: '/studio',
})
