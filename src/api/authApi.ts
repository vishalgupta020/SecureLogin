const LOGIN_API = "https://reqres.in/api/login";
const API_KEY = "reqres-free-v1";
//credentials: eve.holt@reqres.in/cityslicka

export default {
  login: async (email: string, password: string): Promise<string | null> => {
    try {
      const res = await fetch(LOGIN_API, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-api-key": API_KEY, 
        },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();
      console.log("Login response:", data);

      if (res.ok && data.token) {
        return data.token as string;
      }
      return null;
    } catch (error) {
      console.log("Login error", error);
      return null;
    }
  },
};
