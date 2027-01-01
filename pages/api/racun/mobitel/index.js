import { listaHandler } from '../../../../lib/crud'
import Mobitel from '../../../../models/racuni/Mobitel'

export default listaHandler(Mobitel, 'mobitel', ['iznos', 'mjesec', 'godina', 'placeno'])
