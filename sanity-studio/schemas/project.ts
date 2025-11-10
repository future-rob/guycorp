export default {
  name: "project",
  title: "Project",
  type: "document",
  fields: [
    {
      name: "title",
      title: "Title",
      type: "string",
      validation: (Rule: any) => Rule.required(),
    },
    {
      name: "slug",
      title: "Slug",
      type: "slug",
      options: {
        source: "title",
        maxLength: 96,
      },
      validation: (Rule: any) => Rule.required(),
    },
    {
      name: "description",
      title: "Description",
      type: "text",
      rows: 4,
    },
    {
      name: "category",
      title: "Category",
      type: "string",
      options: {
        list: [
          { title: "Construction", value: "construction" },
          { title: "Commercial", value: "commercial" },
          { title: "Residential", value: "residential" },
          { title: "Custom", value: "custom" },
        ],
      },
    },
    {
      name: "featuredImage",
      title: "Featured Image",
      type: "image",
      options: {
        hotspot: true,
      },
      fields: [
        {
          name: "alt",
          title: "Alt Text",
          type: "string",
          description: "Important for SEO and accessibility",
        },
        {
          name: "padding",
          title: "Padding",
          type: "string",
          description:
            "Padding around the image (e.g., '0', '10px', '20px', '30px')",
          options: {
            list: [
              { title: "None (0)", value: "0" },
              { title: "Small (10px)", value: "10px" },
              { title: "Medium (20px)", value: "20px" },
              { title: "Large (30px)", value: "30px" },
              { title: "Extra Large (40px)", value: "40px" },
            ],
          },
          initialValue: "0",
        },
        {
          name: "objectFit",
          title: "Image Fit",
          type: "string",
          description: "How the image should fit in its container",
          options: {
            list: [
              { title: "Cover (fill container)", value: "cover" },
              { title: "Contain (fit entire image)", value: "contain" },
              { title: "Fill (stretch)", value: "fill" },
              { title: "None (original size)", value: "none" },
            ],
          },
          initialValue: "contain",
        },
        {
          name: "aspectRatio",
          title: "Aspect Ratio",
          type: "string",
          description: "Aspect ratio for the image container",
          options: {
            list: [
              { title: "Square (1:1)", value: "1/1" },
              { title: "Landscape (16:9)", value: "16/9" },
              { title: "Portrait (9:16)", value: "9/16" },
              { title: "Standard (4:3)", value: "4/3" },
              { title: "Wide (21:9)", value: "21/9" },
            ],
          },
          initialValue: "16/9",
        },
        {
          name: "width",
          title: "Width",
          type: "string",
          description: "Width of the image in the grid",
          options: {
            list: [
              { title: "Full Width (100%)", value: "full" },
              { title: "Half Width (50%)", value: "1/2" },
            ],
          },
          initialValue: "1/2",
        },
        {
          name: "row",
          title: "Row",
          type: "number",
          description: "Row number for sorting (1, 2, 3, etc.)",
          validation: (Rule: any) => Rule.min(1).integer(),
        },
        {
          name: "height",
          title: "Height (px)",
          type: "number",
          description:
            "Height of the image container in pixels. Leave empty to use aspect ratio.",
          validation: (Rule: any) => Rule.min(0).integer(),
        },
        {
          name: "backgroundColor",
          title: "Background Color",
          type: "string",
          description: "Background color for the image container",
          options: {
            list: [
              { title: "White", value: "white" },
              { title: "Gray 50", value: "gray.50" },
              { title: "Gray 100", value: "gray.100" },
              { title: "Gray 200", value: "gray.200" },
              { title: "Black", value: "black" },
              { title: "Transparent", value: "transparent" },
            ],
          },
          initialValue: "gray.100",
        },
        {
          name: "images",
          title: "Project Images",
          type: "array",
          of: [
            {
              type: "image",
              options: {
                hotspot: true,
              },
              fields: [
                {
                  name: "alt",
                  title: "Alt Text",
                  type: "string",
                  description: "Important for SEO and accessibility",
                },
                {
                  name: "padding",
                  title: "Padding",
                  type: "string",
                  description:
                    "Padding around the image (e.g., '0', '10px', '20px', '30px')",
                  options: {
                    list: [
                      { title: "None (0)", value: "0" },
                      { title: "Small (10px)", value: "10px" },
                      { title: "Medium (20px)", value: "20px" },
                      { title: "Large (30px)", value: "30px" },
                      { title: "Extra Large (40px)", value: "40px" },
                    ],
                  },
                  initialValue: "0",
                },
                {
                  name: "objectFit",
                  title: "Image Fit",
                  type: "string",
                  description: "How the image should fit in its container",
                  options: {
                    list: [
                      { title: "Cover (fill container)", value: "cover" },
                      { title: "Contain (fit entire image)", value: "contain" },
                      { title: "Fill (stretch)", value: "fill" },
                      { title: "None (original size)", value: "none" },
                    ],
                  },
                  initialValue: "contain",
                },
                {
                  name: "aspectRatio",
                  title: "Aspect Ratio",
                  type: "string",
                  description: "Aspect ratio for the image container",
                  options: {
                    list: [
                      { title: "Square (1:1)", value: "1/1" },
                      { title: "Landscape (16:9)", value: "16/9" },
                      { title: "Portrait (9:16)", value: "9/16" },
                      { title: "Standard (4:3)", value: "4/3" },
                      { title: "Wide (21:9)", value: "21/9" },
                    ],
                  },
                  initialValue: "16/9",
                },
                {
                  name: "height",
                  title: "Height (px)",
                  type: "number",
                  description:
                    "Height of the image container in pixels. Leave empty to use aspect ratio.",
                  validation: (Rule: any) => Rule.min(0).integer(),
                },
              ],
            },
          ],
        },
        {
          name: "year",
          title: "Year",
          type: "number",
          validation: (Rule: any) => Rule.min(1900).max(2100),
        },
        {
          name: "location",
          title: "Location",
          type: "string",
        },
        {
          name: "tags",
          title: "Tags",
          type: "array",
          of: [{ type: "string" }],
          options: {
            layout: "tags",
          },
        },
        {
          name: "content",
          title: "Content",
          type: "array",
          of: [
            {
              type: "block",
            },
            {
              type: "image",
              fields: [
                {
                  name: "alt",
                  title: "Alt Text",
                  type: "string",
                },
              ],
            },
          ],
        },
        {
          name: "publishedAt",
          title: "Published At",
          type: "datetime",
          initialValue: () => new Date().toISOString(),
        },
      ],
      preview: {
        select: {
          title: "title",
          media: "featuredImage",
          category: "category",
        },
        prepare(selection: any) {
          const { title, media, category } = selection;
          return {
            title,
            media,
            subtitle: category ? `Category: ${category}` : "No category",
          };
        },
      },
    },
  ],
};
