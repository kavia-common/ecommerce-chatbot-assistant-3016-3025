import { Component, effect, ElementRef, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ChatService, ChatMessage } from '../../services/chat.service';

@Component({
  selector: 'app-chat',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './chat.component.html',
  styleUrl: './chat.component.css'
})
export class ChatComponent {
  messages: ChatMessage[] = [];
  draft = '';
  sending = false;

  // Avoid direct DOM type to satisfy SSR/linter
  @ViewChild('endRef') endRef?: ElementRef<any>;

  constructor(private chat: ChatService) {
    // Load initial greeting
    this.messages = this.chat.history();
    // Auto-scroll when messages change (guard timers for SSR)
    effect(() => {
      if (typeof globalThis !== 'undefined' && typeof globalThis.setTimeout === 'function') {
        globalThis.setTimeout(() => this.scrollToBottom(), 0);
      }
    });
  }

  private scrollToBottom(): void {
    const el = this.endRef?.nativeElement;
    const canScroll = el && typeof el.scrollIntoView === 'function';
    if (canScroll) {
      try {
        el.scrollIntoView({ behavior: 'smooth' });
      } catch {
        // no-op for non-browser envs
      }
    }
  }

  // PUBLIC_INTERFACE
  async send(): Promise<void> {
    /** Send user message and append mock bot response. */
    const content = this.draft.trim();
    if (!content || this.sending) return;

    this.sending = true;
    this.draft = '';
    this.messages = this.chat.userSays(content);

    try {
      const reply = await this.chat.botReply(content);
      this.messages = this.chat.addBot(reply);
    } finally {
      this.sending = false;
      // ensure scroll after render
      if (typeof globalThis !== 'undefined' && typeof globalThis.setTimeout === 'function') {
        globalThis.setTimeout(() => this.scrollToBottom(), 0);
      }
    }
  }
}
