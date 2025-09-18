import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axiosInstance from '../components/api_config/axios';
import { API_URLS } from '../components/api_config/api_urls';
import * as XLSX from 'xlsx';

interface PaginationData {
  current_page: number;
  per_page: number;
  total_records: number;
  total_pages: number;
  has_next: boolean;
  has_prev: boolean;
}

const Dashboard: React.FC = () => {
  const [user, setUser] = useState({ email: '', loginTime: '' });
  const [data, setData] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [isExporting, setIsExporting] = useState<boolean>(false);
  const [error, setError] = useState<string>('');
  const [pagination, setPagination] = useState<PaginationData>({
    current_page: 1,
    per_page: 10,
    total_records: 0,
    total_pages: 0,
    has_next: false,
    has_prev: false
  });
  const navigate = useNavigate();
  console.log(user);
  
  const columns = [
    { key: 'id', label: 'ID' },
    { key: 'full_name', label: 'Full Name' },
    { key: 'email', label: 'Email' },
    { key: 'phone_number', label: 'Phone Number' },
    { key: 'createdat', label: 'Created At' },
    { key: 'updatedat', label: 'Updated At' },
  ] as const;

  const formatDateTime = (value: unknown): string => {
    if (!value) return '';
    const date = new Date(String(value));
    if (isNaN(date.getTime())) return String(value);
    return date.toLocaleString('en-IN', {
      year: 'numeric',
      month: 'short',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false,
    });
  };

  // Function to format date for Excel export
  const formatDateForExcel = (value: unknown): string => {
    if (!value) return '';
    const date = new Date(String(value));
    if (isNaN(date.getTime())) return String(value);
    return date.toLocaleString('en-IN', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false,
    });
  };

  useEffect(() => {
    // Check if user is logged in
    const isLogin = localStorage.getItem('isLogin');
    if (!isLogin || isLogin !== 'true') {
      navigate('/login');
      return;
    }

    // Set user info
    setUser({
      email: localStorage.getItem('userEmail') || 'user@example.com',
      loginTime: new Date().toLocaleString()
    });
  }, [navigate]);

  const fetchData = async (page: number = 1) => {
    const isLogin = localStorage.getItem('isLogin');
    if (!isLogin || isLogin !== 'true') return;

    try {
      setIsLoading(true);
      setError('');
      // Add pagination parameters to the API call
      const response = await axiosInstance.get(`${API_URLS.FORM.GET_FORM}?page=${page}&per_page=10`);
      
      // Handle the response structure based on your Postman screenshot
      if (response.data) {
        const responseData = response.data.data || [];
        const paginationData = response.data.pagination || {};
        
        setData(responseData);
        setPagination({
          current_page: paginationData.current_page || 1,
          per_page: paginationData.per_page || 10,
          total_records: paginationData.total_records || 0,
          total_pages: paginationData.total_pages || 0,
          has_next: paginationData.has_next || false,
          has_prev: paginationData.has_prev || false
        });
      } else {
        setData([]);
        setPagination({
          current_page: 1,
          per_page: 10,
          total_records: 0,
          total_pages: 0,
          has_next: false,
          has_prev: false
        });
      }
    } catch (err: any) {
      setError(err?.response?.data?.message || err?.message || 'Failed to load data');
      setData([]);
    } finally {
      setIsLoading(false);
    }
  };

  // Function to fetch all data for export
  const fetchAllDataForExport = async (): Promise<any[]> => {
    const isLogin = localStorage.getItem('isLogin');
    if (!isLogin || isLogin !== 'true') return [];

    try {
      // Fetch all data by using a large per_page value or making multiple requests
      // Option 1: Try to get all data in one request
      const response = await axiosInstance.get(`${API_URLS.FORM.GET_FORM}?page=1&per_page=10000`);
      
      if (response.data && response.data.data) {
        return response.data.data;
      }
      
      // Option 2: If the above doesn't work, fetch all pages
      const allData: any[] = [];
      let currentPage = 1;
      let hasMore = true;
      
      while (hasMore) {
        const pageResponse = await axiosInstance.get(`${API_URLS.FORM.GET_FORM}?page=${currentPage}&per_page=100`);
        
        if (pageResponse.data && pageResponse.data.data) {
          allData.push(...pageResponse.data.data);
          
          const paginationData = pageResponse.data.pagination || {};
          hasMore = paginationData.has_next || false;
          currentPage++;
        } else {
          hasMore = false;
        }
        
        // Safety check to prevent infinite loop
        if (currentPage > 100) break;
      }
      
      return allData;
    } catch (err) {
      console.error('Error fetching data for export:', err);
      return [];
    }
  };

  // Function to export data to Excel
  const exportToExcel = async () => {
    try {
      setIsExporting(true);
      
      // Fetch all data
      const allData = await fetchAllDataForExport();
      
      if (allData.length === 0) {
        alert('No data available to export');
        return;
      }

      // Prepare data for Excel export
      const excelData = allData.map((row) => {
        const exportRow: any = {};
        
        columns.forEach((col) => {
          const key = col.key as unknown as string;
          let value = (row as any)?.[key] ?? 
                     (key === 'createdat' ? (row as any)?.['createdAt'] : 
                      key === 'updatedat' ? (row as any)?.['updatedAt'] : undefined);
          
          // Format dates properly for Excel
          if (key === 'createdat' || key === 'updatedat') {
            exportRow[col.label] = formatDateForExcel(value);
          } else if (value == null) {
            exportRow[col.label] = '';
          } else if (typeof value === 'object') {
            exportRow[col.label] = JSON.stringify(value);
          } else {
            exportRow[col.label] = String(value);
          }
        });
        
        return exportRow;
      });

      // Create workbook and worksheet
      const workbook = XLSX.utils.book_new();
      const worksheet = XLSX.utils.json_to_sheet(excelData);

      // Auto-size columns
      const colWidths = columns.map(col => {
        const maxLength = Math.max(
          col.label.length,
          ...excelData.map(row => String(row[col.label] || '').length)
        );
        return { wch: Math.min(maxLength + 2, 50) }; // Max width of 50 characters
      });
      worksheet['!cols'] = colWidths;

      // Add worksheet to workbook
      XLSX.utils.book_append_sheet(workbook, worksheet, 'Leads Data');

      // Generate filename with current date
      const now = new Date();
      const dateStr = now.toISOString().split('T')[0]; // YYYY-MM-DD format
      const timeStr = now.toTimeString().split(' ')[0].replace(/:/g, '-'); // HH-MM-SS format
      const filename = `leads_export_${dateStr}_${timeStr}.xlsx`;

      // Save file
      XLSX.writeFile(workbook, filename);
      
      // Show success message
      alert(`Data exported successfully! Downloaded as ${filename}`);
      
    } catch (error) {
      console.error('Error exporting to Excel:', error);
      alert('Failed to export data. Please try again.');
    } finally {
      setIsExporting(false);
    }
  };

  useEffect(() => {
    fetchData(1);
  }, []);

  const handlePageChange = (newPage: number) => {
    if (newPage >= 1 && newPage <= pagination.total_pages) {
      fetchData(newPage);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('isLogin');
    localStorage.removeItem('userEmail');
    navigate('/login');
  };

  const renderPaginationButtons = () => {
    const buttons = [];
    const maxButtons = 5;
    const currentPage = pagination.current_page;
    const totalPages = pagination.total_pages;

    if (totalPages <= maxButtons) {
      // Show all pages if total pages is less than or equal to max buttons
      for (let i = 1; i <= totalPages; i++) {
        buttons.push(
          <button
            key={i}
            onClick={() => handlePageChange(i)}
            className={`pagination-btn ${currentPage === i ? 'active' : ''}`}
          >
            {i}
          </button>
        );
      }
    } else {
      // Show first page
      buttons.push(
        <button
          key={1}
          onClick={() => handlePageChange(1)}
          className={`pagination-btn ${currentPage === 1 ? 'active' : ''}`}
        >
          1
        </button>
      );

      // Show ellipsis if needed
      if (currentPage > 3) {
        buttons.push(<span key="ellipsis1" className="pagination-ellipsis">...</span>);
      }

      // Show current page and surrounding pages
      const start = Math.max(2, currentPage - 1);
      const end = Math.min(totalPages - 1, currentPage + 1);

      for (let i = start; i <= end; i++) {
        buttons.push(
          <button
            key={i}
            onClick={() => handlePageChange(i)}
            className={`pagination-btn ${currentPage === i ? 'active' : ''}`}
          >
            {i}
          </button>
        );
      }

      // Show ellipsis if needed
      if (currentPage < totalPages - 2) {
        buttons.push(<span key="ellipsis2" className="pagination-ellipsis">...</span>);
      }

      // Show last page
      if (totalPages > 1) {
        buttons.push(
          <button
            key={totalPages}
            onClick={() => handlePageChange(totalPages)}
            className={`pagination-btn ${currentPage === totalPages ? 'active' : ''}`}
          >
            {totalPages}
          </button>
        );
      }
    }

    return buttons;
  };

  return (
    <div className="dashboard-page">
      <nav className="dashboard-nav">
        <div className="nav-container">
        <div className="navbar-brand">
          <img src="/favicon.png" alt="Your New Image" className="brand-image" />
          <img src="/thejuslogotext.png" alt="Thejus Homes" className="brand-image" />
        </div>
          <div className="nav-actions">
            {/* <span className="user-info">Welcome, {user.email}</span> */}
            <button onClick={handleLogout} className="logout-btn">Logout</button>
          </div>
        </div>
      </nav>

      <div className="dashboard-content">
        <div className="container">
          <div className="dashboard-header">
            <h2>Leads Management</h2>
            {/* Export Button */}
            <div className="export-section">
              <button 
                onClick={exportToExcel} 
                disabled={isExporting || isLoading}
                className="export-btn"
              >
                {isExporting ? 'Exporting...' : 'Export to Excel'}
              </button>
            </div>
          </div>

          <div className="data-section">
            {isLoading && (
              <div className="info-banner loading">Loading...</div>
            )}
            {!!error && !isLoading && (
              <div className="info-banner error">{error}</div>
            )}
            {!isLoading && !error && (
              <div className="table-wrapper">
                {data.length === 0 ? (
                  <div className="info-banner empty">No data found</div>
                ) : (
                  <>
                    <table className="data-table">
                      <thead>
                        <tr>
                          {columns.map((col) => (
                            <th key={col.key}>{col.label}</th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {data.map((row, idx) => (
                          <tr key={idx}>
                            {columns.map((col) => {
                              const key = col.key as unknown as string;
                              const value = (row as any)?.[key] ?? (key === 'createdat' ? (row as any)?.['createdAt'] : key === 'updatedat' ? (row as any)?.['updatedAt'] : undefined);
                              const display = key === 'createdat' || key === 'updatedat'
                                ? formatDateTime(value)
                                : value == null
                                  ? ''
                                  : typeof value === 'object'
                                    ? JSON.stringify(value)
                                    : String(value);
                              return <td key={key}>{display}</td>;
                            })}
                          </tr>
                        ))}
                      </tbody>
                    </table>

                    {/* Pagination Controls */}
                    {pagination.total_pages > 1 && (
                      <div className="pagination-container">
                        <div className="pagination-info">
                          Showing {((pagination.current_page - 1) * pagination.per_page) + 1} to {Math.min(pagination.current_page * pagination.per_page, pagination.total_records)} of {pagination.total_records} entries
                        </div>
                        <div className="pagination-controls">
                          <button
                            onClick={() => handlePageChange(pagination.current_page - 1)}
                            disabled={!pagination.has_prev}
                            className="pagination-btn nav-btn"
                          >
                            Previous
                          </button>
                          {renderPaginationButtons()}
                          <button
                            onClick={() => handlePageChange(pagination.current_page + 1)}
                            disabled={!pagination.has_next}
                            className="pagination-btn nav-btn"
                          >
                            Next
                          </button>
                        </div>
                      </div>
                    )}
                  </>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      <style>{`
        .dashboard-page {
          min-height: 100vh;
          background: #f8f9fa;
        }

        .dashboard-nav {
          background: #1A233B;
          border-bottom: 4px solid #f2a61a;
          padding: 0;
        }

        .nav-container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 18px 20px;
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .nav-brand {
          display: flex;
          align-items: center;
          gap: 16px;
        }

        .nav-logo {
          height: 40px;
          width: auto;
        }

        .nav-brand h1 {
          color: white;
          font-size: 24px;
          font-weight: 700;
          margin: 0;
        }

        .nav-actions {
          display: flex;
          align-items: center;
          gap: 20px;
        }

        .user-info {
          color: #f2a61a;
          font-weight: 500;
        }

        .logout-btn {
          background: transparent;
          color: #f2a61a;
          border: 2px solid #f2a61a;
          padding: 8px 16px;
          border-radius: 8px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .logout-btn:hover {
          background: #f2a61a;
          color: #1A233B;
        }

        .dashboard-content {
          padding: 40px 0;
        }

        .container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 20px;
        }

        .dashboard-header {
          text-align: center;
          margin-bottom: 20px;
        }

        .dashboard-header h2 {
          font-size: 2.5rem;
          font-weight: 700;
          color: #1A233B;
          margin-bottom: 8px;
        }

        .dashboard-header p {
          font-size: 1.2rem;
          color: #666;
        }

        .export-section {
          margin-top: 16px;
        }

        .export-btn {
          background: #28a745;
          color: white;
          border: none;
          padding: 10px 20px;
          border-radius: 8px;
          font-weight: 600;
          font-size: 0.9rem;
          cursor: pointer;
          transition: all 0.3s ease;
          display: inline-flex;
          align-items: center;
          gap: 8px;
        }

        .export-btn:hover:not(:disabled) {
          background: #218838;
          transform: translateY(-1px);
        }

        .export-btn:disabled {
          background: #6c757d;
          cursor: not-allowed;
          transform: none;
        }

        .total-records {
          font-size: 1rem;
          color: #666;
          margin-top: 4px;
        }

        .table-wrapper {
          background: white;
          border-radius: 16px;
          padding: 20px;
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
          overflow: auto;
        }

        .data-table {
          width: 100%;
          border-collapse: collapse;
          min-width: 600px;
        }

        .data-table thead th {
          position: sticky;
          top: 0;
          background: #1A233B;
          color: #fff;
          text-align: left;
          padding: 12px 14px;
          font-weight: 700;
        }

        .data-table tbody td {
          padding: 12px 14px;
          border-bottom: 1px solid #eee;
          color: #1A233B;
          vertical-align: top;
        }

        .data-table tbody tr:hover {
          background: #f9fafb;
        }

        /* Pagination Styles */
        .pagination-container {
          margin-top: 20px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 16px;
        }

        .pagination-info {
          color: #666;
          font-size: 0.9rem;
        }

        .pagination-controls {
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .pagination-btn {
          padding: 8px 12px;
          border: 1px solid #ddd;
          background: white;
          color: #1A233B;
          border-radius: 6px;
          cursor: pointer;
          font-size: 0.9rem;
          font-weight: 500;
          transition: all 0.2s ease;
          min-width: 40px;
        }

        .pagination-btn:hover:not(:disabled) {
          background: #f2a61a;
          color: white;
          border-color: #f2a61a;
        }

        .pagination-btn.active {
          background: #1A233B;
          color: white;
          border-color: #1A233B;
        }

        .pagination-btn:disabled {
          background: #f5f5f5;
          color: #ccc;
          border-color: #e0e0e0;
          cursor: not-allowed;
        }

        .pagination-btn.nav-btn {
          padding: 8px 16px;
          font-weight: 600;
        }

        .pagination-ellipsis {
          padding: 8px 4px;
          color: #666;
          font-size: 0.9rem;
        }

        .info-banner {
          margin: 10px 0 20px;
          padding: 12px 16px;
          border-radius: 10px;
          font-weight: 500;
        }
        .info-banner.loading { background: #fff7e6; color: #8a6d3b; border: 1px solid #ffe0a3; }
        .info-banner.error { background: #ffecec; color: #a94442; border: 1px solid #f5c6cb; }
        .info-banner.empty { background: #eef6ff; color: #1A233B; border: 1px solid #cfe2ff; }

        .card-stats {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 4px;
        }

        .stat-number {
          font-size: 2rem;
          font-weight: 700;
          color: #1A233B;
        }

        .stat-label {
          font-size: 0.9rem;
          color: #666;
        }

        .data-section { margin-top: 20px; }

        @media (max-width: 768px) {
          .nav-container {
            flex-direction: column;
            gap: 16px;
            text-align: center;
          }

          .nav-actions {
            flex-direction: column;
            gap: 12px;
          }

          .dashboard-header h2 {
            font-size: 2rem;
          }

          .pagination-container {
            flex-direction: column;
            text-align: center;
            gap: 12px;
          }

          .pagination-controls {
            flex-wrap: wrap;
            justify-content: center;
          }
        }

        @media (max-width: 480px) {
          .container {
            padding: 0 16px;
          }
          .table-wrapper { padding: 12px; }
          
          .pagination-btn {
            padding: 6px 8px;
            font-size: 0.8rem;
          }
        }
      `}</style>
    </div>
  );
};

export default Dashboard;