# CMS Setup Guide - Sanity CMS

This project uses **Sanity CMS** for managing projects and content. Sanity is a headless CMS that provides excellent asset management, flexible schema design, and great Next.js integration.

## ✅ Why Sanity?

- **Excellent asset management** - Built-in image optimization, CDN, and transformations
- **Flexible schema** - Easy to customize for your project needs
- **Great Next.js integration** - Works seamlessly with Next.js App Router
- **Free tier** - Generous free tier for getting started
- **Hosted** - No database setup required
- **Visual editing** - Optional Sanity Studio for content editing

## 🚀 Quick Start

### 1. Create a Sanity Project

1. Go to [sanity.io/manage](https://sanity.io/manage)
2. Sign up or log in
3. Click "Create new project"
4. Choose a project name (e.g., "Guycorp Portfolio")
5. Select a dataset name (default: "production")
6. Copy your **Project ID** (you'll need this)

### 2. Set Up Environment Variables

Create a `.env.local` file in the root directory:

```bash
NEXT_PUBLIC_SANITY_PROJECT_ID=your-project-id-here
NEXT_PUBLIC_SANITY_DATASET=production
NEXT_PUBLIC_SANITY_API_VERSION=2024-11-06
```

### 3. Install Sanity Studio (Optional but Recommended)

For visual editing of your content:

```bash
npx sanity init
```

Follow the prompts and select:
- Use the same project ID from step 1
- Use TypeScript
- Choose a schema template (or start from scratch)

### 4. Add the Project Schema

Create `schemas/project.ts` in your Sanity Studio:

```typescript
export default {
  name: 'project',
  title: 'Project',
  type: 'document',
  fields: [
    {
      name: 'title',
      title: 'Title',
      type: 'string',
      validation: (Rule: any) => Rule.required()
    },
    {
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: {
        source: 'title',
        maxLength: 96,
      },
      validation: (Rule: any) => Rule.required()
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

### 5. Start Your Development Server

```bash
npm run dev
```

Visit `http://localhost:3000/projects` to see your projects page.

## 📝 Adding Projects

1. **Via Sanity Studio:**
   - Run `npx sanity start` (if you installed Sanity Studio locally)
   - Or visit your Sanity Studio URL from the dashboard
   - Create a new "Project" document
   - Fill in the fields and upload images
   - Click "Publish"

2. **Via API (Programmatic):**
   - Use the Sanity client to create projects programmatically
   - See Sanity documentation for API mutations

## 🔄 Alternative CMS Options

If Sanity doesn't work for you, here are alternatives:

### Option 1: Keystatic (File-based, No Database)
- **Pros:** No database needed, Git-based, perfect for Next.js
- **Cons:** Requires Git workflow, less suitable for non-technical users
- **Setup:** `npm install keystatic`

### Option 2: Contentful
- **Pros:** Hosted, great UI, excellent Next.js integration
- **Cons:** More expensive at scale
- **Setup:** `npm install contentful`

### Option 3: Directus
- **Pros:** Self-hostable, modern, great API
- **Cons:** Requires setup/maintenance
- **Setup:** Docker or npm install

### Option 4: Markdown Files (Simplest)
- **Pros:** Zero dependencies, version controlled
- **Cons:** No GUI, manual editing
- **Setup:** Create markdown files in `/content/projects/`

## 🎨 Customization

- **Image Optimization:** Sanity automatically optimizes images via CDN
- **Schema Changes:** Modify `sanity-schema.md` for reference
- **Styling:** Project pages use Tailwind CSS - customize as needed
- **Rich Content:** Add `@portabletext/react` for rich text rendering

## 📚 Resources

- [Sanity Documentation](https://www.sanity.io/docs)
- [Next.js + Sanity Guide](https://www.sanity.io/guides/nextjs-app-router)
- [Sanity Image URLs](https://www.sanity.io/docs/image-urls)



