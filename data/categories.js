import { BsFillHouseFill, BsFillTrashFill } from 'react-icons/bs'
import { RiParentFill } from 'react-icons/ri'
import { MdWork, MdElectricBolt, MdWaterDrop, MdPhoneIphone, MdTv, MdLiveTv } from 'react-icons/md'

export const ACTIVITIES = [
  { type: 'home', label: 'Kuća', Icon: BsFillHouseFill },
  { type: 'mom', label: 'Mama', Icon: RiParentFill },
  { type: 'work', label: 'Posao', Icon: MdWork },
]

export const BILLS = [
  { type: 'electricity', label: 'Struja', Icon: MdElectricBolt },
  { type: 'water', label: 'Voda', Icon: MdWaterDrop },
  { type: 'trash', label: 'Smeće', Icon: BsFillTrashFill },
  { type: 'mobile', label: 'Mobitel', Icon: MdPhoneIphone },
  { type: 'cable', label: 'Kablovska', Icon: MdTv },
  { type: 'iptv', label: 'IPTV', Icon: MdLiveTv },
]
