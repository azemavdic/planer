import mongoose from 'mongoose'
import { MJESECI } from '../lib/racuni'

const RacunSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    tip: { type: String, required: true },
    iznos: {
      type: Number,
      required: [true, 'Molimo upišite iznos računa'],
      min: [0.01, 'Iznos mora biti veći od 0'],
    },
    mjesec: {
      type: String,
      enum: MJESECI,
      required: [true, 'Molimo upišite mjesec računa'],
    },
    godina: { type: Number, min: 2000, max: 2100 },
    placeno: { type: Boolean, default: false },
  },
  { timestamps: true, collection: 'troskovi' }
)
RacunSchema.index({ user: 1, tip: 1 })

export default mongoose.models.Racun || mongoose.model('Racun', RacunSchema)
