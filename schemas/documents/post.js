import { format } from 'date-fns'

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
            name: 'categories',
            type: 'array',
            title: 'Categorie',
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
            media: 'mainImage'
        },
        // Subtitle: the publication date, or - for an article without one -
        // that it is a page (like Politica de cookies, Despre noi): such
        // articles never appear in the news lists, archive or sitemap.
        prepare({ title = 'Fără titlu', publishedAt, slug = {}, media }) {
            const date = publishedAt ? new Date(publishedAt) : null
            const subtitle = date && !Number.isNaN(date.getTime())
                ? format(date, 'd.M.yyyy HH:mm')
                : `Pagină fără dată (/${slug.current || '…'})`
            return { title, media, subtitle }
        }
    }
}
