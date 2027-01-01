import mongoose from 'mongoose'

const AktivnostSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    tip: { type: String, required: true },
    naziv: { type: String, required: [true, 'Molimo upišite naziv aktivnosti'] },
    opis: { type: String, required: [true, 'Molimo upišite opis aktivnosti'] },
    zavrsen: { type: Boolean, default: false },
  },
  { timestamps: true, collection: 'aktivnosti' }
)
AktivnostSchema.index({ user: 1, tip: 1, createdAt: -1 })

export default mongoose.models.Aktivnost ||
  mongoose.model('Aktivnost', AktivnostSchema)
