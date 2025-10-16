import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Container, Spinner, Alert } from 'react-bootstrap';
import { authenticateWithGoogle } from '../api/authApi';

const AuthCallback = ({ onLoginSuccess }) => {
  const navigate = useNavigate();
  const [error, setError] = useState('');

  useEffect(() => {
    const handleCallback = async () => {
      try {
        // Get authorization code from URL
        const urlParams = new URLSearchParams(window.location.search);
        const code = urlParams.get('code');

        if (!code) {
          setError('No authorization code received');
          return;
        }

        // Exchange code for user info
        const data = await authenticateWithGoogle(code);

        if (data.success && data.user) {
          // Save user to localStorage
          localStorage.setItem('user', JSON.stringify(data.user));
          onLoginSuccess(data.user);
          navigate('/dashboard');
        } else {
          setError('Authentication failed');
        }
      } catch (err) {
        console.error('Auth callback error:', err);
        setError(err.response?.data?.error || 'Authentication failed');
      }
    };

    handleCallback();
  }, [navigate, onLoginSuccess]);

  return (
    <Container className="d-flex align-items-center justify-content-center min-vh-100">
      <div className="text-center">
        {error ? (
          <Alert variant="danger">
            <Alert.Heading>Authentication Error</Alert.Heading>
            <p>{error}</p>
            <hr />
            <div className="d-flex justify-content-end">
              <a href="/" className="btn btn-outline-danger">
                Back to Login
              </a>
            </div>
          </Alert>
        ) : (
          <>
            <Spinner animation="border" variant="primary" className="mb-3" />
            <h5>Authenticating...</h5>
            <p className="text-muted">Please wait while we sign you in</p>
          </>
        )}
      </div>
    </Container>
  );
};

export default AuthCallback;
