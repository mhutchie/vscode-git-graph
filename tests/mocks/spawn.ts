type OnCallbacks = { [event: string]: (...args: any[]) => void };

type SpawnMock = { mockImplementationOnce: (impl: (...args: any[]) => any) => void };

export function mockSpyOnSpawn(spawnMock: SpawnMock, callback: (onCallbacks: OnCallbacks, stderrOnCallbacks: OnCallbacks, stdoutOnCallbacks: OnCallbacks) => void) {
	spawnMock.mockImplementationOnce(() => {
		let onCallbacks: OnCallbacks = {}, stderrOnCallbacks: OnCallbacks = {}, stdoutOnCallbacks: OnCallbacks = {};
		queueMicrotask(() => {
			callback(onCallbacks, stderrOnCallbacks, stdoutOnCallbacks);
		});
		return {
			on: (event: string, callback: (...args: any[]) => void) => onCallbacks[event] = callback,
			stderr: {
				on: (event: string, callback: (...args: any[]) => void) => stderrOnCallbacks[event] = callback
			},
			stdout: {
				on: (event: string, callback: (...args: any[]) => void) => stdoutOnCallbacks[event] = callback
			}
		};
	});
}
