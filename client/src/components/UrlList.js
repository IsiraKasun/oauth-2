import React from 'react';
import { Card, Table, Button, Badge } from 'react-bootstrap';

const UrlList = ({ urls }) => {
  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
  };

  if (!urls || urls.length === 0) {
    return (
      <Card className="shadow-sm">
        <Card.Body>
          <h5 className="mb-3">Your Short URLs</h5>
          <p className="text-muted text-center py-4">
            No URLs created yet. Create your first short URL above!
          </p>
        </Card.Body>
      </Card>
    );
  }

  return (
    <Card className="shadow-sm">
      <Card.Body>
        <h5 className="mb-3">
          Your Short URLs <Badge bg="secondary">{urls.length}</Badge>
        </h5>
        <Table responsive hover>
          <thead>
            <tr>
              <th>Short URL</th>
              <th>Original URL</th>
              <th>Created</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {urls.map((url) => (
              <tr key={url.shortCode}>
                <td>
                  <a
                    href={url.shortUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-decoration-none"
                  >
                    {url.shortUrl}
                  </a>
                </td>
                <td className="text-truncate" style={{ maxWidth: '300px' }}>
                  {url.sourceUrl}
                </td>
                <td>
                  {new Date(url.createdAt).toLocaleDateString()}
                </td>
                <td>
                  <Button
                    variant="outline-primary"
                    size="sm"
                    onClick={() => copyToClipboard(url.shortUrl)}
                  >
                    Copy
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </Table>
      </Card.Body>
    </Card>
  );
};

export default UrlList;
