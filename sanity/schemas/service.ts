import {defineField, defineType} from 'sanity'

/**
 * Service — website /services page par dikhne wali service.
 * Sirf wahi likhein jo confirm hai; price/saving ka koi number yahan nahi hai,
 * quote survey + bill review ke baad hi diya jata hai.
 */
export default defineType({
  name: 'service',
  title: 'Service',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
      description: 'Service ka naam, jaise website par dikhana hai.',
      validation: (Rule) => Rule.required().max(120),
    }),
    defineField({
      name: 'slug',
      title: 'Slug (URL)',
      type: 'slug',
      options: {source: 'title', maxLength: 96},
      description: 'Title se auto banta hai — "Generate" dabayein. Baad mein badlein mat, purana link toot jayega.',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'category',
      title: 'Category',
      type: 'string',
      options: {
        list: [
          {title: 'Industrial', value: 'industrial'},
          {title: 'Commercial', value: 'commercial'},
          {title: 'Trading', value: 'trading'},
        ],
        layout: 'radio',
      },
      initialValue: 'industrial',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'description',
      title: 'Description',
      type: 'text',
      rows: 5,
      description: 'Service kya hai, kis ke liye hai — simple shabdon mein. Koi saving/payback ka pakka number na likhein.',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'processSteps',
      title: 'Process Steps',
      type: 'array',
      description: 'Kaam kis order mein hota hai — har step alag add karein.',
      of: [
        {
          type: 'object',
          name: 'processStep',
          title: 'Step',
          fields: [
            defineField({
              name: 'title',
              title: 'Step Title',
              type: 'string',
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: 'description',
              title: 'Step Detail (optional)',
              type: 'text',
              rows: 2,
            }),
          ],
          preview: {select: {title: 'title', subtitle: 'description'}},
        },
      ],
    }),
    defineField({
      name: 'image',
      title: 'Image',
      type: 'image',
      options: {hotspot: true},
      description: 'Real photo lagayein. Photo na ho to khaali chhodein — website demo image dikhayegi.',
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
      description: 'Chhoti video file upload karein, YA neeche Video URL dein — dono mein se ek hi kaafi hai.',
    }),
    defineField({
      name: 'videoUrl',
      title: 'Video URL (YouTube link)',
      type: 'url',
      description: 'YouTube video ka link. Video file upload ki hai to ye khaali chhodein.',
      validation: (Rule) => Rule.uri({scheme: ['https']}),
    }),
    defineField({
      name: 'faqs',
      title: 'FAQs',
      type: 'array',
      description: 'Is service ke aam sawaal-jawaab. Khaali chhoda to website ke standard FAQs dikhenge.',
      of: [
        {
          type: 'object',
          name: 'faq',
          title: 'FAQ',
          fields: [
            defineField({
              name: 'question',
              title: 'Question',
              type: 'string',
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: 'answer',
              title: 'Answer',
              type: 'text',
              rows: 3,
              validation: (Rule) => Rule.required(),
            }),
          ],
          preview: {select: {title: 'question', subtitle: 'answer'}},
        },
      ],
    }),
    defineField({
      name: 'ctaText',
      title: 'CTA Button Text',
      type: 'string',
      description: 'Button par kya likha ho. Khaali chhoda to standard enquiry button dikhega.',
    }),
    defineField({
      name: 'ctaLink',
      title: 'CTA Link',
      type: 'string',
      description: 'Button kahan le jaye — /contact ya pura https:// link (jaise WhatsApp link).',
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
      title: 'Active (website par dikhayein)',
      type: 'boolean',
      initialValue: true,
      description: 'OFF karne se service website se hat jayegi, delete nahi hogi.',
    }),
  ],
  preview: {
    select: {title: 'title', category: 'category', active: 'active', media: 'image'},
    prepare({title, category, active, media}) {
      return {
        title,
        subtitle: `${category || 'no category'}${active === false ? ' — inactive' : ''}`,
        media,
      }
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
