import mongoose, { Schema, Document } from 'mongoose';

export interface IBet extends Document {
    userId: string;
    matchId: string;
    betType: 'moneyline' | 'spread' | 'over_under' | 'parlay';
    selection: string;
    odds: number;
    stake: number;
    potentialWinnings: number;
    status: 'pending' | 'won' | 'lost' | 'void';
    createdAt: Date;
    settledAt?: Date;
}

const BetSchema = new Schema<IBet>({
    userId: { type: String, required: true, index: true },
    matchId: { type: String, required: true, index: true },
    betType: { type: String, required: true },
    selection: { type: String, required: true },
    odds: { type: Number, required: true },
    stake: { type: Number, required: true },
    potentialWinnings: { type: Number, required: true },
    status: { type: String, default: 'pending' },
    createdAt: { type: Date, default: Date.now },
    settledAt: { type: Date },
});

export default mongoose.model<IBet>('Bet', BetSchema);