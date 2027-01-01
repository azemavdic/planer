import { listaHandler } from '../../../lib/crud'
import { aktivnosti } from '../../../lib/resursi'
import { AKTIVNOSTI } from '../../../data/kategorije'

export default listaHandler(aktivnosti, AKTIVNOSTI)
