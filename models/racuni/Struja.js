import mongoose from 'mongoose'
import { MJESECI } from '../../lib/racuni'

const StrujaSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    naziv: {
      type: String,
      default: 'Struja',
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
export default mongoose.models.Struja || mongoose.model('Struja', StrujaSchema)
