import {
  Box,
  Button,
  Text,
  VStack,
  Image,
  Dialog,
  Portal,
  HStack,
  Flex,
} from "@chakra-ui/react";
import React from "react";

const Modalref = ({ isSuccess, isClosed, transactionRef, proccessRef, description }) => {
  return (
    <Flex dir="column" align="center" justify="center">
      <HStack>
        <Dialog.Root
          lazyMount
          open={isSuccess}
          onOpenChange={isClosed}
          size="md"
        >
          <Dialog.Trigger asChild></Dialog.Trigger>
          <Portal>
            <Dialog.Backdrop />
            <Dialog.Positioner>
              <Dialog.Content>
                <Dialog.Header>
                  <Dialog.Title>
                    <HStack spacing={2}>
                      <Text>{description == "payment"? "Payment Sucessfull!!!" : "Order Created Successfully!"}</Text>
                      <Image src="/checkcircle.svg" w="30px" h="30px" />
                    </HStack>
                  </Dialog.Title>
                </Dialog.Header>
                <Dialog.Body>
                  <VStack spacing={4} align="stretch">
                   {description == "order" && <Box>
                      <Text fontWeight="bold" mb={1}>
                        Processing Reference:
                      </Text>
                      <Text
                        fontSize="lg"
                        color="blue.600"
                        fontFamily="monospace"
                        bg="gray.50"
                        p={2}
                        borderRadius="md"
                      >
                        {proccessRef}
                      </Text>
                    </Box>}
                    <Box>
                      <Text fontWeight="bold" mb={1}>
                        {description == "payment"? "Payment Reference:": "Transaction Reference:"}
                      </Text>
                      <Text
                        fontSize="lg"
                        fontWeight={900}
                        color="blue.600"
                        fontFamily="monospace"
                        bg="gray.50"
                        p={2}
                        borderRadius="md"
                      >
                        {transactionRef}
                      </Text>
                    </Box>

                    <Text color="gray.600">
                     {description == "payment"?"Payment completed successfully": "Your order has been created successfully. Please save the transaction reference for your records."}
                    </Text>
                  </VStack>
                </Dialog.Body>
              </Dialog.Content>
            </Dialog.Positioner>
          </Portal>
        </Dialog.Root>
      </HStack>
    </Flex>
  );
};

export default Modalref;
