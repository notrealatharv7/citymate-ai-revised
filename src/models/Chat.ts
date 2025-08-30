
import { Schema, model, Document } from 'mongoose';
import { IMessage, IChatSession } from '../types';

const messageSchema = new Schema<IMessage> ({
    userId: { type: String, required: true },
    content: { type: String, required: true },
    sender: { type: String, required: true, enum: ['user', 'bot'] },
    timestamp: { type: Date, required: true },
    metadata: { type: Schema.Types.Mixed },
});

const chatSessionSchema = new Schema<IChatSession> ({
    userId: { type: String, required: true },
    startTime: { type: Date, required: true, default: Date.now },
    endTime: { type: Date },
    messages: [messageSchema],
});

export default model<IChatSession>('ChatSession', chatSessionSchema);
