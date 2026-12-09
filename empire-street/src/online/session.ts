// Application WebSocket close codes understood by the room and the lobby.
export const PLAYER_CONNECTED = 4009;
export const SESSION_MOVED = 4011;
// The game pings every eight seconds. Allow several missed pings on a sleeping or slow device.
export const SESSION_TIMEOUT_MS = 35_000;
