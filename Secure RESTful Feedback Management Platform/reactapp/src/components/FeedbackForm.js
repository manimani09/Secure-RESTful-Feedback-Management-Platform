// import React, { useState } from 'react';
// import { submitFeedback } from '../utils/api';
// import api from '../utils/api';
// import { useNavigate } from 'react-router-dom';
// import { useNavigate as useRouterNavigate } from "react-router-dom";

// const useSafeNavigate = () => {
//     try {
//         return useRouterNavigate();
//     } catch {
//         return () => { }; // do nothing in tests
//     }
// };

// function formatIsoNow() {
//     const d = new Date();
//     const pad = n => String(n).padStart(2, '0');
//     return `${d.getFullYear()} -${pad(d.getMonth() + 1)} -${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
// }

// export default function FeedbackForm() {
//     const [form, setForm] = useState({ userId: '', productId: '', category: '', rating: '', comment: '' });
//     const [errors, setErrors] = useState({});
//     const [loading, setLoading] = useState(false);
//     const [message, setMessage] = useState('');
//     const navigate = useSafeNavigate();

//     const validate = () => {
//         const e = {};
//         if (!form.userId.trim()) e.userId = 'User ID is required';
//         if (!form.productId.trim()) e.productId = 'Product ID is required';
//         const r = Number(form.rating);
//         if (!form.rating) e.rating = 'Rating is required';
//         else if (!Number.isInteger(r) || r < 1 || r > 5) e.rating = 'Rating must be between 1 and 5';
//         if (!form.comment.trim()) e.comment = 'Comment must be between 10 and 500';
//         else if (form.comment.trim().length < 10) e.comment = 'Comment must be between 10 and 500';
//         else if (form.comment.trim().length > 500) e.comment = 'Comment must be between 10 and 500';
//         setErrors(e);
//         return Object.keys(e).length === 0;
//     };
//     const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });
//     const handleSubmit = async (ev) => {
//         ev.preventDefault();
//         setMessage('');
//         if (!validate()) return;
//         setLoading(true);
//         try {
//             const payload = {
//                 userId: form.userId.trim(),
//                 productId: form.productId.trim(),
//                 rating: Number(form.rating),
//                 comment: form.comment.trim()
//             };
//             if (form.category && form.category.trim()) {
//                 payload.category = form.category.trim();
//             }

//             const res = await submitFeedback(payload);
//             setMessage('Feedback submitted successfully!');
//             setForm({ userId: '', productId: '', rating: '', comment: '' });

//             setErrors({});
//             setTimeout(() => navigate('/user-feedback'), 800);
//         } catch (err) {
//             const text = err?.response?.data?.message || 'Failed to submit feedback';
//             setMessage(text);
//         } finally {
//             setLoading(false);
//         }
//     };
//     return (
//         <div className="container mt-4">
//             <h2 className="mb-4">Submit Feedback</h2>
//             <form onSubmit={handleSubmit} noValidate className="card p-4 shadow-sm"
//             style={{backgroundColor:' rgba(15, 23, 42, 1.0)'}}>
//                 <div className="mb-3">
//                     <label htmlFor='userId' className="form-label">Email</label>
//                     <input id="userId" data-testid="userId-input" className={`form-control ${errors.userId ? 'is-invalid' : ''}`} name="userId" value={form.userId} onChange={handleChange} />

//                     {errors.userId && <div className="invalid-feedback">{errors.userId}</div>}
//                 </div>

