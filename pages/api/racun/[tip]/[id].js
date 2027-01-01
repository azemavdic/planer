import { stavkaHandler } from '../../../../lib/crud'
import { troskovi } from '../../../../lib/resursi'
import { RACUNI } from '../../../../data/kategorije'

export default stavkaHandler(troskovi, RACUNI)
