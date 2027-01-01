import { listaHandler } from '../../../../lib/crud'
import Voda from '../../../../models/racuni/Voda'

export default listaHandler(Voda, 'voda', ['iznos', 'mjesec', 'godina', 'placeno'])
