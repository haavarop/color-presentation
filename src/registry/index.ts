import { registerComponent } from './componentRegistry';
import Counter from '../components/interactive/Counter';
import ColorPicker from '../components/interactive/ColorPicker';
import Chart from '../components/interactive/Chart';

// Register all interactive components
export const initializeComponents = () => {
  registerComponent('Counter', Counter);
  registerComponent('ColorPicker', ColorPicker);
  registerComponent('Chart', Chart);
};

export { registerComponent, getComponent, listComponents } from './componentRegistry';