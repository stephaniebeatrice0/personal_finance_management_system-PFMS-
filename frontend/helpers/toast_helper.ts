import { toast, ToastContent, ToastOptions, Slide, Id } from "react-toastify";

export const defaultToastOptions: ToastOptions = {
  position: "top-right",
  autoClose: 5000,
  hideProgressBar: false,
  closeOnClick: true,
  pauseOnHover: true,
  draggable: true,
  progress: undefined,
  theme: "light",
  transition: Slide,
};

type ToastType = "success" | "error" | "info" | "warning" | "default";

/**
 * Display toast
 *
 * @param {ToastType} type
 * @param {ToastContent} content
 * @param {ToastOptions} [options=defaultToastOption]
 * @return {Id}
 */
export const showToast = (
  type: ToastType,
  content: ToastContent,
  options: Partial<ToastOptions> = {},
): Id => {
  const optionsToApply = { ...defaultToastOptions, ...options };

  switch (type) {
    case "success":
      return toast.success(content, optionsToApply);
    case "error":
      return toast.error(content, optionsToApply);
    case "info":
      return toast.info(content, optionsToApply);
    case "warning":
      return toast.warn(content, optionsToApply);
    case "default":
      return toast(content, optionsToApply);
    default:
      return toast(content, optionsToApply);
  }
};

/**
 * Show loading toast and update based on operation status
 *
 * @param {boolean} isLoading
 * @param {string} loadingMessage
 * @param {string} successMessage
 * @param {string} errorMessage
 */
export const showBooleanLoadingToast = (
  isLoading: boolean,
  loadingMessage: string,
  successMessage: string,
  errorMessage: string,
): Id | null => {
  const loadingToastId = isLoading ? toast.loading(loadingMessage) : null;

  if (!isLoading) {
    if (loadingToastId) {
      toast.update(loadingToastId, {
        render: successMessage,
        type: "success",
        isLoading: false,
        autoClose: 3000,
        closeOnClick: true,
      });
    } else {
      showToast("error", errorMessage);
    }
  }

  return loadingToastId;
};

/**
 * Show loading toast and update based on operation status
 *
 * @param {Promise<any>} operation
 * @param {string} loadingMessage
 * @param {string} successMessage
 * @param {string} errorMessage
 * @return {Promise<any>}
 */
export const showLoadingToast = async (
  operation: Promise<any>,
  loadingMessage: string,
  successMessage: string,
  errorMessage: string,
): Promise<any> => {
  const loadingToastId = toast.loading(loadingMessage);

  try {
    const result = await operation;

    toast.update(loadingToastId, {
      render: successMessage,
      type: "success",
      isLoading: false,
      autoClose: 3000,
      closeOnClick: true,
    });

    return result;
  } catch (error) {
    toast.update(loadingToastId, {
      render: errorMessage,
      type: "error",
      isLoading: false,
      autoClose: 3000,
      closeOnClick: true,
    });

    throw error;
  }
};
