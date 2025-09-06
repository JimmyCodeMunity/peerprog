// Events coming from server -> client
export interface ServerToClientEvents {
  "room:state": (data: {
    code?: string;
    language?: "javascript" | "python";
    users?: number;
  }) => void;
  "mouse-update": (data: { id: string; pos: { x: number; y: number } }) => void;
  "presence:update": (data: { users: number }) => void;
  "code:remote": (data: { code: string }) => void;
  "lang:remote": (data: { language: "javascript" | "python" }) => void;
}

// Events going from client -> server
export interface ClientToServerEvents {
  "room:join": (data: { roomId: string; username: string }) => void;
  "code:update": (data: { roomId: string; code: string }) => void;
  "lang:update": (data: {
    roomId: string;
    language: "javascript" | "python";
  }) => void;
}
