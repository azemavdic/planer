import { listaHandler } from '../../../../lib/crud'
import Kablovska from '../../../../models/racuni/Kablovska'

export default listaHandler(Kablovska, 'kablovska', ['iznos', 'mjesec', 'godina', 'placeno'])
