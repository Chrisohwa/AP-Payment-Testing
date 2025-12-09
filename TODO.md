# TODO: Update CreateOrder Form for Submission with React Query and Headers

## Tasks

- [x] Update CreateOrder.js: Add input fields for AppUserKey, api-key, Encryption-key in the Payment Information section.
- [x] Update initialValues in CreateOrder.js to include the new header fields.
- [x] Update handleSubmit in CreateOrder.js to extract header values and pass them to the mutation.
- [x] Add createOrder function in api.js that accepts payload and headers, and makes the POST request with headers.
- [x] Add useCreateOrder mutation in query.js.
- [x] Import and use the mutation in CreateOrder.js.
- [ ] Test the form submission to ensure it works with the API and headers are passed correctly.
