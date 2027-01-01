import { itemHandler } from '../../../../lib/crud'
import { bills } from '../../../../lib/resources'
import { BILLS } from '../../../../data/categories'

export default itemHandler(bills, BILLS)
