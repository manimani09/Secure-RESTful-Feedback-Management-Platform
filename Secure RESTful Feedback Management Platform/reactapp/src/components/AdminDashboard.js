import React, { useEffect, useState } from 'react';
import { getAdminMetrices } from '../utils/api';

export default function AdminDashboard() {
    const [metrics, setMetrics] = useState({ total: 0, pendingCount: 0, statusBreakdown: {}, averageRating: 0, categoryDistribution: {} });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const load = async () => {
        setLoading(true);
        setError('');
        try {
            const res = await getAdminMetrices();
            const data = res?.data || res || {};
            setMetrics({
                total: data.total || 0,
                pendingCount: data.pendingCount || 0,
                statusBreakdown: data.statusBreakdown || {},
                averageRating: typeof data.averageRating === 'number' ? data.averageRating : 0,
                categoryDistribution: data.categoryDistribution || {}
                });
                } catch (e) {
                setError(e?.response?.data?.message || 'Failed to load metrics');
                } finally {
                setLoading(false);
                }
                };

                useEffect(() => { load(); }, []);

                const statusEntries = Object.entries(metrics.statusBreakdown);
                const pendingCount = (metrics.statusBreakdown && (
                metrics.statusBreakdown.Pending ?? metrics.statusBreakdown.PENDING ?? metrics.statusBreakdown.New
                )) || 0;
                const approvedCount = (metrics.statusBreakdown && (
                metrics.statusBreakdown.Approved ?? metrics.statusBreakdown.APPROVED ?? metrics.statusBreakdown['In Progress']
                )) || 0;
                const rejectedCount = (metrics.statusBreakdown && (
                    metrics.statusBreakdown.Rejected ?? metrics.statusBreakdown.REJECTED ?? metrics.statusBreakdown.Resolved
                    )) || 0;
                    const categoryEntries = Object.entries(metrics.categoryDistribution);

                    return (
                    <div style={{ padding: 20 }}>
                    <h2>Admin Dashboard</h2>

                    <div style={{ marginBottom: 12 }}>
                    <button onClick={load} disabled={loading}>{loading ? 'Loading...' : 'Refresh'}</button>
                    </div>

                    {error && <div className="alert alert-danger">{error}</div>}

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 12 }}>
                    <div className="card" style={{ padding: 16 }}>
                    <div style={{ fontSize: 12, color: '#666' }}>Total Feedback</div>
                    <div style={{ fontSize: 28, fontWeight: 700 }}>{metrics.total}</div>
                    </div>
                    <div className="card" style={{ padding: 16 }}>
                    <div style={{ fontSize: 12, color: '#666' }}>Average Rating</div>
                    <div style={{ fontSize: 28, fontWeight: 700 }}>{metrics.averageRating.toFixed(2)}</div>
                    </div>
                    </div>

                    <div style={{ marginTop: 20, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                    <div className="card" style={{ padding: 16 }}>
                    <h4>Status Breakdown</h4>
                    {(statusEntries.length === 0) ? (
                    <div>No data</div>
                    ) : (
                    <ul>
                    <li>New: {pendingCount}</li>
                    <li>Pending: {pendingCount}</li>
                    <li>Approved: {approvedCount}</li>
                    <li>Rejected: {rejectedCount}</li>
                    </ul>
                    )}
                    </div>
                    <div className="card" style={{ padding: 16 }}>
                    <h4>Category Distribution</h4>
                    {categoryEntries.length === 0 ? (
                    <div>No data</div>
                    ) : (
                    <ul>
                    {categoryEntries.map(([k, v]) => (
                    <li key={k}>{k}: {v}</li>
                    ))}
                    </ul>
                    )}
                    </div>
                    </div>
                    </div>
                    );
                    }


               