import React, {useState} from "react";
import { Formik, Form } from "formik";
import * as Yup from "yup";
import { Box, Button, Grid, GridItem, Heading, VStack } from "@chakra-ui/react";
import { toast } from "sonner";
import Fields from "../../common/Fields";
import { useCreateOrder } from "../../services/query";
import Modalref from "../../common/Modalref";

const CreateOrder = () => {

  const [isSuccess, setIsSuccess] = useState(false);
  const [transactionRef, setTransactionRef] = useState("");
  const [proccessRef, setProccessRef] = useState("");


   const handleCloseModal = () => {
    setIsSuccess(false);
    setTransactionRef("");
  };


  const { mutate: createOrder, isLoading } = useCreateOrder({
    onSuccess: (res) => {
      const response = res.data.responseData;
      // console.log(response)
      setIsSuccess(response?.status == "success"? "true" :"false")
      setTransactionRef(response?.data?.order?.reference);
      setProccessRef(response?.data?.order?.processorReference);
      toast.success("Order created successfully!", {
        style: {
          background: "#48BB78",
          color: "white",
          border: "1px solid #38A169",
        },
    })},
    onError: (error) => {
      toast.error(error?.message || "Failed to create order", {
          style: {
            background: "#F56565",
            color: "white",
            border: "1px solid #E53E3E",
          },
        });
    },
  });

  const initialValues = {
    customer: {
      firstname: "",
      lastname: "",
      country: "",
      mobile: "",
      email: "",
    },
    order: {
      reference: "",
      amount: "",
      currency: "",
      description: "",
    },
    payment: {
      redirectUrl: "",
    },
  };

  const validationSchema = Yup.object({
    // customer: Yup.object({
    //   firstname: Yup.string().required("First name is required"),
    //   lastname: Yup.string().required("Last name is required"),
    //   country: Yup.string().required("Country is required"),
    //   mobile: Yup.string().required("Mobile is required"),
    //   email: Yup.string().email("Invalid email").required("Email is required"),
    // }),
    // order: Yup.object({
    //   reference: Yup.string().required("Reference is required"),
    //   amount: Yup.number()
    //     .required("Amount is required")
    //     .positive("Amount must be positive"),
    //   currency: Yup.string().required("Currency is required"),
    //   description: Yup.string().required("Description is required"),
    // }),
    // payment: Yup.object({
    //   redirectUrl: Yup.string()
    //     .url("Invalid URL")
    //     .required("Redirect URL is required"),
    // }),
  });

  const handleSubmit = (values, { resetForm }) => {
    console.log(values)
    createOrder( values ,
      {
        onSuccess: () => {
          resetForm();
        },
      }
    );
  };

  return (
    <Box p={4}>
      <Heading mb={6}>Create Order</Heading>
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
                  Customer Information
                </Heading>
                <Grid templateColumns="repeat(2, 1fr)" gap={4} mb={4}>
                  <Fields
                    inputFeild
                    title="First Name"
                    placeholder="Enter first name"
                    name="customer.firstname"
                    value={values.customer.firstname}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    error={
                      touched.customer?.firstname && errors.customer?.firstname
                    }
                    required
                  />
                  <Fields
                    inputFeild
                    title="Last Name"
                    placeholder="Enter last name"
                    name="customer.lastname"
                    value={values.customer.lastname}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    error={
                      touched.customer?.lastname && errors.customer?.lastname
                    }
                    required
                  />

                  <Fields
                    inputFeild
                    title="Country"
                    placeholder="Enter country"
                    name="customer.country"
                    value={values.customer.country}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    error={
                      touched.customer?.country && errors.customer?.country
                    }
                    required
                  />
                  <Fields
                    inputFeild
                    title="Mobile"
                    placeholder="Enter mobile number"
                    name="customer.mobile"
                    value={values.customer.mobile}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    error={touched.customer?.mobile && errors.customer?.mobile}
                    required
                  />
                  <Fields
                    inputFeild
                    title="Email"
                    placeholder="Enter email"
                    type="email"
                    name="customer.email"
                    value={values.customer.email}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    error={touched.customer?.email && errors.customer?.email}
                    required
                  />
                </Grid>

                <Box>
                  <Heading size="md" mb={4}>
                    Order Information
                  </Heading>

                  <Grid templateColumns="repeat(2, 1fr)" gap={4} mb={4}>
                    <Fields
                      inputFeild
                      title="Reference"
                      placeholder="Enter reference"
                      name="order.reference"
                      value={values.order.reference}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      error={
                        touched.order?.reference && errors.order?.reference
                      }
                      required
                    />

                    <Fields
                      inputFeild
                      title="Amount"
                      placeholder="Enter amount"
                      type="number"
                      name="order.amount"
                      value={values.order.amount}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      error={touched.order?.amount && errors.order?.amount}
                      required
                    />
                    <Fields
                      inputFeild
                      title="Currency"
                      placeholder="Enter currency"
                      name="order.currency"
                      value={values.order.currency}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      error={touched.order?.currency && errors.order?.currency}
                      required
                    />
                    <Fields
                      textarea
                      title="Description"
                      placeholder="Enter description"
                      name="order.description"
                      value={values.order.description}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      error={
                        touched.order?.description && errors.order?.description
                      }
                      required
                    />
                  </Grid>
                </Box>
              </Box>

              <Box gridColumn={{ base: "1", md: "span 2" }}>
                <Heading size="md" mb={4}>
                  Payment Information
                </Heading>
                <Grid templateColumns="repeat(2, 1fr)" gap={4} mb={4}>
                  <Fields
                    inputFeild
                    title="Redirect URL"
                    placeholder="Enter redirect URL"
                    name="payment.redirectUrl"
                    value={values.payment.redirectUrl}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    error={
                      touched.payment?.redirectUrl &&
                      errors.payment?.redirectUrl
                    }
                    required
                  />
                </Grid>
              </Box>

              <Box gridColumn={{ base: "1", md: "span 2" }}>
                <Button
                  type="submit"
                  colorScheme="blue"
                  size="lg"
                  loading={isLoading}
                >
                  Create Order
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
        description="order"
      />
    </Box>
  );
};

export default CreateOrder;
