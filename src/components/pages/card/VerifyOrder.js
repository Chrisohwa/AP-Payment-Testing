import React, { useState } from "react";
import { Formik, Form } from "formik";
import * as Yup from "yup";
import {
  Box,
  Button,
  Grid,
  Heading,
  Text,
  GridItem,
  Badge,
  Stack,
} from "@chakra-ui/react";
import { toast } from "sonner";
import Fields from "../../common/Fields";
import { useVerifyOrder } from "../../services/query";

const VerifyOrder = () => {
  const [verificationData, setVerificationData] = useState(null);

  const { mutate, isLoading } = useVerifyOrder({
    onSuccess: (res) => {
      console.log("Full response:", res);

      // Access the data object directly
      const orderData = res?.data?.responseData?.data;
      setVerificationData(orderData);
      toast.success("Order verified successfully!");
    },
    onError: (error) => {
      toast.error(error?.message || "Failed to verify order");
      setVerificationData(null);
    },
  });

  const initialValues = { reference: "" };

  const validationSchema = Yup.object({
    reference: Yup.string().required("Reference is required"),
  });

  const handleSubmit = (values) => {
    mutate(values.reference);
  };

  const formatDate = (dateString) => {
    if (!dateString || dateString === "0001-01-01T00:00:00") return "N/A";
    return new Date(dateString).toLocaleString();
  };

  const getStatusColor = (status) => {
    switch (status?.toLowerCase()) {
      case "success":
      case "completed":
        return "green";
      case "failed":
        return "red";
      case "pending":
        return "yellow";
      default:
        return "gray";
    }
  };

  return (
    <Box p={4}>
      <Heading mb={6}>Verify Order</Heading>

      <Formik
        initialValues={initialValues}
        validationSchema={validationSchema}
        onSubmit={handleSubmit}
      >
        {({ values, handleChange, handleBlur, errors, touched }) => (
          <Form>
            <Grid
              templateColumns={{ base: "1fr", md: "repeat(2, 1fr)" }}
              gap={6}
            >
              <Box>
                <Heading size="md" mb={4}>
                  Order Reference
                </Heading>
                <GridItem colSpan={1}>
                  <Fields
                    inputFeild
                    title="Reference"
                    placeholder="Enter order reference"
                    name="reference"
                    value={values.reference}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    error={touched.reference && errors.reference}
                    required
                  />
                </GridItem>
              </Box>

              <Box gridColumn={{ base: "1", md: "span 2" }}>
                <Button
                  type="submit"
                  colorScheme="blue"
                  size="lg"
                  loading={isLoading}
                >
                  Verify Order
                </Button>
              </Box>
            </Grid>
          </Form>
        )}
      </Formik>

      {verificationData ? (
        <Box mt={8}>
          <Box border="1px" borderColor="gray.300" mb={6} />

          <Heading size="md" mb={4}>
            Order Details
          </Heading>

          {/* Main Order Information */}
          <Box boxShadow="md" mb={4} p="15px">
            <Box>
              <Grid
                templateColumns={{ base: "1fr", md: "repeat(2, 1fr)" }}
                gap={4}
              >
                <Box>
                  <Text fontWeight="bold" color="gray.600" fontSize="sm">
                    Order Reference
                  </Text>
                  <Text fontSize="md">{verificationData?.orderReference}</Text>
                </Box>

                <Box>
                  <Text fontWeight="bold" color="gray.600" fontSize="sm">
                    Payment Reference
                  </Text>
                  <Text fontSize="md" wordBreak="break-all">
                    {verificationData?.paymentReference}
                  </Text>
                </Box>

                <Box>
                  <Text fontWeight="bold" color="gray.600" fontSize="sm">
                    Product Name
                  </Text>
                  <Text fontSize="md">{verificationData?.productName}</Text>
                </Box>

                <Box>
                  <Text fontWeight="bold" color="gray.600" fontSize="sm">
                    Total Amount Charged
                  </Text>
                  <Text fontSize="md">
                    {verificationData?.currencyName}{" "}
                    {Number(verificationData?.totalAmountCharged || 0).toFixed(
                      2
                    )}
                  </Text>
                </Box>

                <Box>
                  <Text fontWeight="bold" color="gray.600" fontSize="sm">
                    Payment Method
                  </Text>
                  <Text fontSize="md">{verificationData?.paymentMethod}</Text>
                </Box>

                <Box>
                  <Text fontWeight="bold" color="gray.600" fontSize="sm">
                    Status
                  </Text>
                  <Badge
                    background={getStatusColor(verificationData?.status)}
                    fontSize="sm"
                  >
                    {verificationData?.status}
                  </Badge>
                </Box>

                <Box>
                  <Text fontWeight="bold" color="gray.600" fontSize="sm">
                    Date Created
                  </Text>
                  <Text fontSize="md">
                    {formatDate(verificationData?.dateCreated)}
                  </Text>
                </Box>

                <Box>
                  <Text fontWeight="bold" color="gray.600" fontSize="sm">
                    Date Payment Confirmed
                  </Text>
                  <Text fontSize="md">
                    {formatDate(verificationData?.datePaymentConfirmed)}
                  </Text>
                </Box>

                <Box gridColumn={{ base: "1", md: "span 2" }}>
                  <Text fontWeight="bold" color="gray.600" fontSize="sm">
                    Narration
                  </Text>
                  <Text fontSize="md">
                    {verificationData?.narration || "N/A"}
                  </Text>
                </Box>

                <Box gridColumn={{ base: "1", md: "span 2" }}>
                  <Text fontWeight="bold" color="gray.600" fontSize="sm">
                    Remarks
                  </Text>
                  <Text fontSize="md">
                    {verificationData?.remarks || "N/A"}
                  </Text>
                </Box>

                <Box gridColumn={{ base: "1", md: "span 2" }}>
                  <Text fontWeight="bold" color="gray.600" fontSize="sm">
                    Payment Response Message
                  </Text>
                  <Text fontSize="md">
                    {verificationData?.paymentResponseMessage || "N/A"}
                  </Text>
                </Box>
              </Grid>
            </Box>
          </Box>

          {/* Order Payments */}
          {verificationData.orderPayments &&
            verificationData.orderPayments.length > 0 && (
              <>
                <Heading size="md" mb={4} mt={6}>
                  Payment History
                </Heading>

                <Stack spacing={4}>
                  {verificationData?.orderPayments?.map((payment, index) => (
                    <Box key={index} boxShadow="md" p="15px">
                      <Box>
                        <Grid
                          templateColumns={{
                            base: "1fr",
                            md: "repeat(2, 1fr)",
                          }}
                          gap={4}
                        >
                          <Box>
                            <Text
                              fontWeight="bold"
                              color="gray.600"
                              fontSize="sm"
                            >
                              Order ID
                            </Text>
                            <Text fontSize="md">{payment?.orderId}</Text>
                          </Box>

                          <Box>
                            <Text
                              fontWeight="bold"
                              color="gray.600"
                              fontSize="sm"
                            >
                              Payment Reference
                            </Text>
                            <Text fontSize="md" wordBreak="break-all">
                              {payment?.orderPaymentReference}
                            </Text>
                          </Box>

                          <Box>
                            <Text
                              fontWeight="bold"
                              color="gray.600"
                              fontSize="sm"
                            >
                              Payment Option
                            </Text>
                            <Text fontSize="md">{payment?.paymentOption}</Text>
                          </Box>

                          <Box>
                            <Text
                              fontWeight="bold"
                              color="gray.600"
                              fontSize="sm"
                            >
                              Status
                            </Text>
                            <Badge
                              colorScheme={getStatusColor(payment?.status)}
                              fontSize="sm"
                            >
                              {payment?.status}
                            </Badge>
                          </Box>

                          <Box>
                            <Text
                              fontWeight="bold"
                              color="gray.600"
                              fontSize="sm"
                            >
                              Date Created
                            </Text>
                            <Text fontSize="md">
                              {formatDate(payment?.dateCreated)}
                            </Text>
                          </Box>

                          <Box>
                            <Text
                              fontWeight="bold"
                              color="gray.600"
                              fontSize="sm"
                            >
                              Date Updated
                            </Text>
                            <Text fontSize="md">
                              {formatDate(payment?.dateUpdated)}
                            </Text>
                          </Box>

                          <Box gridColumn={{ base: "1", md: "span 2" }}>
                            <Text
                              fontWeight="bold"
                              color="gray.600"
                              fontSize="sm"
                            >
                              Response Message
                            </Text>
                            <Text fontSize="md">
                              {payment?.responseMessage}
                            </Text>
                          </Box>

                          <Box gridColumn={{ base: "1", md: "span 2" }}>
                            <Text
                              fontWeight="bold"
                              color="gray.600"
                              fontSize="sm"
                            >
                              Remarks
                            </Text>
                            <Text fontSize="md">{payment?.remarks}</Text>
                          </Box>
                        </Grid>
                      </Box>
                    </Box>
                  ))}
                </Stack>
              </>
            )}

          {/* Customer Information */}
          {verificationData?.customer &&
            verificationData?.customer?.customerId && (
              <>
                <Heading size="md" mb={4} mt={6}>
                  Customer Information
                </Heading>

                <Box p="15px">
                  <Box>
                    <Grid
                      templateColumns={{ base: "1fr", md: "repeat(2, 1fr)" }}
                      gap={4}
                    >
                      <Box>
                        <Text fontWeight="bold" color="gray.600" fontSize="sm">
                          Name
                        </Text>
                        <Text fontSize="md">
                          {verificationData?.customer?.firstName}{" "}
                          {verificationData?.customer?.lastName}
                        </Text>
                      </Box>

                      <Box>
                        <Text fontWeight="bold" color="gray.600" fontSize="sm">
                          Email
                        </Text>
                        <Text fontSize="md">
                          {verificationData?.customer?.emailAddress}
                        </Text>
                      </Box>

                      <Box>
                        <Text fontWeight="bold" color="gray.600" fontSize="sm">
                          Mobile Number
                        </Text>
                        <Text fontSize="md">
                          {verificationData?.customer?.mobileNumber}
                        </Text>
                      </Box>

                      <Box>
                        <Text fontWeight="bold" color="gray.600" fontSize="sm">
                          Country
                        </Text>
                        <Text fontSize="md">
                          {verificationData?.customer?.countryShortName}
                        </Text>
                      </Box>
                    </Grid>
                  </Box>
                </Box>
              </>
            )}
        </Box>
      ) : null}
    </Box>
  );
};

export default VerifyOrder;
