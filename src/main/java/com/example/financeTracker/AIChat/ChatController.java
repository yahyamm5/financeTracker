package com.example.financeTracker.AIChat;

import org.springframework.ai.chat.client.ChatClient;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class ChatController {
    private final ChatClient chatClient;

    public ChatController(ChatClient chatClient) {
        this.chatClient = chatClient;
    }

    @GetMapping("/api/chat")
    public String chat(@RequestParam(value = "message", defaultValue = "Tell me a joke about finance") String message) {
        return chatClient.prompt()
                .user(message)
                .call()
                .content();
    }

    @GetMapping("/api/analyze-expense")
    public String analyze(@RequestParam String expense) {
        return chatClient.prompt()
                .system("You are a financial assistant for the FinanceTracker app. " +
                        "Categorize the following expense and give a brief tip on saving."
                        )
                .user(expense)
                .call()
                .content();
    }
}
