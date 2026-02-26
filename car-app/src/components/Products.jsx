import car1 from '../assets/images/car1.png';
import car2 from '../assets/images/car2.png';
import car3 from '../assets/images/car3.png';
import car4 from '../assets/images/car4.png';
import car5 from '../assets/images/car5.png';
import car6 from '../assets/images/car6.png';
import car7 from '../assets/images/car7.png';
import car8 from '../assets/images/car8.png';
import car9 from '../assets/images/car9.png';
import car10 from '../assets/images/car10.png';
import car11 from '../assets/images/car11.png';
import carin from '../assets/images/carin.png';
import audi from '../assets/images/audi.jpg';
import { MapPin, ShieldCheck } from 'lucide-react';

const Products = [
  {
    id: 1,
    name: 'car1',
    title: 'Advanced Driver Assistance Systems',
    description:
      'Includes adaptive cruise control, lane-keep assist, and traffic jam assist to reduce fatigue and improve safety in traffic.',
    icon: <MapPin size={24} />,
    price: '$755',
    category: 'cars',
    image: car1,
  },
  {
    id: 2,
    name: 'car2',
    title: 'Cyclist Detection',
    description:'Detects potential collisions and applies brakes to avoid or mitigate impact.',
    icon: <ShieldCheck size={24} />,
    price: '$800',
    category: 'cars',
    image: car2,
  },
  {
    id: 3,
    name: 'car3',
    title: 'Rear Cross-Traffic Alert',
    description:
      ' Warns you of vehicles in blind spots and crossing traffic when reversing—super handy in tight parking lots.',
    icon: <MapPin size={24} />,
    price: '$877',
    category: 'cars',
    image: car3,
  },
  {
    id: 4,
    name: 'car4',
    title: '360° Surround-View Camera',
    description:
      'Provides a bird’s-eye view for stress-free parking; some systems can auto-park parallel or perpendicular.',
    icon: <ShieldCheck size={24} />,
    price: '$452',
    category: 'cars',
    image: car4,
  },
  {
    id: 5,
    name: 'car5',
    title: 'Stability Control with Multiple Drive Modes',
    description:
      'Modes like Eco/Normal/Sport/Snow tailor throttle, steering, and transmission response for conditions and driving style.',
    icon: <MapPin size={24} />,
    price: '$677',
    category: 'cars',
    image: car5,
  },
  {
    id: 6,
    name: 'car6',
    title: 'Regenerative Braking',
    description:
      'Recovers energy during braking to improve range and reduce brake wear; one-pedal drive enhances control.',
    icon: <ShieldCheck size={24} />,
    price: '$988',
    category: 'cars',
    image: car6,
  },
  {
    id: 7,
    name: 'car7',
    title: 'Apple CarPlay',
    description:
      'Seamless, wire-free phone integration; look for fast UI, responsive touch, and physical knobs for essentials.',
    icon: <MapPin size={24} />,
    price: '$655',
    category: 'cars',
    image: car7,
  },
  {
    id: 8,
    name: 'car8',
    title: 'Connected Car ',
    description:
      'Remote lock/start, live vehicle status, geofencing, and software updates that add features and fix bugs without service visits.',
    icon: <ShieldCheck size={24} />,
    price: '$788',
    category: 'cars',
    image: car8,
  },
  {
    id: 9,
    name: 'car9',
    title: 'Head-Up Display (HUD)',
    description:
      'Customizable driving info and navigation projected in your line of sight to reduce distractions.',
    icon: <MapPin size={24} />,
    price: '$877',
    category: 'cars',
    image: car9,
  },
  {
    id: 10,
    name: 'car10',
    title: 'Comfort & Convenience Pack',
    description:
      'Ventilated/heated seats, dual/tri-zone climate control with rear vents, auto-dimming mirrors, and hands-free tailgate.',
    icon: <ShieldCheck size={24} />,
    price: '$344',
    category: 'cars',
    image: car10,
  },
  {
    id: 11,
    name: 'car11',
    title: 'Efficient Powertrain Tech',
    description:
      'Turbocharged or hybrid systems for strong low-end torque and better fuel economy; start/stop to save fuel in traffic.',
    icon: <MapPin size={24} />,
    price: '$233',
    category: 'cars',
    image: car11,
  },
    {
    id: 12,
    name: 'carin',
    title: 'Suspension & NVH Tuning',
    description:
      'A well-damped ride with low Noise, Vibration, and Harshness; optional adaptive suspension for dynamic comfort.',
    icon: <MapPin size={24} />,
    price: '$233',
    category: 'cars',
    image: carin,
  },
    {
    id: 13,
    name: 'audi',
   title: ' Airbags & ISOFIX',
    description:
      'Strong chassis with multiple airbags (front, side, curtain), ISOFIX child seat anchors, and tire pressure monitoring.',
    icon: <ShieldCheck size={24} />,
    price: '$233',
    category: 'cars',
    image: audi,
  },
];

export default Products;
