import { stavkaHandler } from '../../../../lib/crud'
import Struja from '../../../../models/racuni/Struja'

export default stavkaHandler(Struja, ['iznos', 'mjesec', 'godina', 'placeno'])
