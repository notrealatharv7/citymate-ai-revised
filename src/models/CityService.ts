
import { Schema, model, Document } from 'mongoose';

export interface ICityService extends Document {
    name: string;
    category: string;
    description: string;
    location: {
        type: string;
        coordinates: number[];
    };
    contact: {
        phone: string;
        email: string;
        website: string;
    };
    isActive: boolean;
}

const cityServiceSchema = new Schema<ICityService>({
    name: { type: String, required: true },
    category: { type: String, required: true },
    description: { type: String, required: true },
    location: {
        type: {
            type: String, // Don't do `{ location: { type: String, coordinates: [Number] } }`
            enum: ['Point'], // 'location.type' must be 'Point'
            required: true
        },
        coordinates: {
            type: [Number],
            required: true
        }
    },
    contact: {
        phone: { type: String },
        email: { type: String },
        website: { type: String },
    },
    isActive: { type: Boolean, default: true },
});

export default model<ICityService>('CityService', cityServiceSchema);
