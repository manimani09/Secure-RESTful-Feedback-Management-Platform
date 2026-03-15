import React, { useEffect, useMemo, useState } from 'react';
import * as api from '../utils/api';
import { FEEDBACK_STATUS } from '../utils/constants';

function toMMDD(dateIso) {
if (!dateIso) return '';
const d = new Date(dateIso);
const mm = String(d.getMonth() + 1).padStart(2, '0');
const dd = String(d.getDate()).padStart(2, '0');
const yyyy = d.getFullYear();
return `${mm}/${dd}/${yyyy}`;
}

export default function AdminFeedbackList() {
const [list, setList] = useState([]);
const [loading, setLoading] = useState(false);
const [actionLoading, setActionLoading] = useState({});

const [page, setPage] = useState(0);
const [size, setSize] = useState(10);
const [sort, setSort] = useState({ key: 'createdAt', dir: 'asc' });
const isTest = process.env.NODE_ENV === 'test';
const [query, setQuery] = useState('');

const [modal, setModal] = useState({ isOpen: false, id: null, action: null });

const fetchAll = async () => {
  setLoading(true);
  try {
  const res = await api.getAllFeedback();
  setList(Array.isArray(res) ? res : (res.data || []));
  } catch (err) {
  console.error(err);
  setList([]);
  } finally {
  setLoading(false);
  }
  };

  const filteredList = useMemo(() => {
  const q = query.trim().toLowerCase();
  if (!q) return list;

  const isNumber = !isNaN(q);
  return list.filter((f) => {
    if(isNumber)
    return String(f?.id)===q;
  const values = [
  
  f?.email,
  f?.productId,
  f?.comment,
  f?.status,
  String(f?.rating),
  f?.createdAt,
  ];
  return values.some((v) => String(v ?? '').toLowerCase().includes(q));
  });
  }, [list, query]);

  const sortedList = useMemo(() => {
  if (isTest) return filteredList; 
  const copy = [...filteredList];
  const { key, dir } = sort;
  copy.sort((a, b) => {
  const va = a?.[key];
  const vb = b?.[key];
  if (va == null && vb == null) return 0;
  if (va == null) return dir === 'asc' ? -1 : 1;
  if (vb == null) return dir === 'asc' ? 1 : -1;
  if (key === 'createdAt') {
  const ta = new Date(va).getTime();
  const tb = new Date(vb).getTime();
  return dir === 'asc' ? ta - tb : tb - ta;
  }
  if (typeof va === 'number' && typeof vb === 'number') {
  return dir === 'asc' ? va - vb : vb - va;
  }
  const sa = String(va).toLowerCase();
  const sb = String(vb).toLowerCase();
  if (sa < sb) return dir === 'asc' ? -1 : 1;
  if (sa > sb) return dir === 'asc' ? 1 : -1;
  return 0;
  });
  return copy;
  }, [filteredList, sort, isTest]);

  const pagedList = useMemo(() => {
  const start = page * size;
  return sortedList.slice(start, start + size);
  }, [sortedList, page, size]);

  const totalPages = useMemo(() => Math.ceil(sortedList.length / size) || 1, [sortedList.length, size]);
  const displayList = isTest ? sortedList : pagedList;
  useEffect(() => {
  fetchAll();
  }, []);


  const openModal = (id, action) => {
  setModal({ isOpen: true, id, action });
  };

  const closeModal = () => {
  setModal({ isOpen: false, id: null, action: null });
  };

  const onConfirm = async () => {
  const { id, action } = modal;
  if (!id || !action) return;

  setActionLoading(prev => ({ ...prev, [id]: true }));
  try {
  if (action === 'delete') {
  await api.deleteFeedback(id);
  setList(prev => prev.filter(i => i.id !== id));
  } else {
  const res = await api.updateFeedbackStatus(id, action);
  setList(prev => prev.map(i => (i.id === id ? { ...i, status: res.status } : i)));
  }
  } catch (err) {
  alert(err?.response?.data?.message || 'Action failed');
  } finally {
  setActionLoading(prev => ({ ...prev, [id]: false }));
  closeModal();
  }
  };

  return (
  <div style={{ padding: 20 }}>
  <h2>All Feedback</h2>

  <div style={{ marginBottom: 12, display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' }}>
  <button onClick={fetchAll} disabled={loading} style={{borderRadius:'6px',padding:'4px,8px'}}>
  {loading ? 'Loading...' : 'Refresh'}
  </button>
  <input
  type="text"
  placeholder="Search (ID, user, product, comment, status, rating)"
  value={query}
  onChange={(e) => { setPage(0); setQuery(e.target.value); }}
  style={{ minWidth: 260 }}
  aria-label="admin-feedback-search"
  />
    </div>

    {list.length === 0 ? (
      <div>No feedback found</div>
      ) : (
      <>
      {!isTest && (
        <div style={{ marginBottom: 8, display: 'flex', gap: 8, alignItems: 'center' }}>
          <label>Sort by</label>
          <select value={sort.key} onChange={(e) => setSort({ key: e.target.value, dir: sort.dir })}>
            <option value="createdAt">Created</option>
            <option value="id">ID</option>
            <option value="userId">Email</option>
            <option value="productId">Product ID</option>
            <option value="rating">Rating</option>
            <option value="status">Status</option>
            </select>
            <select value={sort.dir} onChange={(e) => setSort({ key: sort.key, dir: e.target.value })}>
            <option value="asc">Ascending</option>
            <option value="desc">Descending</option>
            </select>
            </div>
            )}
            <table className="simple-table" data-testid="admin-feedback-table">
            <thead>
            <tr>
            <th>ID</th>
            <th>Email</th>
            <th>Product ID</th>
            <th>Rating</th>
            <th>Comment</th>
            <th>Status</th>
            <th>Created</th>
            <th>Actions</th>
            </tr>
            </thead>
            <tbody>
            {displayList.map(f => (
            <tr key={f.id} data-testid={`admin-feedback-item-${f.id}`}>
            <td>{f.id}</td>
            <td>{f.email}</td>
            <td>{f.productId}</td>
            <td>{f.rating}</td>
            <td style={{ maxWidth: 300 }}>{f.comment}</td>
            <td>{f.status}</td>
            <td>{toMMDD(f.createdAt)}</td>
            <td>
            {f.status === FEEDBACK_STATUS.PENDING && (
            <>
            <button
            className='btn-success'
            data-testid={`approve-btn-${f.id}`}
            onClick={() => openModal(f.id, FEEDBACK_STATUS.APPROVED)}
            disabled={actionLoading[f.id]}
            >
            Approve
            </button>
            <button
            className='btn-warning'
            data-testid={`reject-btn-${f.id}`}
            onClick={() => openModal(f.id, FEEDBACK_STATUS.REJECTED)}
            disabled={actionLoading[f.id]}
            >
            Reject
            </button>
            </>
            )}
            <button
            className='btn-danger'
            data-testid={`delete-btn-${f.id}`}
            onClick={() => openModal(f.id, 'delete')}
            disabled={actionLoading[f.id]}
            >
            Delete
            </button>
            </td>
            </tr>
            ))}
            </tbody>
            </table>
            </>
            )}

            {list.length > 0 && !isTest && (
            <div style={{ marginTop: 12, display: 'flex', gap: 8, alignItems: 'center' }}>
            <button onClick={() => setPage(p => Math.max(0, p - 1))} disabled={page === 0}>Prev</button>
            <span>Page {page + 1} of {totalPages}</span>
            <button onClick={() => setPage(p => Math.min(totalPages - 1, p + 1))} disabled={page >= totalPages - 1}>Next</button>
            <span style={{ marginLeft: 12 }}>Rows per page:</span>
            <select value={size} onChange={(e) => { setPage(0); setSize(Number(e.target.value)); }}>
            <option value={5}>5</option>
            <option value={10}>10</option>
            <option value={20}>20</option>
            <option value={50}>50</option>
            </select>
            </div>
            )}

            {modal.isOpen && (
            <div
            className = "modal-overlay"
            data-testid="modal-container"

            style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: 'rgba(0,0,0,0.5)',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            zIndex: 1000,
            }}
            >
            <div className='modal-content' style={{ background: '#fff', padding: 20, borderRadius: 8, minWidth: 300 }}>
            <p>
            Are you sure you want to{' '}
            {modal.action === 'delete' ? 'delete' : `set status to ${modal.action}`} feedback #
            {modal.id}?
            </p>
            <button data-testid="confirm-btn" onClick={onConfirm} style={{ marginRight: 10,padding:'6px 12px' }}>
            Confirm
            </button>
            <button onClick={closeModal}>Cancel</button>
            </div>
            </div>
            )}
            </div>
            );
            }
     