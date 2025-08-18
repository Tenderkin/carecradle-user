// useCustomMutation.js
import { useMutation, useQueryClient } from "@tanstack/react-query";

export const useCustomMutation = (
  mutationFnOrConfig,
  queryKeyOrConfig,
  message
) => {
  const queryClient = useQueryClient();

  // --- Detect if user passed object config (flexible mode) ---
  const isConfigObject =
    typeof mutationFnOrConfig === "object" && mutationFnOrConfig !== null;

  const {
    mutationFn,
    queryKeys,
    message: configMessage,
    onSuccess,
    onError,
  } = isConfigObject
    ? mutationFnOrConfig // object form
    : {
        mutationFn: mutationFnOrConfig, // simple form
        queryKeys: queryKeyOrConfig,
        message,
      };

  return useMutation({
    mutationFn,
    onSuccess: (data, variables, context) => {
      const keys = Array.isArray(queryKeys) ? queryKeys : [queryKeys];
      keys.filter(Boolean).forEach((key) => queryClient.invalidateQueries(key));

      if (configMessage) console.log(configMessage);
      if (onSuccess) onSuccess(data, variables, context);
    },
    onError: (error, variables, context) => {
      console.error(error);
      if (onError) onError(error, variables, context);
    },
  });
};