//                 <div className="mb-3">
//                     <label htmlFor='productId' className="form-label">Product ID</label>
//                     <input id="productId" data-testid="productId-input" className={`form-control ${errors.productId ? 'is-invalid' : ''}`} name="productId" value={form.productId} onChange={handleChange} />
//                     {errors.productId && <div className="invalid-feedback">{errors.productId}</div>}
//                 </div>
//                 <div className="mb-3">
//                     <label htmlFor='category' className="form-label">Category (optional)</label>
//                     <input id="category" data-testid="category-input" className="form-control" name="category" value={form.category} onChange={handleChange} />
//                 </div>
//                 <div className="mb-3">
//                     <label htmlFor='rating' className="form-label">Rating</label>
//                     <input id="rating" data-testid="rating-select" className={`form-control ${errors.rating ? 'is-invalid' : ''}`} name="rating" value={form.rating} onChange={handleChange} min="1" max="5" />
//                     {errors.rating && <div className="invalid-feedback">{errors.rating}</div>}
//                 </div>

//                 <div className="mb-3">
//                     <label htmlFor='comment' className="form-label">Comment</label>
//                     <input id="comment" data-testid="comment-input" className={`form-control ${errors.comment ? 'is-invalid' : ''}`} name="comment" value={form.comment} onChange={handleChange} rows="5" />
//                     {errors.comment && <div className="invalid-feedback">{errors.comment}</div>}
//                 </div>

//                 <button data-testid="submit-button" type="submit" className="btn btn-primary" disabled={loading}>
//                     {loading ? 'Submitting...' : 'Submit'}
//                 </button>
//             </form>
//             {message && <div className="alert alert-info mt-3">{message}</div>}
//         </div>
//     );
// }


// import React, { useState } from 'react';
// import { submitFeedback } from '../utils/api';
// import api from '../utils/api';
// import { useNavigate } from 'react-router-dom';
// import { useNavigate as useRouterNavigate } from "react-router-dom";

// const useSafeNavigate = () => {
//     try {
//         return useRouterNavigate();
//         } catch {
//         return () => { }; // do nothing in tests
//         }
//         };

//         function formatIsoNow() {
//         const d = new Date();
//         const pad = n => String(n).padStart(2, '0');
//         return `${d.getFullYear()} -${pad(d.getMonth() + 1)} -${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
//         }

//         export default function FeedbackForm() {
//         const [form, setForm] = useState({ email: '', productId: '', category: '', rating: '', comment: '' });
//         const [errors, setErrors] = useState({});
//         const [loading, setLoading] = useState(false);
//         const [message, setMessage] = useState('');
//         const navigate = useSafeNavigate();

//         const validate = () => {
//         const e = {};


//         const emailRegex = /^[^\s@]+@[^\s@]+\.(com|in)$/;
//         if (!form.userId.trim()) {
//         e.userId = 'Email ID is required';
//         } else if (!emailRegex.test(form.userId.trim())) {
//         e.userId = 'Invalid Email ID';
//         }

//         if (!form.productId.trim()) e.productId = 'Product ID is required';
//         const r = Number(form.rating);
//         if (!form.rating) e.rating = 'Rating is required';
//         else if (!Number.isInteger(r) || r < 1 || r > 5) e.rating = 'Rating must be between 1 and 5';
//         if (!form.comment.trim()) e.comment = 'Comment must be between 10 and 500';
//         else if (form.comment.trim().length < 10) e.comment = 'Comment must be between 10 and 500';
//         else if (form.comment.trim().length > 500) e.comment = 'Comment must be between 10 and 500';

//         setErrors(e);
//         return Object.keys(e).length === 0;
//         };

//         const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

//         const handleSubmit = async (ev) => {
//         ev.preventDefault();
//         setMessage('');
//         if (!validate()) return;
//         setLoading(true);
//         try {
//         const payload = {
//         email: form.userId.trim(),
//         productId: form.productId.trim(),
//         rating: Number(form.rating),
//         comment: form.comment.trim()
//         };
//         if (form.category && form.category.trim()) {
//         payload.category = form.category.trim();
//         }

//         const res = await submitFeedback(payload);
//         setMessage('Feedback submitted successfully!');
//         setForm({ userId: '', productId: '', rating: '', comment: '' });

