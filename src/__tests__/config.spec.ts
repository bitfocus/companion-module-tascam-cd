import { describe, expect, it } from 'vitest'
import TascamCdInstance, * as entrypoint from '../main.js'
import { ConfigFields, DEFAULT_PASSWORD, DEFAULT_PORT } from '../config.js'

describe('config fields', () => {
	// Companion reads the export by name, and ignores getConfigFields when both are there
	it('are exported from the entrypoint, in place of getConfigFields', () => {
		expect(entrypoint).toHaveProperty('ConfigFields', ConfigFields)
		expect(TascamCdInstance.prototype).not.toHaveProperty('getConfigFields')
	})

	it('offer every config value and secret once, with the defaults a new connection starts from', () => {
		expect(ConfigFields.map((field) => [field.id, 'default' in field ? field.default : undefined])).toEqual([
			['host', undefined],
			['port', DEFAULT_PORT],
			['password', DEFAULT_PASSWORD],
			['currentTrackTimeMode', '00'],
		])
	})
})
