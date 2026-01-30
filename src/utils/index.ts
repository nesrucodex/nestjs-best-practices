export function APIResponseWriter<T>({
  data,
  success,
  message,
}: {
  data: T;
  success: boolean;
  message: string;
}) {
  return {
    data,
    success,
    message,
  };
}
