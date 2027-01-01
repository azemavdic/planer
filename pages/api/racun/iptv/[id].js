import { stavkaHandler } from '../../../../lib/crud'
import Iptv from '../../../../models/racuni/Iptv'

export default stavkaHandler(Iptv, ['iznos', 'mjesec', 'godina', 'placeno'])
