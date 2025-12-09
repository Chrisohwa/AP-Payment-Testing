import React, { useEffect, useState } from "react";
import Header from "../layout/Header";
import Footer from "../layout/Footer";
import {
  Box,
  Grid,
  Image,
  useMediaQuery,
  Text,
  VStack,
} from "@chakra-ui/react";
import { useLocation, useNavigate } from "react-router-dom";
import { FaQrcode } from "react-icons/fa6";
import { BiTransfer } from "react-icons/bi";
import { FaRegCreditCard } from "react-icons/fa6";
import { FaHome } from "react-icons/fa";

const PageLayout = ({ children }) => {
  const [isMobile] = useMediaQuery("(max-width: 768px)");
  const { pathname } = useLocation();
  const [active, setActive] = useState(pathname); // Fixed: was const instead of useState
  const navigate = useNavigate();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    setActive(pathname); // Update active tab when pathname changes
  }, [pathname]);

  const menuItems = [
    { label: "Dashboard", icon: FaHome, route: "/" },
    { label: "Card", icon: FaRegCreditCard, route: "/card" },
    { label: "Transfer", icon: BiTransfer, route: "/transfer" },
    { label: "NQR", icon: FaQrcode, route: "/nqr" },
  ];

  const handleNavigation = (route) => {
    setActive(route);
    navigate(route);
  };

  return (
    <Box minH="100vh" w="full" color="#010725" bg="#fff">
      <Image
        src="/images/landing/main.png"
        position="fixed"
        top="0"
        left="0"
        w="100%"
        objectFit="unset"
        h={{ base: "100vh", lg: "100vh" }}
        zIndex="1"
      />
      <Header />

      <Grid
        templateColumns={{ base: "1fr", lg: "250px 1fr" }}
        templateRows={{ base: "auto 1fr", lg: "1fr" }}
        minH="100vh"
        gap={0}
        pos="relative"
        zIndex={2}
      >
        {/* Sidebar */}
        <Box
          bg="#2a2d93"
          minH={{ base: "auto", lg: "100vh" }}
          gridColumn={{ base: "1", lg: "1" }}
          gridRow={{ base: "1", lg: "1" }}
          py={{ base: "60px", md: "60px" }}
        >
          <VStack spacing="30px" align="stretch" pt="80px" px="10px">
            {menuItems.map((item) => {
              const isActive = active === item.route;

              return (
                <Box
                  key={item.label}
                  display="flex"
                  align="center"
                  p="15px"
                  bg={isActive ? "#2a2d93" : "white"}
                  color={isActive ? "white" : "#010725"}
                  borderRadius="12px"
                  boxShadow="md"
                  cursor="pointer"
                  transition="all 0.3s ease-in-out"
                  _hover={{
                    transform: "scale(1.05)",
                    bg: isActive ? "#2a2d93" : "#f7f7f7",
                  }}
                  onClick={() => handleNavigation(item.route)}
                  borderLeft={isActive ? "4px solid #fff" : "none"}
                >
                  <item.icon size={22} />
                  <Text ml="10px" fontWeight={isActive ? "700" : "600"}>
                    {item.label}
                  </Text>
                </Box>
              );
            })}
          </VStack>
        </Box>

        {/* Content Area */}
        <Box
          gridColumn={{ base: "1", lg: "2" }}
          gridRow={{ base: "2", lg: "1" }}
          overflow="hidden"
          px={{ base: "20px", lg: "20px" }}
          py="20px"
        >
          <Box
            w={{ base: "full", lg: "full" }}
            maxW={{ lg: "1250px" }}
            mx="auto"
            py={{ base: "100px", lg: "60px" }}
          >
            {children}
          </Box>
        </Box>
      </Grid>
      <Box mt="auto">{/* <Footer /> */}</Box>
    </Box>
  );
};

export default PageLayout;
