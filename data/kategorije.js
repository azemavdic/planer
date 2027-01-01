import { BsFillHouseFill, BsFillTrashFill } from 'react-icons/bs'
import { RiParentFill } from 'react-icons/ri'
import { MdWork, MdElectricBolt, MdWaterDrop, MdPhoneIphone, MdTv, MdLiveTv } from 'react-icons/md'

export const AKTIVNOSTI = [
  { tip: 'kuca', naziv: 'Kuća', Ikona: BsFillHouseFill },
  { tip: 'mama', naziv: 'Mama', Ikona: RiParentFill },
  { tip: 'posao', naziv: 'Posao', Ikona: MdWork },
]

export const RACUNI = [
  { tip: 'struja', naziv: 'Struja', Ikona: MdElectricBolt },
  { tip: 'voda', naziv: 'Voda', Ikona: MdWaterDrop },
  { tip: 'smece', naziv: 'Smeće', Ikona: BsFillTrashFill },
  { tip: 'mobitel', naziv: 'Mobitel', Ikona: MdPhoneIphone },
  { tip: 'kablovska', naziv: 'Kablovska', Ikona: MdTv },
  { tip: 'iptv', naziv: 'IPTV', Ikona: MdLiveTv },
]
