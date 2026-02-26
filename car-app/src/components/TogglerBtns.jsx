import { TiDocumentText } from "react-icons/ti";
import { LuSparkles } from "react-icons/lu";
import { FaRegClock } from "react-icons/fa6";
import { IoBatteryCharging } from "react-icons/io5";
const TogglerBtns = [
  {
    id: 1,
    name: 'Seamless booking',
    icon: <TiDocumentText size={40} />,
  },
  {
    id: 2,
    name: 'Premium privilegers for regular customers',
    icon:<LuSparkles size={40}/>,
  },
  {
    id: 3,
    name: 'Change or cancel your booking upto 72 hours before pickup time',
    icon: <FaRegClock size={40} />,
  },
  {
    id: 4,
    name: 'Free Changing',
    icon:<IoBatteryCharging size={40}/>,
  },
  
];

export default TogglerBtns;
