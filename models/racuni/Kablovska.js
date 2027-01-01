import mongoose from 'mongoose'
import { MJESECI } from '../../lib/racuni'

const KablovskaSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    naziv: {
      type: String,
      default: 'Kablovska',
    },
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
  { timestamps: true }
)

export default mongoose.models.Kablovska ||
  mongoose.model('Kablovska', KablovskaSchema)
