import { useAuthStore } from "@/stores/authStore";

const API_BASE_URL = process.env.EXPO_PUBLIC_API_BASE_URL!;

class NotificationSocket {
  private socket: WebSocket | null = null;
  private reconnectTimer: any = null;
  private shouldReconnect = true; // ✅ important

  connect(onMessage: (data: any) => void) {
    const token = useAuthStore.getState().authToken;
    if (!token) return;

    // ✅ prevent duplicate connection
    if (this.socket) {
      console.log("⚠️ WS already connected");
      return;
    }

    this.shouldReconnect = true;

    const wsBase = API_BASE_URL.replace("https://", "wss://").replace(
      "http://",
      "ws://",
    );

    const url = `${wsBase}/ws?token=${token}&clientType=customer`;

    this.socket = new WebSocket(url);

    this.socket.onopen = () => {
      console.log("✅ Notification WS Connected");
    };

    this.socket.onmessage = (event) => {
      try {
        const parsed = JSON.parse(event.data);
        onMessage(parsed);
      } catch (err) {
        console.log("WS parse error");
      }
    };

    this.socket.onclose = () => {
      console.log("❌ WS disconnected");

      this.socket = null;

      if (this.shouldReconnect) {
        console.log("🔁 Reconnecting...");
        this.reconnect(onMessage);
      }
    };

    this.socket.onerror = () => {
      this.socket?.close();
    };
  }

  private reconnect(onMessage: (data: any) => void) {
    clearTimeout(this.reconnectTimer);

    this.reconnectTimer = setTimeout(() => {
      this.connect(onMessage);
    }, 3000);
  }

  disconnect() {
    console.log("🛑 Manually disconnecting WS");

    this.shouldReconnect = false; // ✅ stop reconnect loop
    clearTimeout(this.reconnectTimer);

    if (this.socket) {
      this.socket.close();
      this.socket = null;
    }
  }
}

export const notificationSocket = new NotificationSocket();
