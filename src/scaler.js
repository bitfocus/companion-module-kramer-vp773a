import { InstanceStatus, TCPHelper } from '@companion-module/base'

const PORT = 5000

export class Scaler {
	#tcp
	#events

	/**
	 * @param {{ host: string }} options
	 * @param {{ onStatus: Function, onLog: Function }} events
	 */
	constructor({ host }, events) {
		this.#events = events
		if (!host) {
			events.onStatus(InstanceStatus.BadConfig, 'Enter the address of the VP-773A')
			return
		}
		events.onStatus(InstanceStatus.Connecting)
		this.#tcp = new TCPHelper(host, PORT)
		this.#tcp.on('status_change', (status, message) => events.onStatus(status, message))
		this.#tcp.on('error', (err) => events.onLog('debug', `Network error: ${err.message}`))
		this.#tcp.on('data', (data) => events.onLog('debug', `Received: ${data.toString().trim()}`))
	}

	destroy() {
		this.#tcp?.destroy()
	}

	/** @param {string} command */
	send(command) {
		if (!this.#tcp?.isConnected) {
			this.#events.onLog('warn', 'Not connected, so the command was not sent')
			return
		}
		this.#tcp.sendAsync(`${command}\r`).catch((err) => this.#events.onLog('warn', `Command failed: ${err.message}`))
	}
}
