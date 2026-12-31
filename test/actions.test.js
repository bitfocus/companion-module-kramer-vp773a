import assert from 'node:assert/strict'
import { test } from 'node:test'
import { getActions } from '../src/actions.js'

test('actions send the commands from the manual', () => {
	const sent = []
	const actions = getActions({ device: { send: (command) => sent.push(command) } })
	actions.menu.callback({ options: {} })
	actions.hdcp_mode.callback({ options: { hdcp: '1' } })
	actions.mute.callback({ options: { muteId: '1' } })
	actions.custom.callback({ options: { custom: ' #Y 0,760,2 ' } })
	assert.deepEqual(sent, ['#Y 0,10,0', '#Y 0,134,1', '#Y 0,743,1', '#Y 0,760,2'])
})
