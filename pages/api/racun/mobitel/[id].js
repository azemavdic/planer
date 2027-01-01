import { stavkaHandler } from '../../../../lib/crud'
import Mobitel from '../../../../models/racuni/Mobitel'

export default stavkaHandler(Mobitel, ['iznos', 'mjesec', 'godina', 'placeno'])
