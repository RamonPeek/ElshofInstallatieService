import heatPump from '../assets/images/heat-pump.jpg';
import airconditioning from '../assets/images/airconditioning.jpg';
import maintenance from '../assets/images/installation.jpg';
export const serviceImages = {
  warmtepompen: {
    image: heatPump,
    alt: 'Buitenunit van een warmtepomp bij een woning',
    illustrative: true,
  },
  airconditioning: {
    image: airconditioning,
    alt: 'Airconditioning binnenunit in een woonruimte',
    illustrative: true,
  },
  'service-onderhoud': {
    image: maintenance,
    alt: 'Monteur werkt aan een verwarmingsinstallatie',
    illustrative: false,
  },
};
