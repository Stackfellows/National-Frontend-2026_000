import invoke from "../utils/invoke";

export const applyForGlobalSolution = async (formData) => {
  const data = await invoke({
    url: `/global-solutions/apply`,
    method: "POST",
    data: formData,
  });
  return data;
};
