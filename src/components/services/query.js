import { useMutation } from "@tanstack/react-query";
import {
  payOrder,
  createOrder,
  verifyOrder,
  transfer,
  payOrderNoAuth,
} from "./api";

// const useDataQuery = (queryFn, queryKey, queryParam = null, options = {}) => {
//   const { data, isLoading, refetch, isSuccess } = useQuery(
//     queryParam ? [queryKey, queryParam] : [queryKey],
//     () => queryFn(...(Array.isArray(queryParam) ? queryParam : [queryParam])),
//     {
//       enabled: options.enabled ?? !!queryParam,
//       ...options,
//     }
//   );
//   return { data, isLoading, refetch, isSuccess };
// };

const useDataMutation = (mutationFn, mutationKey, options = {}) => {
  const { mutate, isPending, data, isError, error, isSuccess } = useMutation({
    mutationFn,
    mutationKey: [mutationKey],
    ...options,
  });
  
  return { mutate, isPending, data, isError, error, isSuccess };
};

export const useCreateOrder = (options) =>
  useDataMutation(createOrder, "createOrder", options);

export const usePayOrder = (options) =>
  useDataMutation(payOrder, "payOrder", options);

export const usePayOrderNoAuth = (options) =>
  useDataMutation(payOrderNoAuth, "payOrderNoAuth", options);

export const useTransfer = (options) =>
  useDataMutation(transfer, "transfer", options);

export const useVerifyOrder = (options) =>
  useDataMutation(verifyOrder, "verifyOrder", options);
