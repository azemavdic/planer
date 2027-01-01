import { stavkaHandler } from '../../../lib/crud'
import Kuca from '../../../models/aktivnosti/Kuca'

export default stavkaHandler(Kuca, ['naziv', 'opis', 'zavrsen'])
