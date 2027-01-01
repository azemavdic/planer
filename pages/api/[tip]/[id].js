import { stavkaHandler } from '../../../lib/crud'
import Aktivnost from '../../../models/Aktivnost'
import { AKTIVNOSTI } from '../../../data/kategorije'

export default stavkaHandler(Aktivnost, AKTIVNOSTI, ['naziv', 'opis', 'zavrsen'])
