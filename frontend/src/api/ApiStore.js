import axios from "axios"
import { create } from "zustand"
import { persist } from "zustand/middleware"


const api = axios.create({
    baseURL: "http://localhost:8080/api/v12/",
    headers: {
        "Content-Type": 'application/json',
    },
    withCredentials: true
});

export const UserApiStore = create(persist((set) => ({
    user: null,
    accounts: [],
    charts: [],
    accessToken: null,
    loading: false,
    error: false,
    success: null,

    register: async (userName, email, password) => {
        set({loading: true})
        try {
            const response = await api.post('/auth/register', { userName: userName,email:email,password:password })
            set({ success: true, accessToken: response.data.token, user: response.data.user_id, loading: false, })
            return response.data
        } catch (error) {
            set({ loading: false, error: true });
            throw error
        }
    },

    login: async (email, password) => {
        set({loading: true})
        try {
            const response = await api.post('/auth/login', { email:email, password:password })
            set({accessToken: response.data.token, user: response.data.user_id ,loading: false});
            console.log(response);
            return { success: true };
        } catch (error) {
            set({ loading: false, error: true, success: false });
            throw error;
        }
    },

    logout: async () => {
        set({loading: true})
        try {
            await api.post('/auth/logout');
            set({ user: null, accessToken: null, loading: false});
            return { success: true }
        } catch (error) {
            console.error(error)
        } finally {
            set({ user: null, accessToken: null, error: null })
        }
    },

    refreshAccessToken: async () => {
        try {
            const response = await api.post('/auth/refresh');
            const newToken = response.data.token;
            set({ accessToken: newToken });
            return newToken;
        } catch (error) {
            set({ accessToken: null, user: null , error: error});
            return null;
        }
    },

    fetchMyAccounts: async () => {
        set({ loading: true })
        try {
            const response = await api.get('/Accounts/my-accounts');
            set({ accounts: response.data, success: true, loading: false })
        } catch (e) {
            console.log(e)
            set({ success: false, error: e })
        }
    },


    fetchChartsByAccount: async (accountId) => {
        set({ loading: true });
        try {
            const response = await api.get(`/Charts/account-charts/${accountId}`);
            set({ charts: response.data, loading: false });
        } catch (e) {
            console.error(e);
            set({ loading: false, error: e });
        }
    },

    
    createNewAccount: async (accountname, credit) => {
        set({ loading: true })
        try {
            await api.post('/Accounts/add', { accountname:accountname,  credit:credit });
            set({ success: true, loading: false })
        } catch (e) {
            console.log(e);
            set({ loading: false, error : e });
        }
    },

    deleteAccount: async (accountId) => {
        set({ loading: true })
        try {
            await api.delete(`/Accounts/delete/${accountId}`);
            set({ success: true, loading: false })
        } catch (error) {
            console.log(error);
            set({ loading: false, error: error });
        }
    },

    addChart: async (accountId,amount,description,tname) => {
        set({loading: true  })
        try{
                await api.post(`/Charts/add/${accountId}`, { amount:amount, description: description, tname: tname })
                set({ loading: false })
                return { success: true }
        } catch (e) {
            console.log(e)
            set({ loading: false, success: false })
            throw e;
        }
    },

    deleteChart: async (chartId) => {
        set({ loading: true })
        try {
            await api.delete(`/Charts/delete/${chartId}`);
            set({ success: true, loading: false })
        } catch (error) {
            console.log(error);
            set({ loading: false, error: error });
        }
    },

    sendMessage: async (message) => {
        set({ loading: true });
        try {
            const response = await axios.get(`http://localhost:8080/api/chat`, {
                params: { message },
                withCredentials: true
            });
            set({ loading: false });
            return response.data;
        } catch (error) {
            set({ loading: false, error: error });
            return "Sorry, I'm having trouble connecting to the financial assistant.";
        }
    },

}), {
    name: 'auth-storage',
    partialize: (state) => ({
        accessToken: state.accessToken,
        user: state.user
    }),
}));

api.interceptors.request.use((config) => {
    const token = UserApiStore.getState().accessToken;
    if (token) {
        config.headers.Authorization = `Bearer ${token}`
    }
    return config;
});

api.interceptors.response.use(
    (response) => response,
    async (error) => {
        const originalRequest = error.config;

        if (error.response?.status === 403 &&
             !originalRequest._retry &&
             !originalRequest.url.includes('/auth/refresh'))
            {
                
            originalRequest._retry = true;

            try {
                const newAccessToken = await UserApiStore.getState().refreshAccessToken();
                
                if (newAccessToken) {
                    originalRequest.headers.Authorization = `Bearer ${newAccessToken}`;
                    return api(originalRequest);
                }
            } catch (error) {
                return Promise.reject(error)
            }
        }
        return Promise.reject(error);
    }
)