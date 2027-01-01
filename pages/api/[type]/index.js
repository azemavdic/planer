import { listHandler } from '../../../lib/crud'
import { activities } from '../../../lib/resources'
import { ACTIVITIES } from '../../../data/categories'

export default listHandler(activities, ACTIVITIES)
