import { useState, useEffect, useRef } from 'react';
import { Box, TextField, IconButton, Paper, Typography, Stack, Fab, Collapse, Avatar } from '@mui/material';
import { Send, MessageCircle, X, Bot, User } from 'lucide-react';
import { UserApiStore } from '../api/ApiStore';

const AIChatBox = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [input, setInput] = useState('');
    const [messages, setMessages] = useState([
        { text: "Hello! I'm your FinanceTracker assistant. How can I help you manage your money today?", isBot: true }
    ]);
    
    const { sendMessage, loading } = UserApiStore();
    const scrollRef = useRef(null);

    // Auto-scroll to bottom when a new message arrives
    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
    }, [messages, loading]);

    const handleSend = async () => {
        if (!input.trim() || loading) return;

        const userMsg = { text: input, isBot: false };
        setMessages(prev => [...prev, userMsg]);
        const currentInput = input;
        setInput('');

        const botResponse = await sendMessage(currentInput);
        setMessages(prev => [...prev, { text: botResponse, isBot: true }]);
    };

    return (
        <Box sx={{ position: 'fixed', bottom: 30, right: 30, zIndex: 1000 }}>
            <Fab 
                color="primary" 
                onClick={() => setIsOpen(!isOpen)} 
                sx={{ boxShadow: 3, bgcolor: isOpen ? 'grey.700' : 'primary.main' }}
            >
                {isOpen ? <X /> : <MessageCircle />}
            </Fab>

            <Collapse in={isOpen} timeout="auto">
                <Paper elevation={10} sx={{ 
                    width: 350, 
                    height: 500, 
                    display: 'flex', 
                    flexDirection: 'column', 
                    borderRadius: 4, 
                    overflow: 'hidden',
                    mb: 2 
                }}>
                    {/* Header */}
                    <Box sx={{ p: 2, bgcolor: 'primary.main', color: 'white', display: 'flex', alignItems: 'center', gap: 1 }}>
                        <Bot size={20} />
                        <Typography variant="subtitle1" fontWeight="600">Finance AI Advisor</Typography>
                    </Box>

                    {/* Chat Area */}
                    <Box 
                        ref={scrollRef}
                        sx={{ flexGrow: 1, p: 2, overflowY: 'auto', bgcolor: '#f8f9fa', display: 'flex', flexDirection: 'column' }}
                    >
                        <Stack spacing={2}>
                            {messages.map((msg, i) => (
                                <Box key={i} sx={{ 
                                    display: 'flex', 
                                    flexDirection: msg.isBot ? 'row' : 'row-reverse', 
                                    alignItems: 'flex-end', 
                                    gap: 1 
                                }}>
                                    <Avatar sx={{ 
                                        width: 28, 
                                        height: 28, 
                                        bgcolor: msg.isBot ? 'primary.light' : 'secondary.main',
                                        fontSize: '0.8rem'
                                    }}>
                                        {msg.isBot ? <Bot size={16}/> : <User size={16}/>}
                                    </Avatar>
                                    <Paper sx={{ 
                                        p: 1.5, 
                                        borderRadius: msg.isBot ? '12px 12px 12px 2px' : '12px 12px 2px 12px',
                                        bgcolor: msg.isBot ? 'white' : 'primary.main',
                                        color: msg.isBot ? 'text.primary' : 'white',
                                        maxWidth: '75%',
                                        boxShadow: 1
                                    }}>
                                        <Typography variant="body2">{msg.text}</Typography>
                                    </Paper>
                                </Box>
                            ))}
                            {loading && (
                                <Box sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>
                                    <Avatar sx={{ width: 28, height: 28, bgcolor: 'grey.300' }}><Bot size={16}/></Avatar>
                                    <Typography variant="caption" color="text.secondary">Thinking...</Typography>
                                </Box>
                            )}
                        </Stack>
                    </Box>

                    {/* Input */}
                    <Box sx={{ p: 2, bgcolor: 'white', borderTop: '1px solid #eee' }}>
                        <Stack direction="row" spacing={1}>
                            <TextField
                                fullWidth
                                size="small"
                                placeholder="Ask about saving tips..."
                                value={input}
                                onChange={(e) => setInput(e.target.value)}
                                onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                                sx={{ '& .MuiOutlinedInput-root': { borderRadius: 3 } }}
                            />
                            <IconButton 
                                color="primary" 
                                onClick={handleSend} 
                                disabled={loading || !input.trim()}
                                sx={{ bgcolor: 'primary.main', color: 'white', '&:hover': { bgcolor: 'primary.dark' } }}
                            >
                                <Send size={18} />
                            </IconButton>
                        </Stack>
                    </Box>
                </Paper>
            </Collapse>
        </Box>
    );
};

export default AIChatBox;