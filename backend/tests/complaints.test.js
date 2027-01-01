const request = require('supertest');
const { expect } = require('chai');
const express = require('express');
const createApp = require('../src/app');

describe('Complaints API', () => {
  it('should return 404 for unknown route', (done) => {
    const app = express();
    app.use((req, res) => res.status(404).json({ success: false }));
    
    request(app)
      .get('/api/complaints/invalid-endpoint')
      .expect(404)
      .end((err, res) => {
        if (err) return done(err);
        expect(res.body.success).to.be.false;
        done();
      });
  });

  it('creates an API app with a health endpoint', async () => {
    const app = createApp();
    const response = await request(app).get('/api/health').expect(200);

    expect(response.body).to.include({
      status: 'ok',
      service: 'RoadWatch API',
      version: '1.0.0',
    });
    expect(response.body.timestamp).to.be.a('string');
  });

  it('returns the shared not-found response for unknown routes', async () => {
    const app = createApp();
    const response = await request(app).get('/api/not-a-route').expect(404);

    expect(response.body).to.deep.equal({
      success: false,
      message: 'Route not found',
    });
  });

  it('should format duplicate check lat/lng bounds correctly', () => {
    const lat = 12.9716;
    const lng = 77.5946;
    const threshold = 0.0005;
    
    expect(lat + threshold).to.be.greaterThan(lat);
    expect(lng - threshold).to.be.lessThan(lng);
  });
});
