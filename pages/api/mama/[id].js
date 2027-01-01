import { stavkaHandler } from '../../../lib/crud'
import Mama from '../../../models/aktivnosti/Mama'

export default stavkaHandler(Mama, ['naziv', 'opis', 'zavrsen'])
