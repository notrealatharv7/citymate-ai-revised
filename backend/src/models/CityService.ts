import { Schema, model, Document } from 'mongoose';

const CityServiceSchema = new Schema({
    name: { type: String, required: true },
    category: { type: String, required: true, enum: ['Financial', 'Housing', 'Community'] },
    description: { type: String, required: true },
    contact: {
        phone: String,
        email: String,
        website: String,
    },
    isActive: { type: Boolean, default: true },
});

export interface ICityService extends Document {
    name: string;
    category: 'Financial' | 'Housing' | 'Community';
    description: string;
    contact: {
        phone?: string;
        email?: string;
        website?: string;
    };
    isActive: boolean;
}

export default model<ICityService>('CityService', CityServiceSchema);
