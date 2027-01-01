import mongoose from 'mongoose'

const UserSchema = new mongoose.Schema(
  {
    ime: { type: String, required: [true, 'Upišite ime'] },
    email: { type: String, required: [true, 'Upišite email'] },
    sifra: { type: String, required: [true, 'Upišite šifru'] },
  },
  { timestamps: true }
)

export default mongoose.models.User || mongoose.model('User', UserSchema)
