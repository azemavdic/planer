import { listHandler } from '../../../../lib/crud'
import { bills } from '../../../../lib/resources'
import { BILLS } from '../../../../data/categories'

export default listHandler(bills, BILLS)
