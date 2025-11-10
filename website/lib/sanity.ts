import { createClient } from '@sanity/client';
import imageUrlBuilder from '@sanity/image-url';
import { ImageUrlBuilder } from '@sanity/image-url/lib/types/builder';

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || '';
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || 'production';
const apiVersion = process.env.NEXT_PUBLIC_SANITY_API_VERSION || '2024-11-06';

if (!projectId) {
  console.warn('⚠️ NEXT_PUBLIC_SANITY_PROJECT_ID is not set. Please add it to your .env.local file.');
}

export const client = createClient({
  projectId,
  dataset,
  apiVersion,
  useCdn: true, // Set to false if statically generating pages, using ISR or using the Data Listener
  perspective: 'published', // Only fetch published documents
});

const builder = imageUrlBuilder(client);

export function urlFor(source: any): ImageUrlBuilder {
  return builder.image(source);
}

// Project type definition
export interface Project {
  _id: string;
  _createdAt: string;
  _updatedAt: string;
  title: string;
  slug: {
    current: string;
  };
  description?: string;
  category?: string;
  images?: {
    asset: {
      _ref: string;
      _type: string;
    };
    alt?: string;
    padding?: string;
    objectFit?: string;
    aspectRatio?: string;
    width?: string;
    row?: number;
    height?: number;
    backgroundColor?: string;
  }[];
  featuredImage?: {
    asset: {
      _ref: string;
      _type: string;
    };
    alt?: string;
    padding?: string;
    objectFit?: string;
    aspectRatio?: string;
    width?: string;
    row?: number;
    height?: number;
    backgroundColor?: string;
  };
  year?: number;
  location?: string;
  tags?: string[];
  content?: any; // For rich text content
}

export async function getProjects(): Promise<Project[]> {
  if (!projectId) {
    throw new Error('Sanity Project ID is not configured. Please set NEXT_PUBLIC_SANITY_PROJECT_ID in your .env.local file.');
  }
  
  try {
    return await client.fetch(
      `*[_type == "project"] | order(_createdAt desc) {
        _id,
        _createdAt,
        _updatedAt,
        title,
        slug,
        description,
        category,
        "images": images[]{
          asset->,
          alt,
          padding,
      objectFit,
      aspectRatio,
      width,
      row,
      height,
      backgroundColor
    },
        "featuredImage": featuredImage{
          asset->,
          alt,
          padding,
      objectFit,
      aspectRatio,
      width,
      row,
      height,
      backgroundColor
    },
        year,
        location,
        tags,
        content
      }`
    );
  } catch (error: any) {
    console.error('Error fetching projects from Sanity:', error);
    throw new Error(`Failed to fetch projects: ${error.message || 'Unknown error'}`);
  }
}

export async function getProjectBySlug(slug: string): Promise<Project | null> {
  const projects = await client.fetch(
    `*[_type == "project" && slug.current == $slug][0] {
      _id,
      _createdAt,
      _updatedAt,
      title,
      slug,
      description,
      category,
      "images": images[]{
        asset->,
        alt,
        padding,
      objectFit,
      aspectRatio,
      width,
      row,
      height,
      backgroundColor
    },
      "featuredImage": featuredImage{
        asset->,
        alt,
        padding,
      objectFit,
      aspectRatio,
      width,
      row,
      height,
      backgroundColor
    },
      year,
      location,
      tags,
      content
    }`,
    { slug }
  );
  return projects || null;
}


