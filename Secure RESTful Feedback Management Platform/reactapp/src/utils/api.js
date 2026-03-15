import axios from "axios";



const api = axios.create({

    baseURL: "https://8080-efbdcdbfadccafdfebaddecfeebcaaecda.premiumproject.examly.io"

});



export async function submitFeedback(payload) {

    return api.post('/api/feedback', payload);

}

export async function getUserFeedback(userId) {

    return api.get(`/api/feedback/user/${userId}`);

}

export async function getAllFeedback() {

    return api.get('/api/admin/feedback');

}

export async function getAdminMetrices() {
    return api.get('/api/admin/feedback/metrics');
}



// Update feedback status by id

export async function updateFeedbackStatus(id, status) {

    // Payload is like: { status: 'APPROVED' }

    return api.put(`/api/admin/feedback/${id}/status`, { status }, {

        headers: { 'Content-Type': 'application/json' }

    })

}



// Delete feedback by id

export async function deleteFeedback(id) {

    return api.delete(`/api/admin/feedback/${id}`);

}

// api.submitFeedback = (data) => api.post("/feedback", data);

// api.getUserFeedback = (userId) => api.get(`/feedback/user/${userId}`);

// api.getAllFeedback = () => api.get("/feedback");

// api.updateFeedbackStatus = (id, status) => api.put(`/feedback/${id}, { status }`);

// api.deleteFeedback = (id) => api.delete(`/feedback/${id}`);



export default api;



