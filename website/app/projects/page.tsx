"use client";

import { getProjects, type Project } from "@/lib/sanity";
import Image from "next/image";
import Link from "next/link";
import { urlFor } from "@/lib/sanity";
import { useEffect, useState } from "react";
import { Box, Text, Flex, Spinner } from "@chakra-ui/react";
import GuycorpTypeButton from "@/app/components/GuycorpTypeButton";

export default function ProjectsPage() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchProjects() {
      try {
        setLoading(true);
        setError(null);
        const data = await getProjects();
        setProjects(data);
      } catch (err) {
        console.error("Error fetching projects:", err);
        const errorMessage =
          err instanceof Error
            ? err.message
            : "Failed to load projects. Please check your Sanity configuration.";
        setError(errorMessage);
      } finally {
        setLoading(false);
      }
    }

    fetchProjects();
  }, []);

  // Collect all images from projects (featured images + project images)
  const allImages = projects
    .flatMap((project) => {
      const images: Array<{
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
      }> = [];

      if (project.featuredImage) {
        images.push(project.featuredImage);
      }

      if (project.images && project.images.length > 0) {
        images.push(...project.images);
      }

      return images;
    })
    .sort((a, b) => {
      // Sort by row number (1, 2, 3, etc.)
      // If row is not set, treat as Infinity (put at end)
      const rowA = a.row ?? Infinity;
      const rowB = b.row ?? Infinity;
      return rowA - rowB;
    });

  return (
    <Box minH="100vh" bg="white">
      {/* Header */}
      <Box
        as="header"
        bg="white"
        borderBottom="1px"
        borderColor="gray.200"
        py={6}
      >
        <Box maxW="7xl" px={{ base: 6, md: 12, lg: 24 }} mx="auto">
          <Flex justify="space-between" align="center">
            <Link href="/" style={{ textDecoration: "none" }}>
              <GuycorpTypeButton />
            </Link>
            <Text color="gray.700" fontSize="md" fontWeight="medium">
              Construction / Commercial
            </Text>
          </Flex>
        </Box>
      </Box>

      {/* Images Grid */}
      <Box py={16}>
        <Box maxW="7xl" w="100%" px={{ base: 6, md: 12, lg: 24 }} mx="auto">
          {loading ? (
            <Box textAlign="center" py={16}>
              <Spinner size="xl" color="#1a2d4a" />
              <Text color="gray.500" fontSize="lg" mt={4}>
                Loading projects...
              </Text>
            </Box>
          ) : error ? (
            <Box textAlign="center" py={16}>
              <Text color="red.500" fontSize="lg" mb={4}>
                {error}
              </Text>
              <Text color="gray.400" fontSize="sm">
                Please try refreshing the page.
              </Text>
            </Box>
          ) : allImages.length === 0 ? (
            <Box textAlign="center" py={16}>
              <Text color="gray.500" fontSize="lg" mb={4}>
                No images found.
              </Text>
              <Text color="gray.400" fontSize="sm">
                Add images to your projects in Sanity to see them here.
              </Text>
            </Box>
          ) : (
            <Box
              display="grid"
              gridTemplateColumns={{ base: "1fr", md: "repeat(2, 1fr)" }}
              gap={4}
              alignItems="center"
            >
              {allImages.map((image, index) => {
                const padding = image.padding || "0";
                const objectFit = image.objectFit || "contain";
                const aspectRatio = image.aspectRatio || "16/9";
                const width = image.width || "1/2";
                const height =
                  image.height !== undefined ? image.height : undefined; // number in pixels or undefined
                const backgroundColor = image.backgroundColor || "gray.100";

                return (
                  <Box
                    key={`${image.asset?._ref || index}`}
                    bg="white"
                    gridColumn={
                      width === "full"
                        ? { base: "1 / -1", md: "1 / -1" }
                        : undefined
                    }
                    w={width === "full" ? "100vw" : undefined}
                    position={width === "full" ? "relative" : undefined}
                    style={{
                      padding: padding,
                      ...(width === "full"
                        ? {
                            left: "50%",
                            right: "50%",
                            marginLeft: "-50vw",
                            marginRight: "-50vw",
                          }
                        : {}),
                    }}
                  >
                    {/* Debug indicator - remove after testing */}

                    <Box
                      maxW="1090px"
                      mx="auto"
                      position="relative"
                      w="100%"
                      bg={backgroundColor}
                      overflow="hidden"
                      h={height}
                      style={{
                        aspectRatio: height ? undefined : aspectRatio,
                      }}
                    >
                      <Image
                        src={urlFor(image).url()}
                        alt={image.alt || "Project image"}
                        fill
                        style={{
                          objectFit: objectFit as
                            | "cover"
                            | "contain"
                            | "fill"
                            | "none",
                        }}
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      />
                    </Box>
                  </Box>
                );
              })}
            </Box>
          )}
        </Box>
      </Box>
    </Box>
  );
}
