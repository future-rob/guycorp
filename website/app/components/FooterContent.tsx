import { Box, Text, Heading, Span } from "@chakra-ui/react";
import Image from "next/image";

export default function FooterContent() {
  return (
    <Box
      as="footer"
      position="relative"
      h={{ base: "600px", md: "700px" }}
      overflow="hidden"
    >
      {/* Background Image */}
      <Box position="absolute" inset={0}>
        <Image
          src="/images/truck.png"
          alt="Construction site with pickup truck"
          fill
          style={{ objectFit: "cover" }}
          priority
        />
        {/* Overlay for better text readability */}
        <Box
          position="absolute"
          inset={0}
          bgGradient="linear(to-t, blackAlpha.600, blackAlpha.300, transparent)"
        />
      </Box>

      {/* Text Overlays */}
      <Box
        position="relative"
        zIndex={10}
        h="100%"
        p={{ base: 8, md: 12, lg: 16 }}
      >
        {/* Greeting - Top Left */}
        <Box
          position="absolute"
          top={{ base: 8, md: 12, lg: 16 }}
          left={{ base: 8, md: 12, lg: 16 }}
        >
          <Heading
            as="h3"
            color="white"
            fontSize={{ base: "6xl", md: "7xl", lg: "8xl" }}
            fontWeight="bold"
          >
            Hello.
          </Heading>
        </Box>

        {/* Contact Information - Top Right */}
        <Box
          position="absolute"
          top={{ base: 8, md: 12, lg: 16 }}
          right={{ base: 8, md: 12, lg: 16 }}
          textAlign="left"
          maxW={{ base: "200px", md: "300px", lg: "600px" }}
        >
          <Text color="white" fontSize={{ base: "sm", md: "base" }} mb={2}>
            If you are interested in working with the Guycorp® team in any
            capacity, please don&apos;t hesitate.
            <Span style={{ fontWeight: "bold" }}>info@guycorp.co</Span> •{" "}
            <Span style={{ fontWeight: "normal" }}>Toll free</Span> •
            <Span style={{ fontWeight: "bold" }}>800-709-0354</Span>
          </Text>
        </Box>

        {/* Copyright - Bottom Left */}
        <Box
          position="absolute"
          bottom={{ base: 8, md: 12, lg: 16 }}
          left={{ base: 8, md: 12, lg: 16 }}
        >
          <Text color="white" fontSize={{ base: "xs", md: "sm" }}>
            ©2024 Guycorp® Global Inc.
          </Text>
        </Box>
      </Box>
    </Box>
  );
}
