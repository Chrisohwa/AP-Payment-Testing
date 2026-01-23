import * as API from "../services/url";
import { accountsInstance, verifyAccountsInstance } from "./axiosinstance";

// const getRequest = async (url, params = {}) => {
//   const res = await accountsInstance.get(url, { params });
//   return res;
// };

// const vGetRequest = async (url, params = {}) => {
//   const res = await verifyAccountsInstance.get(url, { params });
//   return res;
// };

const postRequest = async (url, body) => {
  const res = await accountsInstance.post(url, body);
  return res;
};

const vPostRequest = async (url, body) => {
  const res = await verifyAccountsInstance.post(url, body);
  return res;
};

export const createOrder = ( payload ) => postRequest(API.CREATE_ORDER, payload);

export const payOrder = (payload) => postRequest(API.PAY_ORDER,payload);

export const payOrderNoAuth = (payload) => postRequest(API.PAY_ORDER_NO_AUTH,payload);
  
export const transfer = ( payload ) => postRequest(API.TRANSFER_ORDER, payload)

export const verifyOrder = (reference) =>
  vPostRequest(API.VERIFY_ORDER, { reference });

