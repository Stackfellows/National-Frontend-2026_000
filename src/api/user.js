import invoke from "../utils/invoke";

export const generatePdf = async (amount, userCourses, isSecondEnrolment = false) => {
  const data = await invoke({
    url: `/users/generate-pdf/${isSecondEnrolment}`,
    method: "POST",
    data: { amount, userCourses },
  });
  return data;
};
export const applyForScholarship = async (formData) => {
  const data = await invoke({
    url: `/scholarship/apply`,
    method: "POST",
    data: formData,
  });
  return data;
};

export const submitTestResults = async (testData) => {
  const data = await invoke({
    url: `/users/test`,
    method: "POST",
    data: testData,
  });
  return data;
};

export const getUserProfile = async () => {
  const data = await invoke({
    url: `/users/profile`,
    method: "GET",
  });
  return data;
};

export const downloadChallan = async (isSecondEnroll = false) => {
  const data = await invoke({
    url: `/users/generate-pdf/${isSecondEnroll}`,
    method: "POST",
  });
  return data;
};

export const submitContactForm = async (contactData) => {
  const data = await invoke({
    url: `/contact/contact`,
    method: "POST",
    headers: { "x-api-key": "12345678" },
    data: contactData,
  });
  return data;
};

export const submitSecondEnrolledCourses = async (courses) => {
  const data = await invoke({
    url: `/users/second-enrolled-courses`,
    method: "POST",
    data: { courses },
  });
  return data;
};
export const applyForStartupCard = async (formData) => {
  const data = await invoke({
    url: `/startup/apply`,
    method: "POST",
    data: formData,
  });
  return data;
};

export const verifyChallanStatus = async () => {
  const data = await invoke({
    url: `/users/verify-challan`,
    method: "POST",
  });
  return data;
};

export const getAllCourses = async () => {
  const data = await invoke({
    url: `/courses`,
    method: "GET",
  });
  return data;
};
