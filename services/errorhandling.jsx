// errorHandler.js
export const handleAPIError = (
  res,
  defaultMessage = "Something went wrong"
) => {
  if (!res || res.status !== 200) {
    if (res?.status === 500) {
      throw new Error("Internal Server Error");
    }
    throw new Error(res?.response?.data?.message || defaultMessage);
  }
};
