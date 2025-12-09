import React, { useState } from "react";
import { Box, Flex, Button } from "@chakra-ui/react";
import CreateOrder from "./CreateOrder";
import PayOrder from "./PayOrder";
import VerifyOrder from "./VerifyOrder";
import PayOrderNoAuth from "./PayOrderNoAuth";

const CardPayments = () => {
  const [activeTab, setActiveTab] = useState("create");

  const renderComponent = () => {
    switch (activeTab) {
      case "create":
        return <CreateOrder />;
      case "pay":
        return <PayOrder />;
      case "verify":
        return <VerifyOrder />;
      case "pay-no-auth":
        return <PayOrderNoAuth />;
      default:
        return <CreateOrder />;
    }
  };

  return (
    <Box mt="60px">
      <Flex mb={4} gap={4}>
        <Button
          bg={activeTab === "create" ? "#028ff5" : "gray.300"}
          onClick={() => setActiveTab("create")}
          color={activeTab === "create" ? "#fff" : "#000"}
        >
          Create Order
        </Button>
        <Button
          bg={activeTab === "pay" ? "#028ff5" : "gray.300"}
          onClick={() => setActiveTab("pay")}
          color={activeTab === "pay" ? "#fff" : "#000"}
        >
          Pay Order
        </Button>
        <Button
          bg={activeTab === "pay-no-auth" ? "#028ff5" : "gray.300"}
          onClick={() => setActiveTab("pay-no-auth")}
          color={activeTab === "pay-no-auth" ? "#fff" : "#000"}
        >
          Pay Order No-Auth
        </Button>
        <Button
          bg={activeTab === "verify" ? "#028ff5" : "gray.300"}
          onClick={() => setActiveTab("verify")}
          color={activeTab === "verify" ? "#fff" : "#000"}
        >
          Verify Order
        </Button>
      </Flex>
      {renderComponent()}
    </Box>
  );
};

export default CardPayments;
