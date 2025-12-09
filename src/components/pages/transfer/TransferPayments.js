import React from "react";
import { Formik, Form } from "formik";
import * as Yup from "yup";
import { Box, Button, Grid, Heading } from "@chakra-ui/react";
import { toast } from "sonner";
import Fields from "../../common/Fields";
import { useTransfer } from "../../services/query";

const TransferPayments = () => {
  const { mutate: payOrder, isLoading } = useTransfer({
    onSuccess: () => {
      toast.success("Payment processed successfully!");
    },
    onError: (error) => {
      toast.error(error?.message || "Failed to process payment");
    },
  });

  const initialValues = {
    reference: "",
    paymentoption: "",
    banktransfer: {
      bankcode: "",
    },
  };

  const validationSchema = Yup.object({});

  const handleSubmit = (values, { resetForm }) => {
    console.log(values);

    payOrder(values, {
      onSuccess: () => {
        resetForm();
      },
    });
  };

  return (
    <Box p={4}>
      <Heading mb={6}>Pay With Transfer</Heading>
      <Formik
        initialValues={initialValues}
        validationSchema={validationSchema}
        onSubmit={handleSubmit}
      >
        {({ values, handleChange, handleBlur, errors, touched }) => (
          <Form>
            <Grid templateColumns={{ base: "1fr", md: "1fr" }} gap={6}>
              <Box>
                <Heading size="md" mb={4}>
                  Payment Details
                </Heading>
                <Grid templateColumns="repeat(2, 1fr)" gap={4} mb={4}>
                  <Fields
                    inputFeild
                    title="Reference"
                    placeholder="Enter reference"
                    name="reference"
                    value={values.reference}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    error={touched.reference && errors.reference}
                    required
                  />
                  <Fields
                    inputFeild
                    title="Payment Option"
                    placeholder="Enter payment option"
                    name="paymentoption"
                    value={values.paymentoption}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    error={touched.paymentoption && errors.paymentoption}
                    required
                  />
                  <Fields
                    inputFeild
                    title="Bank Code"
                    placeholder="Enter code"
                    name="banktransfer.bankcode"
                    value={values.bankCode}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    error={touched.bankCode && errors.bankCode}
                    required
                  />
                </Grid>
              </Box>

              <Box gridColumn={{ base: "1", md: "span 2" }}>
                <Button
                  type="submit"
                  colorScheme="blue"
                  size="lg"
                  isLoading={isLoading}
                >
                  Transfer
                </Button>
              </Box>
            </Grid>
          </Form>
        )}
      </Formik>
    </Box>
  );
};

export default TransferPayments;
