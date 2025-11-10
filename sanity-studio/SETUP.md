# Sanity Studio Setup Complete! 🎉

Your Sanity Studio has been set up. Follow these steps to get started:

## ✅ What's Been Set Up

- ✅ Package.json with all dependencies
- ✅ Sanity configuration file
- ✅ Project schema (matches your Next.js app)
- ✅ TypeScript configuration
- ✅ Dependencies installed

## 🚀 Next Steps

### 1. Create Environment File

Create a `.env` file in the `sanity-studio` folder:

```bash
cd sanity-studio
touch .env
```

Add your Sanity Project ID:

```bash
# Get this from https://sanity.io/manage
SANITY_STUDIO_PROJECT_ID=your-project-id-here
SANITY_STUDIO_DATASET=production
```

**Important:** Use the same Project ID as your Next.js app's `NEXT_PUBLIC_SANITY_PROJECT_ID`

### 2. Start the Studio

```bash
npm run dev
```

The studio will open at `http://localhost:3333`

### 3. Log In

- First time: You'll be prompted to log in with your Sanity account
- After logging in, you'll see the "Projects" section

### 4. Add Your First Project

1. Click "Projects" in the left sidebar
2. Click "Create new"
3. Fill in:
   - **Title** (required)
   - **Slug** (auto-generated, or edit manually)
   - **Description**
   - **Category** (Construction, Commercial, Residential, or Custom)
   - **Featured Image** (drag & drop or click to upload)
   - **Project Images** (add multiple images)
   - **Year**, **Location**, **Tags** (optional)
4. Click "Publish" (top right)

### 5. View on Your Website

After publishing, visit `http://localhost:3000/projects` in your Next.js app to see your projects!

## 📝 Available Commands

```bash
npm run dev      # Start development server (http://localhost:3333)
npm run start    # Start production server
npm run build    # Build for production
npm run deploy   # Deploy studio to Sanity (get a public URL)
```

## 🎨 Features

- **Image Upload**: Drag & drop images directly
- **Image Hotspot**: Click images to set focal points
- **Rich Text**: Use the content field for formatted text
- **Tags**: Add tags for filtering projects
- **Preview**: See how projects will look

## 🔗 Connecting to Your Next.js App

Make sure your Next.js app's `.env.local` has:

```bash
NEXT_PUBLIC_SANITY_PROJECT_ID=your-project-id-here
NEXT_PUBLIC_SANITY_DATASET=production
```

Use the **same Project ID** in both places!

## 🐛 Troubleshooting

**Studio won't start?**

- Check that `.env` file exists with `SANITY_STUDIO_PROJECT_ID`
- Make sure you're in the `sanity-studio` directory

**Can't see projects on website?**

- Make sure you clicked "Publish" (not just "Save as draft")
- Verify Project ID matches in both `.env` files
- Check browser console for errors

**Need help?**

- [Sanity Studio Docs](https://www.sanity.io/docs/sanity-studio)
- [Sanity Discord](https://slack.sanity.io/)

