import axios from "axios";

export const imageGenerateApi = async (payload) => {
  try {
    const res = await axios
      .create({ baseURL: "http://localhost:5000/" })
      .post("generate-text", payload);
    return res;
  } catch (error) {
    throw error;
  }
};
