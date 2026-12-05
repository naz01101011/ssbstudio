import { format } from 'date-fns'
import { CATEGORIES, categoryTitle } from '../categories'

export default {
    name: 'post',
    type: 'document',
    title: 'Articol',
    fields: [
        {
            name: 'title',
            type: 'string',
            title: 'Titlu',
            description: 'Descriptiv dar nu prea lung'
        },
        {
            name: 'slug',
            type: 'slug',
            title: 'Titlul tehnic',
            description: 'Titlul tehnic, sau Slug in Engleza, e generat automat folosing butonul din partea dreapta',
            options: {
                source: 'title',
                maxLength: 96
            }
        },
        {
            name: 'publishedAt',
            type: 'datetime',
            title: 'Data publicarii',
            description: 'Data publicarii poate fi folosita si pentru a programa o publicare in viitor'
        },
        {
            // One of the five fixed categories (schemas/categories.js). Needed
            // for every dated article; pages (no date) have none.
            name: 'category',
            type: 'string',
            title: 'Categorie',
            description: 'Subiectul principal al articolului. ' +
                CATEGORIES.map((c) => `${c.title}: ${c.description}.`).join(' '),
            options: {
                list: CATEGORIES.map(({ title, value }) => ({ title, value })),
                layout: 'radio'
            },
            // A warning until the existing articles are classified; then an
            // error (TODO.md, Categories)
            validation: (Rule) =>
                Rule.custom((value, { document }) =>
                    !document?.publishedAt || value ? true : 'Alege categoria articolului'
                ).warning()
        },
        {
            name: 'pinned',
            type: 'boolean',
            title: 'Pozitie permanenta sus',
            description: 'Daca optiunea e activata, articolul ramane in pozitia de sus-dreapta pana la dezactivarea optiunii'
        },
        {
            name: 'advert',
            type: 'boolean',
            title: 'Advertorial',
            description: 'Daca optiunea e activata, articolul este tratat ca si publicitate si marcat corespunzator'
        },
        {
            name: 'mainImage',
            type: 'mainImage',
            title: 'Imaginea principala a articolului'
        },
        {
            name: 'excerpt',
            type: 'excerptPortableText',
            title: 'Chapeau',
            description:
                'Paragraf de 3-4 randuri, rezumat sau introducere, afisat in pagina principala'
        },
        {
            name: 'authors',
            title: 'Autor',
            type: 'array',
            of: [
                {
                    type: 'authorReference'
                }
            ]
        },
        {
            // The old categories (references to "category" documents, e.g.
            // "Arhiva"); replaced by `category` above, kept until the site no
            // longer reads them
            name: 'categories',
            type: 'array',
            title: 'Categorie (veche)',
            hidden: true,
            of: [
                {
                    type: 'reference',
                    to: {
                        type: 'category'
                    }
                }
            ]
        },
        {
            name: 'body',
            type: 'bodyPortableText',
            title: 'Textul articolului'
        }
    ],
    orderings: [
        {
            name: 'publishingDateAsc',
            title: 'Publishing date new–>old',
            by: [
                {
                    field: 'publishedAt',
                    direction: 'asc'
                },
                {
                    field: 'title',
                    direction: 'asc'
                }
            ]
        },
        {
            name: 'publishingDateDesc',
            title: 'Publishing date old->new',
            by: [
                {
                    field: 'publishedAt',
                    direction: 'desc'
                },
                {
                    field: 'title',
                    direction: 'asc'
                }
            ]
        }
    ],
    preview: {
        select: {
            title: 'title',
            publishedAt: 'publishedAt',
            slug: 'slug',
            category: 'category',
            media: 'mainImage'
        },
        // Subtitle: the publication date, or - for an article without one -
        // that it is a page (like Politica de cookies, Despre noi): such
        // articles never appear in the news lists, archive or sitemap.
        // A dated article also shows its category, or that it has none yet.
        prepare({ title = 'Fără titlu', publishedAt, slug = {}, category, media }) {
            const date = publishedAt ? new Date(publishedAt) : null
            const subtitle = date && !Number.isNaN(date.getTime())
                ? `${format(date, 'd.M.yyyy HH:mm')} · ${categoryTitle(category) || 'fără categorie'}`
                : `Pagină fără dată (/${slug.current || '…'})`
            return { title, media, subtitle }
        }
    }
}
