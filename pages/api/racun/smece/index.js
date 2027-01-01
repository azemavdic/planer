import { listaHandler } from '../../../../lib/crud'
import Smece from '../../../../models/racuni/Smece'

export default listaHandler(Smece, 'smece', ['iznos', 'mjesec', 'godina', 'placeno'])
