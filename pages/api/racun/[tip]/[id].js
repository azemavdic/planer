import { stavkaHandler } from '../../../../lib/crud'
import Racun from '../../../../models/Racun'
import { RACUNI } from '../../../../data/kategorije'

export default stavkaHandler(Racun, RACUNI, ['iznos', 'mjesec', 'godina', 'placeno'])
