import type { WebSocket } from 'ws'
import type { IncomingMessage } from 'http'
import { setupWSConnection } from 'y-websocket/bin/utils'

export const initWSConnection = (conn: WebSocket, req: IncomingMessage) => {
  setupWSConnection(conn, req)
}