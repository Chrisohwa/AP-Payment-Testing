import React, { useState } from "react";
import { Formik, Form } from "formik";
import * as Yup from "yup";
import { Box, Button, Grid, Heading } from "@chakra-ui/react";
import { toast } from "sonner";
import Fields from "../../common/Fields";
import { usePayOrder } from "../../services/query";
import Modalref from "../../common/Modalref";

const PayOrder = () => {
  const [isSuccess, setIsSuccess] = useState(false);
  const [transactionRef, setTransactionRef] = useState("");
  const [proccessRef, setProccessRef] = useState("");

  const handleCloseModal = () => {
    setIsSuccess(false);
    setTransactionRef("");
  };
  const { mutate: payOrder, isLoading } = usePayOrder({
    onSuccess: (res) => {
      const response = res.data.responseData;
      setIsSuccess(response?.status === "success" ? "true" : "false");
      setTransactionRef(response?.data?.paymentDetail?.paymentReference);
      setProccessRef(response?.data?.order?.processorReference);
      toast.success("Payment processed successfully!");
      const redirectUrl = response?.data?.paymentDetail?.redirectUrl;
      console.log(redirectUrl)

      if (redirectUrl) {
        setTimeout(() => {
          // window.open(redirectUrl, "_blank");
          window.location.href = redirectUrl;
        }, 2000);
      }
    },
    onError: (error) => {
      toast.error(error?.message || "Failed to process payment");
    },
  });

  const initialValues = {
    reference: "",
    paymentoption: "",
    country: "",
    card: {
      cvv: "",
      cardnumber: "",
      expirymonth: "",
      expiryyear: "",
      pin: "",
    },
  };

  const validationSchema = Yup.object({
    // reference: Yup.string().required("Reference is required"),
    // paymentoption: Yup.string().required("Payment option is required"),
    // country: Yup.string().required("Country is required"),
    // card: Yup.object({
    //   cvv: Yup.string()
    //     .required("CVV is required")
    //     .matches(/^[0-9]{3,4}$/, "CVV must be 3 or 4 digits"),
    //   cardnumber: Yup.string()
    //     .required("Card number is required")
    //     .matches(/^[0-9]{16}$/, "Card number must be 16 digits"),
    //   expirymonth: Yup.string()
    //     .required("Expiry month is required")
    //     .matches(/^(0[1-9]|1[0-2])$/, "Must be valid month (01-12)"),
    //   expiryyear: Yup.string()
    //     .required("Expiry year is required")
    //     .matches(/^[0-9]{2}$/, "Must be 2 digits"),
    //   pin: Yup.string()
    //     .required("PIN is required")
    //     .matches(/^[0-9]{4}$/, "PIN must be 4 digits"),
    // }),
  });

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
      <Heading mb={6}>Pay Order</Heading>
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
                    title="Country"
                    placeholder="Enter country"
                    name="country"
                    value={values.country}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    error={touched.country && errors.country}
                    required
                  />
                </Grid>

                <Box>
                  <Heading size="md" mb={4}>
                    Card Information
                  </Heading>

                  <Grid templateColumns="repeat(2, 1fr)" gap={4} mb={4}>
                    <Fields
                      inputFeild
                      title="Card Number"
                      placeholder="Enter card number"
                      name="card.cardnumber"
                      value={values.card.cardnumber}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      error={
                        touched.card?.cardnumber && errors.card?.cardnumber
                      }
                      required
                    />

                    <Fields
                      inputFeild
                      title="CVV"
                      placeholder="Enter CVV"
                      type="password"
                      name="card.cvv"
                      value={values.card.cvv}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      error={touched.card?.cvv && errors.card?.cvv}
                      required
                    />
                    <Fields
                      inputFeild
                      title="Expiry Month"
                      placeholder="MM"
                      name="card.expirymonth"
                      value={values.card.expirymonth}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      error={
                        touched.card?.expirymonth && errors.card?.expirymonth
                      }
                      required
                    />
                    <Fields
                      inputFeild
                      title="Expiry Year"
                      placeholder="YY"
                      name="card.expiryyear"
                      value={values.card.expiryyear}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      error={
                        touched.card?.expiryyear && errors.card?.expiryyear
                      }
                      required
                    />
                    {/* <Fields
                      inputFeild
                      title="PIN"
                      placeholder="Enter PIN"
                      type="password"
                      name="card.pin"
                      value={values.card.pin}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      error={touched.card?.pin && errors.card?.pin}
                      required
                    /> */}
                  </Grid>
                </Box>
              </Box>

              <Box gridColumn={{ base: "1", md: "span 2" }}>
                <Button
                  type="submit"
                  colorScheme="blue"
                  size="lg"
                  loading={isLoading}
                >
                  Pay Order
                </Button>
              </Box>
            </Grid>
          </Form>
        )}
      </Formik>
      <Modalref
        isClosed={handleCloseModal}
        isSuccess={isSuccess}
        transactionRef={transactionRef}
        proccessRef={proccessRef}
        description="payment"
      />
    </Box>
  );
};

export default PayOrder;
