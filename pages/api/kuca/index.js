import { listaHandler } from '../../../lib/crud'
import Kuca from '../../../models/aktivnosti/Kuca'

export default listaHandler(Kuca, 'kuca', ['naziv', 'opis', 'zavrsen'])
