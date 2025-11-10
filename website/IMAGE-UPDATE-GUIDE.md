# How to Update Images in Sanity CMS

There are **two main ways** to update images in your Sanity CMS:

## 🖼️ Method 1: Using Sanity Studio (Visual Editor) - **Easiest**

### Option A: Sanity Studio Cloud (Web-based)

1. **Access Sanity Studio:**
   - Go to https://sanity.io/manage
   - Click on your project
   - Click "Open Studio" (or visit the Studio URL shown)

2. **Edit an Existing Project:**
   - Click on "Projects" in the left sidebar
   - Click on the project you want to edit
   - Find the image field you want to update:
     - **Featured Image** - Single image displayed prominently
     - **Project Images** - Gallery of multiple images

3. **Update Featured Image:**
   - Click the "Featured Image" field
   - Click the existing image or the upload area
   - **To replace:** Click the image → Click "Replace" → Upload new image
   - **To add:** Click "Upload" → Select image from your computer
   - Add alt text for accessibility
   - Click "Upload" and wait for it to process

4. **Update Project Images Gallery:**
   - Scroll to "Project Images" section
   - **To add:** Click "Add item" → Upload new image
   - **To remove:** Click the image → Click "Remove"
   - **To reorder:** Drag images to reorder them
   - **To replace:** Click image → Click "Replace" → Upload new image

5. **Save Changes:**
   - Click "Publish" in the top right
   - Your changes will appear on your website within seconds (CDN cache)

### Option B: Local Sanity Studio

If you installed Sanity Studio locally:

```bash
# Navigate to your Sanity Studio directory (if separate)
cd sanity-studio

# Start Sanity Studio
npx sanity start

# Or if you have a script:
npm run dev
```

Then follow the same steps as above in your browser (usually at `http://localhost:3333`)

---

## 💻 Method 2: Programmatic Updates (API)

If you want to update images programmatically via code:

### Update via Sanity Client

Create a helper script or API route:

```typescript
// lib/sanity-update.ts
import { client } from './sanity';

export async function updateProjectImage(
  projectId: string,
  imageFile: File,
  imageType: 'featuredImage' | 'images',
  altText?: string
) {
  // First, upload the image asset
  const imageAsset = await client.assets.upload('image', imageFile, {
    filename: imageFile.name,
  });

  // Then update the project document
  if (imageType === 'featuredImage') {
    await client
      .patch(projectId)
      .set({
        featuredImage: {
          _type: 'image',
          asset: {
            _type: 'reference',
            _ref: imageAsset._id,
          },
          alt: altText || '',
        },
      })
      .commit();
  } else {
    // For multiple images, append to array
    await client
      .patch(projectId)
      .append('images', [
        {
          _type: 'image',
          asset: {
            _type: 'reference',
            _ref: imageAsset._id,
          },
          alt: altText || '',
        },
      ])
      .commit();
  }
}
```

### Example API Route for Image Upload

```typescript
// app/api/projects/[id]/image/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { client } from '@/lib/sanity';

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const formData = await request.formData();
    const file = formData.get('image') as File;
    const imageType = formData.get('type') as 'featuredImage' | 'images';
    const altText = formData.get('alt') as string;

    if (!file) {
      return NextResponse.json({ error: 'No file provided' }, { status: 400 });
    }

    // Upload image to Sanity
    const imageAsset = await client.assets.upload('image', file, {
      filename: file.name,
    });

    // Update project
    if (imageType === 'featuredImage') {
      await client
        .patch(id)
        .set({
          featuredImage: {
            _type: 'image',
            asset: {
              _type: 'reference',
              _ref: imageAsset._id,
            },
            alt: altText || '',
          },
        })
        .commit();
    } else {
      await client
        .patch(id)
        .append('images', [
          {
            _type: 'image',
            asset: {
              _type: 'reference',
              _ref: imageAsset._id,
            },
            alt: altText || '',
          },
        ])
        .commit();
    }

    return NextResponse.json({ success: true, assetId: imageAsset._id });
  } catch (error) {
    console.error('Error uploading image:', error);
    return NextResponse.json(
      { error: 'Failed to upload image' },
      { status: 500 }
    );
  }
}
```

---

## 🎨 Image Best Practices

### Supported Formats
- ✅ JPEG, PNG, GIF, WebP
- ✅ Maximum file size: 10MB (free tier) or 20MB (paid)
- ✅ Sanity automatically optimizes images to WebP format

### Image Optimization
Sanity automatically:
- Optimizes images for web delivery
- Provides responsive image URLs
- Serves images via CDN
- Allows on-the-fly transformations

### Using Image Transformations

Your code already uses image transformations:

```typescript
// From lib/sanity.ts
urlFor(image)
  .width(600)
  .height(400)
  .url()
```

You can also add:
- `.quality(80)` - Adjust quality (1-100)
- `.format('webp')` - Force format
- `.blur(20)` - Add blur effect
- `.rect(x, y, width, height)` - Crop image

---

## 🔄 Quick Reference

### Replace Featured Image
1. Open project in Sanity Studio
2. Click "Featured Image"
3. Click existing image → "Replace"
4. Upload new image
5. Add alt text
6. Click "Publish"

### Add Image to Gallery
1. Open project in Sanity Studio
2. Scroll to "Project Images"
3. Click "Add item"
4. Upload image
5. Add alt text
6. Click "Publish"

### Remove Image
1. Open project in Sanity Studio
2. Find image in gallery
3. Click image → "Remove"
4. Click "Publish"

### Reorder Images
1. Open project in Sanity Studio
2. In "Project Images" section
3. Drag images to reorder
4. Click "Publish"

---

## 🐛 Troubleshooting

**Images not showing up on website?**
- Make sure you clicked "Publish" (not just "Save as draft")
- Check browser cache (hard refresh: Cmd+Shift+R or Ctrl+Shift+R)
- Verify your `.env.local` has correct Project ID

**Image upload fails?**
- Check file size (under 10MB for free tier)
- Verify file format (JPEG, PNG, GIF, WebP)
- Check internet connection

**Want to replace multiple images?**
- You can select multiple files when uploading
- Or drag and drop multiple images at once

---

## 📚 Additional Resources

- [Sanity Image Assets Docs](https://www.sanity.io/docs/image-assets)
- [Sanity Image URLs](https://www.sanity.io/docs/image-urls)
- [Sanity Studio Guide](https://www.sanity.io/docs/sanity-studio)



