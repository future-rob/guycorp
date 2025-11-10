import { Box, Text, Container, VStack, Heading, Grid } from "@chakra-ui/react";

export default function MainContent() {
  return (
    <>
      {/* Middle Section - Main Content */}
      <Box
        as="main"
        bg="white"
        position="relative"
        py={16}
        px={{ base: 6, md: 12, lg: 24 }}
        borderRadius="10px"
      >
        {/* Top Right Label */}
        <Text
          position="absolute"
          top={6}
          right={{ base: 6, md: 12, lg: 24 }}
          color="gray.400"
          fontSize="sm"
        >
          Construction / Commercial
        </Text>

        {/* Content Container */}
        <Container maxW="4xl" pt={8}>
          {/* Company Description */}
          <VStack align="stretch" mb={12} fontSize="3xl">
            <Text color="black" fontSize="base" lineHeight={1.5}>
              Guycorp® Global Inc. is a creative entity offering industrial and
              commercial services. The team is led by Robert Guy and has been in
              practice since 2013.
            </Text>
            <br />
            <Text color="black" fontSize="base" lineHeight={1.5}>
              Our capabilities include General Contracting, Building,
              Fabricating, Design, Commercial Art & Creative Services.
            </Text>
            <br />
            <Text color="black" fontSize="base" lineHeight={1.5}>
              With years of experience in the industry, we specialize in
              residential, commercial, and custom projects, delivering quality
              craftsmanship and exceptional service from start to finish.
              Whether it&apos;s a remodel, new construction, or a renovation,
              our team is dedicated to exceeding client expectations with
              attention to detail, reliability, and professionalism. At Guycorp
              Construction, we build more than just structures—we build lasting
              relationships.
            </Text>
          </VStack>

          {/* Code of Conduct and Philosophy */}
          <Grid
            templateColumns={{ base: "1fr", md: "repeat(2, 1fr)" }}
            gap={8}
            mt={16}
            pt={8}
            borderTop="1px"
            borderColor="gray.200"
          >
            <Box>
              <Heading
                as="h2"
                color="black"
                fontWeight="semibold"
                fontSize="lg"
                mb={4}
              >
                Guycorp®{" "}
                <span style={{ fontWeight: "normal", fontSize: "lg" }}>
                  Code of Conduct
                </span>
              </Heading>
            </Box>
            <Box>
              <Text color="gray.500" fontSize="sm" lineHeight={1.5} mb={4}>
                In a world that is constrained we are here for the freaks in
                response to the fraud, the underbelly of corporate skin. Our
                goal is to strip away the artifice
              </Text>
              <Text color="gray.400" fontSize="xs" lineHeight={5}>
                Look beyond, Join the corps
              </Text>
            </Box>
          </Grid>
        </Container>
      </Box>
    </>
  );
}
