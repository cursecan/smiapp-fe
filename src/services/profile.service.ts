import { api } from "../lib/api";



export const useProfileService = {
    getProfile: () => {
        return api.get('/user/profile/')
    },
    update: (payload) => {
        return api.post('/user/profile/change_profile/', payload)
    },
    changepassword: (payload) => {
        return api.post('/user/changepassword/', payload)
    }
}