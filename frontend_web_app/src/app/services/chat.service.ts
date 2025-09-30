export type Role = 'user' | 'bot';

export interface ChatMessage {
  role: Role;
  content: string;
  time: string;
}

function nowTime(): string {
  const d = new Date();
  return d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

export class ChatService {
  private messages: ChatMessage[] = [
    { role: 'bot', content: 'Hi! I’m your Ocean Shop Assistant. Ask me for product ideas or deals!', time: nowTime() }
  ];

  // PUBLIC_INTERFACE
  history(): ChatMessage[] {
    /** Returns current chat history. */
    return [...this.messages];
  }

  // PUBLIC_INTERFACE
  userSays(text: string): ChatMessage[] {
    /** Appends a user message and returns updated history. */
    this.messages.push({ role: 'user', content: text, time: nowTime() });
    return this.history();
  }

  // PUBLIC_INTERFACE
  async botReply(prompt: string): Promise<string> {
    /** Returns a mock assistant reply asynchronously. */
    // Simulate latency in a universal-safe way
    if (typeof globalThis !== 'undefined' && typeof globalThis.setTimeout === 'function') {
      await new Promise<void>(resolve => globalThis.setTimeout(() => resolve(), 400));
    }
    const lower = prompt.toLowerCase();
    if (lower.includes('headphone')) {
      return 'Looking for headphones? I recommend noise-cancelling over-ear models for focus, or true wireless earbuds for portability.';
    }
    if (lower.includes('laptop')) {
      return 'For laptops, consider at least 16GB RAM and SSD storage. Do you prefer portability or performance?';
    }
    if (lower.includes('deal') || lower.includes('sale')) {
      return 'Our current deals include 15% off select accessories and bundle discounts on laptops + mice.';
    }
    return 'Got it! I’ll tailor recommendations on the right. Tell me about your budget and preferred features.';
  }

  // PUBLIC_INTERFACE
  addBot(text: string): ChatMessage[] {
    /** Appends an assistant message and returns updated history. */
    this.messages.push({ role: 'bot', content: text, time: nowTime() });
    return this.history();
  }
}
