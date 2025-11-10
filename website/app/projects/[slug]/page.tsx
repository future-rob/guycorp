import { getProjectBySlug, getProjects } from "@/lib/sanity";
import Image from "next/image";
import Link from "next/link";
import { urlFor } from "@/lib/sanity";
import { notFound } from "next/navigation";
import {
  Box,
  Container,
  Heading,
  Text,
  Badge,
  SimpleGrid,
  Wrap,
  WrapItem,
} from "@chakra-ui/react";

export async function generateStaticParams() {
  const projects = await getProjects();
  return projects.map((project) => ({
    slug: project.slug.current,
  }));
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  return (
    <Box minH="100vh" bg="white">
      {/* Header */}
      <Box
        as="header"
        bg="#1a2d4a"
        color="white"
        py={8}
        px={{ base: 6, md: 12, lg: 24 }}
      >
        <Container maxW="7xl">
          <Link
            href="/projects"
            style={{
              fontSize: "1.125rem",
              textDecoration: "none",
              display: "inline-block",
            }}
            className="back-link"
          >
            ← Back to Projects
          </Link>
          <Heading
            as="h1"
            fontSize={{ base: "4xl", md: "5xl" }}
            fontWeight="bold"
            mt={4}
          >
            {project.title}
          </Heading>
        </Container>
      </Box>

      {/* Project Content */}
      <Container maxW="4xl" px={{ base: 6, md: 12, lg: 24 }} py={16}>
        {/* Project Meta */}
        <Wrap mb={8} fontSize="sm" color="gray.600">
          {project.category && (
            <WrapItem>
              <Badge bg="gray.100" px={3} py={1} borderRadius="md">
                {project.category}
              </Badge>
            </WrapItem>
          )}
          {project.year && (
            <WrapItem>
              <Badge bg="gray.100" px={3} py={1} borderRadius="md">
                {project.year}
              </Badge>
            </WrapItem>
          )}
          {project.location && (
            <WrapItem>
              <Badge bg="gray.100" px={3} py={1} borderRadius="md">
                📍 {project.location}
              </Badge>
            </WrapItem>
          )}
          {project.tags && project.tags.length > 0 && (
            <>
              {project.tags.map((tag) => (
                <WrapItem key={tag}>
                  <Badge
                    bg="#fef9c3"
                    color="#166534"
                    px={3}
                    py={1}
                    borderRadius="md"
                  >
                    {tag}
                  </Badge>
                </WrapItem>
              ))}
            </>
          )}
        </Wrap>

        {/* Featured Image */}
        {project.featuredImage && (
          <Box
            position="relative"
            w="100%"
            h={{ base: "400px", md: "600px" }}
            bg="gray.100"
            borderRadius="lg"
            overflow="hidden"
            mb={12}
          >
            <Image
              src={urlFor(project.featuredImage).width(1200).height(800).url()}
              alt={project.featuredImage.alt || project.title}
              fill
              style={{ objectFit: "cover" }}
              priority
              sizes="(max-width: 768px) 100vw, 1200px"
            />
          </Box>
        )}

        {/* Description */}
        {project.description && (
          <Box mb={12}>
            <Text color="gray.700" fontSize="lg" lineHeight="relaxed">
              {project.description}
            </Text>
          </Box>
        )}

        {/* Project Images Gallery */}
        {project.images && project.images.length > 0 && (
          <Box mb={12}>
            <Heading
              as="h2"
              fontSize="2xl"
              fontWeight="semibold"
              color="gray.900"
              mb={6}
            >
              Project Images
            </Heading>
            <SimpleGrid columns={{ base: 1, md: 2 }}>
              {project.images.map((image, index) => (
                <Box
                  key={index}
                  position="relative"
                  w="100%"
                  h={{ base: "64", md: "80" }}
                  bg="gray.100"
                  borderRadius="lg"
                  overflow="hidden"
                >
                  <Image
                    src={urlFor(image).width(800).height(600).url()}
                    alt={image.alt || `${project.title} - Image ${index + 1}`}
                    fill
                    style={{ objectFit: "cover" }}
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                </Box>
              ))}
            </SimpleGrid>
          </Box>
        )}

        {/* Rich Content */}
        {project.content && (
          <Box>
            {/* You can add a rich text renderer here if needed */}
            <Box color="gray.700">
              {/* Placeholder for rich content rendering */}
            </Box>
          </Box>
        )}
      </Container>
    </Box>
  );
}
