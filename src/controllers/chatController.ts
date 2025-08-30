import { Request, Response } from 'express';
import ChatSession from '../models/Chat';
import { IMessage } from '../types';

export const getChatHistory = async (req: Request, res: Response) => {
    try {
        const { userId } = req.params;
        const chatSession = await ChatSession.findOne({ userId });
        if (!chatSession) {
            return res.status(404).json({ message: 'Chat session not found' });
        }
        res.json(chatSession.messages);
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
};

export const sendMessage = async (req: Request, res: Response) => {
    try {
        const { userId, content } = req.body;
        let chatSession = await ChatSession.findOne({ userId });
        if (!chatSession) {
            chatSession = new ChatSession({ userId, messages: [] });
        }

        const userMessage: IMessage = {
            userId,
            content,
            sender: 'user',
            timestamp: new Date(),
        };

        chatSession.messages.push(userMessage);
        await chatSession.save();

        // Simulate bot response
        const botMessage: IMessage = {
            userId,
            content: `Echo: ${content}`,
            sender: 'bot',
            timestamp: new Date(),
        };

        chatSession.messages.push(botMessage);
        await chatSession.save();

        res.json({ userMessage, botMessage });
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
};
