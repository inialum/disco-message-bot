import app from './index'

describe('Worker entrypoint', () => {
	beforeEach(() => {
		vi.stubEnv('TOKEN_SECRET', 'test-only')
		vi.stubEnv('ENVIRONMENT', 'local')
	})
	afterEach(() => {
		vi.unstubAllEnvs()
	})
	it('requires authentication before accepting messages', async () => {
		const response = await app.request('/api/v1/messages/welcome', {
			method: 'POST',
		})
		expect(response.status).toBe(401)
	})
	it('serves API schema and docs', async () => {
		for (const path of ['/schema/v1', '/docs/v1']) {
			const response = await app.request(path)
			expect(response.status).toBe(200)
		}
	})
})
