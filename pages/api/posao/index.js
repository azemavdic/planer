import { listaHandler } from '../../../lib/crud'
import Posao from '../../../models/aktivnosti/Posao'

export default listaHandler(Posao, 'posao', ['naziv', 'opis', 'zavrsen'])