//         setErrors({});
//         setTimeout(() => navigate('/user-feedback'), 800);
//         } catch (err) {
//         const text = err?.response?.data?.message || 'Failed to submit feedback';
//         setMessage(text);
//         } finally {
//         setLoading(false);
//         }
//         };

//         return (
//         <div className="container mt-4">
//         <h2 className="mb-4">Submit Feedback</h2>
//         <form onSubmit={handleSubmit} noValidate className="card p-4 shadow-sm"
//         style={{ backgroundColor: 'rgba(15, 23, 42, 1.0)' }}>
//         <div className="mb-3">
//         <label htmlFor='userId' className="form-label">Email</label>
//         <input
//         id="userId"
//         data-testid="userId-input"
//         className={`form-control ${errors.userId ? 'is-invalid' : ''}`}
//         name="userId"
//         value={form.userId}
//         onChange={handleChange}
//         />
//             {errors.userId && <div className="invalid-feedback">{errors.userId}</div>}
//             </div>

//             <div className="mb-3">
//             <label htmlFor='productId' className="form-label">Product ID</label>
//             <input
//             id="productId"
//             data-testid="productId-input"
//             className={`form-control ${errors.productId ? 'is-invalid' : ''}`}
//             name="productId"
//             value={form.productId}
//             onChange={handleChange}
//            / >
//                 {errors.productId && <div className="invalid-feedback">{errors.productId}</div>}
//                 </div>

//                 <div className="mb-3">
//                 <label htmlFor='category' className="form-label">Category (optional)</label>
//                 <input
//                 id="category"
//                 data-testid="category-input"
//                 className="form-control"
//                 name="category"
//                 value={form.category}
//                 onChange={handleChange}
//                 />
//                     </div>

//                     <div className="mb-3">
//                         <label htmlFor='rating' className="form-label">Rating</label>
//                         <input
//                         id="rating"
//                         data-testid="rating-select"
//                         className={`form-control ${errors.rating ? 'is-invalid' : ''}`}
//                         name="rating"
//                         value={form.rating}
//                         onChange={handleChange}
//                         min="1"
//                         max="5"
//                        / >
//                             {errors.rating && <div className="invalid-feedback">{errors.rating}</div>}
//                             </div>

//                             <div className="mb-3">
//                             <label htmlFor='comment' className="form-label">Comment</label>
//                             <input
//                             id="comment"
//                             data-testid="comment-input"
//                             className={`form-control ${errors.comment ? 'is-invalid' : ''}`}
//                             name="comment"
//                             value={form.comment}
//                             onChange={handleChange}
//                             rows="5"
//                             />
//                                 {errors.comment && <div className="invalid-feedback">{errors.comment}</div>}
//                                 </div>

//                                 <button data-testid="submit-button" type="submit" className="btn btn-primary" disabled={loading}>
//                                 {loading ? 'Submitting...' : 'Submit'}
//                                 </button>
//                                 </form>
//                                 {message && <div className="alert alert-info mt-3">{message}</div>}
//                                 </div>
//                                 );
//                                 }
    
import React, { useState } from 'react';
import { submitFeedback } from '../utils/api';
import api from '../utils/api';
import { useNavigate } from 'react-router-dom';
import { useNavigate as useRouterNavigate } from "react-router-dom";

const useSafeNavigate = () => {
    try {
        return useRouterNavigate();
    } catch {
        return () => { }; // do nothing in tests
    }
};

