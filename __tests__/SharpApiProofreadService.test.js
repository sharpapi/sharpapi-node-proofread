const { SharpApiProofreadService } = require('../src');
const { version } = require('../package.json');

describe('SharpApiProofreadService', () => {
  test('posts the text to /content/proofread and returns the status URL', async () => {
    const service = new SharpApiProofreadService('test-api-key');
    const response = { data: { status_url: 'https://sharpapi.com/api/v1/content/proofread/job/status/abc' } };
    const makeRequest = jest.spyOn(service, 'makeRequest').mockResolvedValue(response);

    const statusUrl = await service.proofread('This text has some erors that need fixing.');

    expect(makeRequest).toHaveBeenCalledWith('POST', '/content/proofread', {
      content: 'This text has some erors that need fixing.',
    });
    expect(statusUrl).toBe(response.data.status_url);
  });

  test('sends the package version in the User-Agent', () => {
    const service = new SharpApiProofreadService('test-api-key');

    expect(service.userAgent).toBe(`@sharpapi/sharpapi-node-proofread/${version}`);
  });
});
