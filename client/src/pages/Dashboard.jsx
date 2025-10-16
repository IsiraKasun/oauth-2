import React, { useState, useEffect } from 'react';
import { Container, Alert } from 'react-bootstrap';
import Navbar from '../components/Navbar.jsx';
import UserProfile from '../components/UserProfile.jsx';
import UrlShortenerForm from '../components/UrlShortenerForm.jsx';
import UrlList from '../components/UrlList.jsx';
import { createShortUrl, getUserUrls } from '../api/urlApi';

const Dashboard = ({ user, onLogout }) => {
  const [urls, setUrls] = useState([]);
  const [loading, setLoading] = useState(false);
  const [notification, setNotification] = useState(null);

  // Fetch user's URLs on mount
  useEffect(() => {
    if (user?.googleId) {
      fetchUrls();
    }
  }, [user]);

  const fetchUrls = async () => {
    try {
      const data = await getUserUrls(user.googleId);
      if (data.success) {
        // Sort by creation date (newest first)
        const sortedUrls = data.data.sort(
          (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
        );
        setUrls(sortedUrls);
      }
    } catch (error) {
      console.error('Error fetching URLs:', error);
      showNotification('Failed to load URLs', 'danger');
    }
  };

  const handleCreateShortUrl = async (longUrl) => {
    setLoading(true);
    try {
      const data = await createShortUrl(longUrl, user.googleId);
      if (data.success) {
        showNotification('Short URL created successfully!', 'success');
        // Refresh the list
        await fetchUrls();
      }
    } catch (error) {
      console.error('Error creating short URL:', error);
      showNotification(
        error.response?.data?.error || 'Failed to create short URL',
        'danger'
      );
    } finally {
      setLoading(false);
    }
  };

  const showNotification = (message, variant) => {
    setNotification({ message, variant });
    setTimeout(() => setNotification(null), 5000);
  };

  return (
    <>
      <Navbar user={user} onLogout={onLogout} />
      <Container style={{ maxWidth: '900px' }}>
        {notification && (
          <Alert
            variant={notification.variant}
            dismissible
            onClose={() => setNotification(null)}
          >
            {notification.message}
          </Alert>
        )}
        <UserProfile user={user} />
        <UrlShortenerForm onSubmit={handleCreateShortUrl} loading={loading} />
        <UrlList urls={urls} />
      </Container>
    </>
  );
};

export default Dashboard;