function formatIsoNow() {
const d = new Date();
const pad = n => String(n).padStart(2, '0');
return `${d.getFullYear()} -${pad(d.getMonth() + 1)} -${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

export default function FeedbackForm() {
const [form, setForm] = useState({ email: '', productId: '', category: '', rating: '', comment: '' });
const [errors, setErrors] = useState({});
const [loading, setLoading] = useState(false);
const [message, setMessage] = useState('');
const navigate = useSafeNavigate();

const validate = () => {
const e = {};
const emailRegex = /^[^\s@]+@[^\s@]+\.(com|in)$/;

if (!form.email.trim()) {
e.email = 'Email ID is required';
} else if (!emailRegex.test(form.email.trim())) {
e.email = 'Invalid Email ID';
}

if (!form.productId.trim()) e.productId = 'Product ID is required';
const r = Number(form.rating);
if (!form.rating) e.rating = 'Rating is required';
else if (!Number.isInteger(r) || r < 1 || r > 5) e.rating = 'Rating must be between 1 and 5';
if (!form.comment.trim()) e.comment = 'Comment must be between 10 and 500';
else if (form.comment.trim().length < 10) e.comment = 'Comment must be between 10 and 500';
else if (form.comment.trim().length > 500) e.comment = 'Comment must be between 10 and 500';

setErrors(e);
return Object.keys(e).length === 0;
};

const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

const handleSubmit = async (ev) => {
ev.preventDefault();
setMessage('');
if (!validate()) return;
setLoading(true);
try {
const payload = {
email: form.email.trim(),
productId: form.productId.trim(),
rating: Number(form.rating),
comment: form.comment.trim()
};
if (form.category && form.category.trim()) {
payload.category = form.category.trim();
}

const res = await submitFeedback(payload);
setMessage('Feedback submitted successfully!');
setForm({ email: '', productId: '', rating: '', comment: '' });

setErrors({});
setTimeout(() => navigate('/user-feedback'), 800);
} catch (err) {
const text = err?.response?.data?.message || 'Failed to submit feedback';
setMessage(text);
} finally {
setLoading(false);
}
};

return (
<div className="container mt-4">
<h2 className="mb-4">Submit Feedback</h2>
<form onSubmit={handleSubmit} noValidate className="card p-4 shadow-sm"
style={{ backgroundColor: 'rgba(15, 23, 42, 1.0)' }}>
<div className="mb-3">
<label htmlFor='email' className="form-label">Email</label>
<input
id="email"
data-testid="email-input"
className={`form-control ${errors.email ? 'is-invalid' : ''}`}
name="email"
value={form.email}
onChange={handleChange}
/>
{errors.email && <div className="invalid-feedback">{errors.email}</div>}
</div>

<div className="mb-3">
<label htmlFor='productId' className="form-label">Product ID</label>
<input
id="productId"
data-testid="productId-input"
className={`form-control ${errors.productId ? 'is-invalid' : ''}`}
name="productId"
value={form.productId}
onChange={handleChange}
/>
    {errors.productId && <div className="invalid-feedback">{errors.productId}</div>}
    </div>

    <div className="mb-3">
    <label htmlFor='category' className="form-label">Category (optional)</label>
    <input
    id="category"
    data-testid="category-input"
    className="form-control"
    name="category"
    value={form.category}
    onChange={handleChange}
    />
        </div>

        <div className="mb-3">
            <label htmlFor='rating' className="form-label">Rating</label>
            <input
            id="rating"
            data-testid="rating-select"
            className={`form-control ${errors.rating ? 'is-invalid' : ''}`}
            name="rating"
            value={form.rating}
            onChange={handleChange}
            min="1"
            max="5"
              />
                {errors.rating && <div className="invalid-feedback">{errors.rating}</div>}
                </div>

                <div className="mb-3">
                <label htmlFor='comment' className="form-label">Comment</label>
                <input
                id="comment"
                data-testid="comment-input"
                className={`form-control ${errors.comment ? 'is-invalid' : ''}`}
                name="comment"
                value={form.comment}
                onChange={handleChange}
                rows="5"
                />
                    {errors.comment && <div className="invalid-feedback">{errors.comment}</div>}
                    </div>

                    <button data-testid="submit-button" type="submit" className="btn btn-primary" disabled={loading}>
                    {loading ? 'Submitting...' : 'Submit'}
                    </button>
                    </form>
                    {message && <div className="alert alert-info mt-3">{message}</div>}
                    </div>
                    );
                    }
    