# Sanity Schema Configuration

## Setup Instructions

1. **Create a Sanity project:**
   - Go to https://sanity.io/manage
   - Create a new project
   - Copy your Project ID and Dataset name

2. **Add environment variables:**
   - Copy `.env.local.example` to `.env.local`
   - Add your Sanity credentials

3. **Install Sanity Studio (optional, for visual editing):**
   ```bash
   npm install -g @sanity/cli
   sanity init
   ```

## Project Schema

Add this schema to your Sanity Studio (`schemas/project.js`):

```javascript
export default {
  name: 'project',
  title: 'Project',
  type: 'document',
  fields: [
    {
      name: 'title',
      title: 'Title',
      type: 'string',
      validation: Rule => Rule.required()
    },
    {
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: {
        source: 'title',
        maxLength: 96,
      },
      validation: Rule => Rule.required()
    },
    {
      name: 'description',
      title: 'Description',
      type: 'text',
      rows: 4
    },
    {
      name: 'category',
      title: 'Category',
      type: 'string',
      options: {
        list: [
          {title: 'Construction', value: 'construction'},
          {title: 'Commercial', value: 'commercial'},
          {title: 'Residential', value: 'residential'},
          {title: 'Custom', value: 'custom'}
        ]
      }
    },
    {
      name: 'featuredImage',
      title: 'Featured Image',
      type: 'image',
      options: {
        hotspot: true
      },
      fields: [
        {
          name: 'alt',
          title: 'Alt Text',
          type: 'string'
        }
      ]
    },
    {
      name: 'images',
      title: 'Project Images',
      type: 'array',
      of: [
        {
          type: 'image',
          options: {
            hotspot: true
          },
          fields: [
            {
              name: 'alt',
              title: 'Alt Text',
              type: 'string'
            }
          ]
        }
      ]
    },
    {
      name: 'year',
      title: 'Year',
      type: 'number'
    },
    {
      name: 'location',
      title: 'Location',
      type: 'string'
    },
    {
      name: 'tags',
      title: 'Tags',
      type: 'array',
      of: [{type: 'string'}],
      options: {
        layout: 'tags'
      }
    },
    {
      name: 'content',
      title: 'Content',
      type: 'array',
      of: [
        {
          type: 'block'
        },
        {
          type: 'image',
          fields: [
            {
              name: 'alt',
              title: 'Alt Text',
              type: 'string'
            }
          ]
        }
      ]
    },
    {
      name: 'publishedAt',
      title: 'Published At',
      type: 'datetime'
    }
  ],
  preview: {
    select: {
      title: 'title',
      media: 'featuredImage'
    }
  }
}
```

## Alternative: Use Sanity's Content Lake

You can also use Sanity's Content Lake or Sanity Studio Cloud for a fully hosted solution without local setup.



