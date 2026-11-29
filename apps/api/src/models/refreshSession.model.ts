import mongoose, { Schema, Types ,Document} from "mongoose";

export interface IRefreshSession extends Document {
  userId: Types.ObjectId;
  tokenHash: string;
  expiresAt: Date;
  revokedAt: Date | null;
  createdAt: Date;
}

const refreshSessionSchema = new Schema<IRefreshSession>(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    tokenHash: {
      type: String,
      required: true,
      unique: true,
    },
    expiresAt: {
      type: Date,
      required: true,
    },
    revokedAt: {
      type: Date,
      default: null,
    },
  },

  {
    timestamps: true,
  },
);

// MongoDB automatically removes expired sessions.
// TTL deletion is asynchronous; authorization also checks expiresAt.

refreshSessionSchema.index({
    expiresAt:1
},{
    expireAfterSeconds:0
})

const RefreshSession= mongoose.models.RefreshSession ||
mongoose.model<IRefreshSession>(
    "RefreshSession",
    refreshSessionSchema
);

export default RefreshSession;