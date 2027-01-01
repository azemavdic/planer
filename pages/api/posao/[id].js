import { stavkaHandler } from '../../../lib/crud'
import Posao from '../../../models/aktivnosti/Posao'

export default stavkaHandler(Posao, ['naziv', 'opis', 'zavrsen'])
