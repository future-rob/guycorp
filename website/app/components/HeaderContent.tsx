import { Box, Flex, Text, HStack, Button, Link } from "@chakra-ui/react";
import WavingFlag from "./WavingFlag";
import { useState, useEffect } from "react";
import GuycorpTypeButton from "./GuycorpTypeButton";

export default function HeaderContent() {
  const [currentTime, setCurrentTime] = useState("13:36:56");
  const [temperature, setTemperature] = useState<string | null>(null);

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date();
      const hours = now.getHours().toString().padStart(2, "0");
      const minutes = now.getMinutes().toString().padStart(2, "0");
      const seconds = now.getSeconds().toString().padStart(2, "0");
      setCurrentTime(`${hours}:${minutes}:${seconds}`);
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    // Get user's location and fetch weather
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        async (position) => {
          const { latitude, longitude } = position.coords;
          try {
            // Use our API route to proxy the weather request
            const response = await fetch(
              `/api/weather?latitude=${latitude}&longitude=${longitude}`
            );
            const data = await response.json();
            if (data.current?.temperature_2m !== undefined) {
              const temp = Math.round(data.current.temperature_2m);
              setTemperature(`${temp}°`);
            }
          } catch (error) {
            console.error("Failed to fetch weather:", error);
          }
        },
        (error) => {
          console.error("Geolocation error:", error);
          // Fallback: try to get weather by IP (less accurate but works without permission)
          fetchWeatherByIP();
        }
      );
    } else {
      // Fallback: try to get weather by IP
      fetchWeatherByIP();
    }

    async function fetchWeatherByIP() {
      try {
        // Get approximate location from IP via our API route
        const ipResponse = await fetch("/api/location");
        const ipData = await ipResponse.json();
        if (ipData.latitude && ipData.longitude) {
          // Use our API route to proxy the weather request
          const weatherResponse = await fetch(
            `/api/weather?latitude=${ipData.latitude}&longitude=${ipData.longitude}`
          );
          const weatherData = await weatherResponse.json();
          if (weatherData.current?.temperature_2m !== undefined) {
            const temp = Math.round(weatherData.current.temperature_2m);
            setTemperature(`${temp}°`);
          }
        }
      } catch (error) {
        console.error("Failed to fetch weather by IP:", error);
      }
    }
  }, []);

  return (
    <Box
      as="header"
      height="50vh"
      position="relative"
      bg="#1a2d4a"
      overflow="hidden"
    >
      {/* Waving Flag Background */}
      <WavingFlag />

      {/* Top Bar */}
      <Flex
        position="relative"
        zIndex={10}
        justify="space-between"
        align="center"
        px={6}
        py={2}
        color="white"
        fontSize="sm"
      >
        <HStack>
          <Text>Local Conditions</Text>
        </HStack>
        <Text fontFamily="mono">{currentTime}</Text>
        <HStack>
          <Text>{temperature || "..."}</Text>
        </HStack>
      </Flex>

      {/* Button */}
      <Flex position="absolute" bottom={0} left={0} zIndex={10} p={6}>
        <Link href="/projects" style={{ textDecoration: "none" }}>
          <GuycorpTypeButton />
        </Link>
      </Flex>
    </Box>
  );
}
