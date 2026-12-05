// The old categories ("Arhiva", …), still referenced by some articles'
// hidden `categories` field. Not in the menu or "create new"; the site's
// categories are fixed in schemas/categories.js.
export default {
  name: 'category',
  type: 'document',
  title: 'Categorie',
  fields: [
    {
      name: 'title',
      type: 'string',
      title: 'Numele categoriei'
    },
    {
      name: 'description',
      type: 'text',
      title: 'Descriere'
    }
  ]
}
