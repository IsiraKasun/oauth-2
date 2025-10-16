import React from 'react';
import { Card, Row, Col, Image } from 'react-bootstrap';

const UserProfile = ({ user }) => {
  return (
    <Card className="mb-4 shadow-sm">
      <Card.Body>
        <Row className="align-items-center">
          <Col xs="auto">
            <Image
              src={user.photo}
              roundedCircle
              width={80}
              height={80}
              alt={user.name}
            />
          </Col>
          <Col>
            <h4 className="mb-1">{user.name}</h4>
            <p className="text-muted mb-0">{user.email}</p>
          </Col>
        </Row>
      </Card.Body>
    </Card>
  );
};

export default UserProfile;
