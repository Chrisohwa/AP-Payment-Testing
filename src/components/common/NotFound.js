import React from "react";
import { Box, Button, Flex, Heading, Text, Container } from "@chakra-ui/react";
import { Link as RouterLink } from "react-router-dom";

const NotFound = () => {
  return (
    <Container
      maxW="1350px"
      px={{ base: "10px", md: "15px", xl: "0px" }}
      id="life"
    >
      <Flex
        direction="column"
        align="center"
        justify="center"
        minH="100vh"
        bg="transperent"
        color="gray.800"
        textAlign="center"
        px={4}
      >
        <Heading fontSize={{ base: "6xl", md: "9xl" }} fontWeight="bold">
          404
        </Heading>
        <Text fontSize={{ base: "lg", md: "2xl" }} mt={6}>
          Oops! The page you’re looking for doesn’t exist.
        </Text>
        <Text fontSize="md" mt={4} color="gray.400">
          It might have been removed, renamed, or didn’t exist in the first
          place.
        </Text>

        <Button
          as={RouterLink}
          to="/"
          mt={8}
          px={8}
          py={6}
          colorScheme="teal"
          rounded="full"
          _hover={{ bg: "teal.600" }}
        >
          Back to Home
        </Button>
      </Flex>
    </Container>
  );
};

export default NotFound;
