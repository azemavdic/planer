import { stavkaHandler } from '../../../lib/crud'
import { aktivnosti } from '../../../lib/resursi'
import { AKTIVNOSTI } from '../../../data/kategorije'

export default stavkaHandler(aktivnosti, AKTIVNOSTI)
