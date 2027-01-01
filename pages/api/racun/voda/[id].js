import { stavkaHandler } from '../../../../lib/crud'
import Voda from '../../../../models/racuni/Voda'

export default stavkaHandler(Voda, ['iznos', 'mjesec', 'godina', 'placeno'])
