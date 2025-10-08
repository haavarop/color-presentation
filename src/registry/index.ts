import { registerComponent } from './componentRegistry';
import Counter from '../components/interactive/Counter';
import ColorPicker from '../components/interactive/ColorPicker';
import Chart from '../components/interactive/Chart';
import ColorSpectrum from '../components/interactive/ColorSpectrum';
import ColorScale from '../components/interactive/ColorScale';
import HSLShowcase from '../components/interactive/HSLShowcase';
import OklchShowcase from '../components/interactive/OklchShowcase';
import HSLWheel from '../components/interactive/HSLWheel';
import OklchUniformity from '../components/interactive/OklchUniformity';

// Register all interactive components
export const initializeComponents = () => {
  registerComponent('Counter', Counter);
  registerComponent('ColorPicker', ColorPicker);
  registerComponent('Chart', Chart);
  registerComponent('ColorSpectrum', ColorSpectrum);
  registerComponent('ColorScale', ColorScale);
  registerComponent('HSLShowcase', HSLShowcase);
  registerComponent('OklchShowcase', OklchShowcase);
  registerComponent('HSLWheel', HSLWheel);
  registerComponent('OklchUniformity', OklchUniformity);
};

export { registerComponent, getComponent, listComponents } from './componentRegistry';