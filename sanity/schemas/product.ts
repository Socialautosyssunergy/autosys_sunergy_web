import {defineField, defineType} from 'sanity'

/**
 * Product — trading / dealer supply catalogue (/products page).
 * Default price mode "price-on-request" hai: rate aur stock enquiry par hi
 * confirm hota hai. Price tabhi bharein jab woh publish karna confirm ho.
 */
export default defineType({
  name: 'product',
  title: 'Product',
  type: 'document',
  fields: [
    defineField({
      name: 'name',
      title: 'Product Name',
      type: 'string',
      validation: (Rule) => Rule.required().max(160),
    }),
    defineField({
      name: 'slug',
      title: 'Slug (URL)',
      type: 'slug',
      options: {source: 'name', maxLength: 96},
      description: 'Naam se auto banta hai — "Generate" dabayein. Baad mein badlein mat, purana link toot jayega.',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'brand',
      title: 'Brand',
      type: 'string',
      description: 'Jaise Novasys, Avaada, Microtek. Brand filter isi se banta hai — spelling har product mein ek jaisi rakhein.',
    }),
    defineField({
      name: 'category',
      title: 'Category',
      type: 'string',
      options: {
        list: [
          {title: 'Solar Panels', value: 'solar-panels'},
          {title: 'Inverters', value: 'inverters'},
          {title: 'GI Structure', value: 'mounting'},
          {title: 'Batteries', value: 'batteries'},
          {title: 'Accessories', value: 'accessories'},
          {title: 'Monitoring', value: 'monitoring'},
        ],
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'description',
      title: 'Description',
      type: 'text',
      rows: 4,
      description: 'Product kya hai, kis kaam aata hai — sirf confirm jaankari likhein.',
    }),
    defineField({
      name: 'specs',
      title: 'Specs',
      type: 'array',
      description: 'Har spec alag add karein — jaise Label: Capacity, Value: 550W.',
      of: [
        {
          type: 'object',
          name: 'spec',
          title: 'Spec',
          fields: [
            defineField({
              name: 'label',
              title: 'Label',
              type: 'string',
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: 'value',
              title: 'Value',
              type: 'string',
              validation: (Rule) => Rule.required(),
            }),
          ],
          preview: {
            select: {title: 'label', subtitle: 'value'},
          },
        },
      ],
    }),
    defineField({
      name: 'image',
      title: 'Image',
      type: 'image',
      options: {hotspot: true},
      description: 'Official brand product photo yahan upload karein (brand media kit / authorised distributor material se). Photo na ho to khaali chhodein — website labelled demo image dikhayegi.',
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
      name: 'imageCredit',
      title: 'Image Source Credit (chhota credit)',
      type: 'string',
      description: 'Official brand photo lagayein to credit likhein, jaise "Image: Microtek (official)". Photo ke neeche chhota dikhega.',
    }),
    defineField({
      name: 'datasheetUrl',
      title: 'Official Source / Datasheet Link (sirf credit)',
      type: 'url',
      description: 'Brand ki official datasheet/listing ka link. Website par sirf chhota source credit dikhega — user brand website par redirect NAHI hoga, enquiry Autosys ko hi aayegi.',
      validation: (Rule) => Rule.uri({scheme: ['https']}),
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
      name: 'priceMode',
      title: 'Price Mode',
      type: 'string',
      options: {
        list: [
          {title: 'Price on request', value: 'price-on-request'},
          {title: 'Show price', value: 'price'},
        ],
        layout: 'radio',
      },
      initialValue: 'price-on-request',
      description: 'Default "Price on request" rakhein — rate enquiry par confirm hota hai.',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'price',
      title: 'Price (₹)',
      type: 'number',
      description: 'Sirf tab bharein jab Price Mode = "Show price" ho aur rate publish karna confirm ho.',
      hidden: ({parent}) => parent?.priceMode !== 'price',
      validation: (Rule) =>
        Rule.min(0).custom((value, context) => {
          const parent = context.parent as {priceMode?: string} | undefined
          if (parent?.priceMode === 'price' && (value === undefined || value === null)) {
            return 'Price Mode "Show price" hai — price bharein, ya mode "Price on request" karein.'
          }
          return true
        }),
    }),
    defineField({
      name: 'dealerCtaText',
      title: 'Dealer Enquiry Button Text',
      type: 'string',
      description: 'Button par kya likha ho. Khaali chhoda to standard WhatsApp rate/stock button dikhega.',
    }),
    defineField({
      name: 'dealerCtaLink',
      title: 'Dealer Enquiry Link',
      type: 'string',
      description: 'Button kahan le jaye — /contact ya pura https:// link (jaise WhatsApp link). Khaali chhoda to WhatsApp enquiry khulegi.',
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
      description: 'OFF karne se product website se hat jayega, delete nahi hoga.',
    }),
  ],
  preview: {
    select: {title: 'name', brand: 'brand', category: 'category', active: 'active', media: 'image'},
    prepare({title, brand, category, active, media}) {
      return {
        title,
        subtitle: `${[brand, category].filter(Boolean).join(' · ') || 'no brand/category'}${
          active === false ? ' — inactive' : ''
        }`,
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
        {field: 'name', direction: 'asc'},
      ],
    },
  ],
})
