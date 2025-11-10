# Sanity Studio

This is the Sanity Studio for managing Guycorp portfolio projects.

## 🚀 Quick Start

### 1. Install Dependencies

```bash
npm install
```

### 2. Set Up Environment Variables

Copy `.env.example` to `.env`:

```bash
cp .env.example .env
```

Then edit `.env` and add your Sanity Project ID:
- Get your Project ID from https://sanity.io/manage
- It should match the `NEXT_PUBLIC_SANITY_PROJECT_ID` in your Next.js app's `.env.local`

### 3. Start the Studio

```bash
npm run dev
```

The studio will open at `http://localhost:3333`

### 4. Log In

- First time: You'll be prompted to log in with your Sanity account
- After logging in, you can start adding projects!

## 📝 Adding Projects

1. Click "Projects" in the left sidebar
2. Click "Create new"
3. Fill in the fields:
   - **Title** - Project name (required)
   - **Slug** - Auto-generated from title (required)
   - **Description** - Brief project description
   - **Category** - Select from dropdown
   - **Featured Image** - Main image for the project
   - **Project Images** - Gallery of additional images
   - **Year** - Project year
   - **Location** - Project location
   - **Tags** - Add tags for filtering
   - **Content** - Rich text content (optional)
4. Click "Publish" when done

## 🖼️ Updating Images

See `IMAGE-UPDATE-GUIDE.md` in the main project folder for detailed instructions.

**Quick steps:**
- Click on a project
- Click the image you want to update
- Click "Replace" → Upload new image
- Add alt text
- Click "Publish"

## 🚢 Deploy Studio (Optional)

To deploy your studio so others can access it:

```bash
npm run deploy
```

This will give you a URL like `https://your-project.sanity.studio`

## 📚 Resources

- [Sanity Studio Docs](https://www.sanity.io/docs/sanity-studio)
- [Schema Documentation](https://www.sanity.io/docs/schema-types)



