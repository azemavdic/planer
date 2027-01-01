import { stavkaHandler } from '../../../../lib/crud'
import Smece from '../../../../models/racuni/Smece'

export default stavkaHandler(Smece, ['iznos', 'mjesec', 'godina', 'placeno'])
