"use client";

import { Box } from "@chakra-ui/react";
import HeaderContent from "./components/HeaderContent";
import MainContent from "./components/MainConent";
import FooterContent from "./components/FooterContent";

export default function Home() {
  return (
    <Box minH="100vh" display="flex" flexDirection="column">
      {/* Top Section - Header */}
      <HeaderContent />
      {/* Main Content */}
      <MainContent />
      {/* Bottom Section - Footer */}
      <FooterContent />
    </Box>
  );
}
