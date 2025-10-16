import React, { useState } from 'react';
import { Card, Form, Button, InputGroup, Alert } from 'react-bootstrap';

const UrlShortenerForm = ({ onSubmit, loading }) => {
  const [longUrl, setLongUrl] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    // Client-side validation
    if (!longUrl.trim()) {
      setError('Please enter a URL');
      return;
    }

    // Validate URL format
    try {
      const url = new URL(longUrl);
      if (url.protocol !== 'http:' && url.protocol !== 'https:') {
        setError('URL must start with http:// or https://');
        return;
      }
    } catch (err) {
      setError('Please enter a valid URL');
      return;
    }

    onSubmit(longUrl);
    setLongUrl('');
  };

  return (
    <Card className="mb-4 shadow-sm">
      <Card.Body>
        <h5 className="mb-3">Create Short URL</h5>
        {error && <Alert variant="danger" dismissible onClose={() => setError('')}>{error}</Alert>}
        <Form onSubmit={handleSubmit}>
          <InputGroup className="mb-3">
            <Form.Control
              type="text"
              placeholder="Enter long URL (e.g., https://example.com/very-long-url)"
              value={longUrl}
              onChange={(e) => setLongUrl(e.target.value)}
              disabled={loading}
            />
            <Button
              variant="primary"
              type="submit"
              disabled={loading}
            >
              {loading ? 'Shortening...' : 'Shorten'}
            </Button>
          </InputGroup>
        </Form>
      </Card.Body>
    </Card>
  );
};

export default UrlShortenerForm;
