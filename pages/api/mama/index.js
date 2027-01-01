import { listaHandler } from '../../../lib/crud'
import Mama from '../../../models/aktivnosti/Mama'

export default listaHandler(Mama, 'mama', ['naziv', 'opis', 'zavrsen'])
