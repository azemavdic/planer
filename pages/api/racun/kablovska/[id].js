import { stavkaHandler } from '../../../../lib/crud'
import Kablovska from '../../../../models/racuni/Kablovska'

export default stavkaHandler(Kablovska, ['iznos', 'mjesec', 'godina', 'placeno'])
