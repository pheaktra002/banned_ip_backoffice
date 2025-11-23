import SockJS from "sockjs-client";
import { Client, IMessage } from "@stomp/stompjs";

const SOCKET_URL = "http://localhost:8089/ws"; // Update with your backend WebSocket URL

class WebSocketService
{
  private client: Client;

  private subscriptions: { topic: string; callback: (message: any) => void }[] = [];

  constructor() {
    this.client = new Client({
      webSocketFactory: () => new SockJS(SOCKET_URL),
      debug: (str: string) => console.log(str),
      reconnectDelay: 5000, // Auto-reconnect after 5 seconds
      onConnect: () => {
        console.log("Connected to WebSocket");

        // Subscribe to stored topics after connection is established
        this.subscriptions.forEach(({ topic, callback }) => {
          this.client.subscribe(topic, (message: IMessage) => {
            callback(JSON.parse(message.body));
          });
        });

        this.subscriptions = []; // Clear stored subscriptions
      },
      onDisconnect: () => console.log("Disconnected from WebSocket"),
    });
  }

  connect(): void {
    if (!this.client.active) {
      this.client.activate();
    }
  }

  disconnect(): void {
    this.client.deactivate();
  }

  subscribe(topic: string, callback: (message: any) => void): void {
    if (this.client.connected) {
      this.client.subscribe(topic, (message: IMessage) => {
        callback(JSON.parse(message.body));
      });
    } else {
      console.warn("STOMP is not connected. Storing subscription...");
      this.subscriptions.push({ topic, callback });
    }
  }

  sendMessage(destination: string, body: any): void {
    if (this.client.connected) {
      this.client.publish({ destination, body: JSON.stringify(body) });
    } else {
      console.error("WebSocket is not connected.");
    }
  }
}

const webSocketService = new WebSocketService();
export default webSocketService;
