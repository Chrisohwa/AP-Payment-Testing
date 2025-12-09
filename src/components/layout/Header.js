import React from "react";
import { Flex, Box, Image, Text, useMediaQuery } from "@chakra-ui/react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

const Header = () => {
  const navigate = useNavigate();
  const [isMobile] = useMediaQuery("(max-width: 1200px)");

  return (
    <Box
      zIndex={666}
      pos="fixed"
      bg="gray.400"
      top="0"
      w="full"
      h="80px"
      left="0"
    >
      <Flex
        px={{ base: 4, md: 8 }}
        alignItems="center"
        justifyContent="space-between"
        transition=".3s ease-in-out"
        maxW="1350px"
      >
        {/* Logo */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ x: [-50, 0], opacity: 1 }}
          transition={{ duration: 1 }}
        >
          <Box>
            <Image
              onClick={() => navigate("/")}
              cursor="pointer"
              src="/ap.png"
              w={{ base: "180px", md: "240px" }}
              h="40px"
              objectFit="contain"
              alt="AlliancePay Logo"
            />
          </Box>
        </motion.div>

        {/* Text */}
        <Box
          borderRadius="35px"
          px={{ base: 4, md: 6 }}
          py={{ base: 2, md: 3 }}
        >
          <Text
            color="white"
            fontSize={{ base: "sm", md: "38px" }}
            fontWeight="500"
            whiteSpace="nowrap"
          >
            AlliancePay Testing
          </Text>
        </Box>
      </Flex>
    </Box>
  );
};

export default Header;
