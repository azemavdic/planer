import { listaHandler } from '../../../../lib/crud'
import Racun from '../../../../models/Racun'
import { RACUNI } from '../../../../data/kategorije'

export default listaHandler(Racun, RACUNI, ['iznos', 'mjesec', 'godina', 'placeno'])
