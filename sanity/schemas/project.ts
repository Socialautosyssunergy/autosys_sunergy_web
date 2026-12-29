import {defineField, defineType} from 'sanity'

/**
 * Project — Studio ke "Projects" section ke liye minimal schema.
 * Sirf real, confirm project hi add karein; koi count/rating yahan nahi hai.
 * (Website /projects page abhi static hai — ye schema sirf content rakhne ke liye hai.)
 */
export default defineType({
  name: 'project',
  title: 'Project',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
      validation: (Rule) => Rule.required().max(140),
    }),
    defineField({
      name: 'slug',
      title: 'Slug (URL)',
      type: 'slug',
      options: {source: 'title', maxLength: 96},
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'description',
      title: 'Description',
      type: 'text',
      rows: 4,
      description: 'Project kya tha — sirf confirm jaankari likhein.',
    }),
    defineField({
      name: 'image',
      title: 'Image',
      type: 'image',
      options: {hotspot: true},
      fields: [
        defineField({
          name: 'alt',
          title: 'Alt Text (photo mein kya hai)',
          type: 'string',
          validation: (Rule) => Rule.required(),
        }),
      ],
    }),
    defineField({
      name: 'videoFile',
      title: 'Video File (upload)',
      type: 'file',
      options: {accept: 'video/*'},
    }),
    defineField({
      name: 'videoUrl',
      title: 'Video URL (YouTube link)',
      type: 'url',
      validation: (Rule) => Rule.uri({scheme: ['https']}),
    }),
    defineField({
      name: 'order',
      title: 'Order (chhota number = pehle)',
      type: 'number',
      initialValue: 0,
      validation: (Rule) => Rule.integer().min(0),
    }),
    defineField({
      name: 'active',
      title: 'Active',
      type: 'boolean',
      initialValue: true,
    }),
  ],
  preview: {
    select: {title: 'title', active: 'active', media: 'image'},
    prepare({title, active, media}) {
      return {title, subtitle: active === false ? 'inactive' : undefined, media}
    },
  },
  orderings: [
    {
      title: 'Order',
      name: 'orderAsc',
      by: [
        {field: 'order', direction: 'asc'},
        {field: 'title', direction: 'asc'},
      ],
    },
  ],
})
