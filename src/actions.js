const OFF_ON = [
	{ id: '0', label: 'Off' },
	{ id: '1', label: 'On' },
]
const INPUTS = [
	{ id: '13', label: 'HDMI 1' },
	{ id: '14', label: 'HDMI 2' },
	{ id: '10', label: 'HDMI 3' },
	{ id: '15', label: 'HDMI 4' },
	{ id: '11', label: 'PC 1' },
	{ id: '12', label: 'PC 2' },
	{ id: '9', label: 'CV' },
	{ id: '16', label: 'DP' },
	{ id: '17', label: 'SDI' },
]
const DISPLAY_MODES = [
	{ id: '0', label: 'Single Window' },
	{ id: '1', label: 'Picture in Picture' },
	{ id: '2', label: 'Picture + Picture' },
	{ id: '3', label: 'Split' },
	{ id: '4', label: 'Customized' },
]
const COLOURS = [
	{ id: '0', label: 'Grey' },
	{ id: '1', label: 'Blue' },
	{ id: '2', label: 'Black' },
]
const WINDOWS = [
	{ id: '0', label: 'Main Window' },
	{ id: '1', label: 'PiP Window' },
]

export function getActions(instance) {
	const key = (name, code) => ({ name, options: [], callback: () => instance.device?.send(`#Y 0,${code},0`) })
	const choose = (name, code, id, label, choices) => ({
		name,
		options: [{ type: 'dropdown', id, label, default: choices[0].id, choices }],
		callback: ({ options }) => instance.device?.send(`#Y 0,${code},${options[id]}`),
	})
	return {
		menu: key('Menu', 10),
		minus: key('Minus', 12),
		plus: key('Plus', 13),
		left: key('Left', 39),
		right: key('Right', 40),
		enter: key('Enter', 11),
		switch_input: choose('Switch input', 120, 'input', 'Input', INPUTS),
		display_mode: choose('Display Mode', 110, 'mode', 'Mode', DISPLAY_MODES),
		no_signal: choose('No Signal', 735, 'colourID', 'Colour', COLOURS),
		window_control: choose('Window Control', 721, 'windowID', 'Window', WINDOWS),
		blank: choose('Blank Output', 742, 'blankId', 'Blank on/off', OFF_ON),
		freeze: choose('Freeze Output', 741, 'frzId', 'Freeze on/off', OFF_ON),
		hdcp_mode: choose('HDCP Mode', 134, 'hdcp', 'HDCP on/off', OFF_ON),
		mute: choose('Mute', 743, 'muteId', 'Mute on/off', OFF_ON),
		custom: {
			name: 'Custom command',
			options: [{ type: 'textinput', id: 'custom', label: 'Command', default: '', useVariables: true }],
			callback: ({ options }) => {
				const command = options.custom.trim()
				if (command) instance.device?.send(command)
			},
		},
	}
}
