import { listaHandler } from '../../../../lib/crud'
import Struja from '../../../../models/racuni/Struja'

export default listaHandler(Struja, 'struja', ['iznos', 'mjesec', 'godina', 'placeno'])
