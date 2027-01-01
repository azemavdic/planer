import { listaHandler } from '../../../../lib/crud'
import { troskovi } from '../../../../lib/resursi'
import { RACUNI } from '../../../../data/kategorije'

export default listaHandler(troskovi, RACUNI)
