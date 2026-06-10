import axios from "axios";

const API_URL = "https://api.coingecko.com/api/v3/coins/";
export const fetchAllData = async () => {
    try {
        const res = await axios.get(`${API_URL}markets?vs_currency=usd`);
        return res.data;
    } catch (error) {
        console.error("Failed to fetch Data:", error);
        throw error;
    }
};

export const fetchCoinById = async (id: string) => {
    try {
        const res = await axios.get(`${API_URL}${id}`);
        return res.data;
    } catch (error) {
        console.error(`Failed to fetch data for coin ${id}:`, error);
        throw error;
    }
}
