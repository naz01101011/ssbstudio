export default {
  name: 'author',
  type: 'document',
  title: 'Autor',
  fields: [
    {
      name: 'name',
      type: 'string',
      title: 'Nume'
    },
    {
      name: 'slug',
      type: 'slug',
      title: 'Nume tehnic',
      description: 'Numele tehnic e necesar in cod',
      options: {
        source: 'name',
        maxLength: 96
      }
    },
    {
      name: 'role',
      type: 'string',
      title: 'Funcție',
      description: 'Apare pe pagina Echipa și în datele pentru Google, ex. „Redactor”, „Redactor-șef”'
    },
    {
      name: 'onTeamPage',
      type: 'boolean',
      title: 'Apare pe pagina Echipa',
      description: 'Bifează doar pentru membrii redacției care sunt de acord să fie listați public (stiridesibiu.ro/echipa)',
      initialValue: false
    },
    {
      name: 'image',
      type: 'mainImage',
      title: 'Poza'
    },
    {
      name: 'bio',
      type: 'bioPortableText',
      title: 'Biografie'
    }
  ],
  preview: {
    select: {
      title: 'name',
      subtitle: 'role',
      media: 'image'
    }
  }
}
