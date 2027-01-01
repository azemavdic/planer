import { listaHandler } from '../../../lib/crud'
import Aktivnost from '../../../models/Aktivnost'
import { AKTIVNOSTI } from '../../../data/kategorije'

export default listaHandler(Aktivnost, AKTIVNOSTI, ['naziv', 'opis', 'zavrsen'])
