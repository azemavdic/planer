import { listaHandler } from '../../../../lib/crud'
import Iptv from '../../../../models/racuni/Iptv'

export default listaHandler(Iptv, 'iptv', ['iznos', 'mjesec', 'godina', 'placeno'])
