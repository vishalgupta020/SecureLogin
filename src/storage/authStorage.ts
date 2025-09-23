import EncryptedStorage from "react-native-encrypted-storage";

const KEY = "user_token";

export default {
  storeToken: async (token: string): Promise<void> => {
    try {
      await EncryptedStorage.setItem(KEY, token);
    } catch (e) {
      console.log("Error storing token", e);
    }
  },

  getToken: async (): Promise<string | null> => {
    try {
      return await EncryptedStorage.getItem(KEY);
    } catch (e) {
      console.log("Error getting token", e);
      return null;
    }
  },

  removeToken: async (): Promise<void> => {
    try {
      await EncryptedStorage.removeItem(KEY);
    } catch (e) {
      console.log("Error removing token", e);
    }
  },
};
