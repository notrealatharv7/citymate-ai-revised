
import { Document, Schema } from 'mongoose';

export interface IMessage {
    _id?: string;
    userId: string;
    content: string;
    sender: 'user' | 'bot';
    timestamp: Date;
    metadata?: any;
}

export interface IChatSession {
    _id?: string;
    userId: string;
    startTime: Date;
    endTime?: Date;
    messages: IMessage[];
}
