const axios = require('axios');
const chai = require('chai');
const expect = chai.expect;

describe('Demo API Test', function() {
  it('should get a 200 response from JSONPlaceholder', async function() {
    const response = await axios.get('https://jsonplaceholder.typicode.com/posts/1');
    expect(response.status).to.equal(200);
    expect(response.data).to.have.property('id', 1);
  });

  it('should return a list of posts', async function() {
    const response = await axios.get('https://jsonplaceholder.typicode.com/posts');
    expect(response.status).to.equal(200);
    expect(response.data).to.be.an('array');
  });
});