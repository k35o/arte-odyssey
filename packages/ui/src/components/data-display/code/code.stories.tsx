import preview from '../../../../.storybook/preview';
import { Code } from './code';

const meta = preview.meta({
  title: 'components/data-display/code',
  component: Code,
  parameters: {
    layout: 'centered',
  },
});

export const Default = meta.story({
  args: {
    children: 'const example = "Hello World";',
  },
});

export const HSLColor = meta.story({
  args: {
    children: 'hsl(280, 70%, 50%)',
  },
});

export const RGBColor = meta.story({
  args: {
    children: 'rgb(255, 0, 128)',
  },
});

export const HexColor = meta.story({
  args: {
    children: '#ff0080',
  },
});

export const NamedColor = meta.story({
  args: {
    children: 'background-color: red',
  },
});

export const ComplexCSS = meta.story({
  args: {
    children:
      'background-color: hsl(calc(sign(var(--x)) * 80 + 200), 70%, 50%)',
  },
});

export const MultipleColors = meta.story({
  args: {
    children:
      'border: 1px solid #ff0080; background: hsl(280, 70%, 50%); color: rgb(255, 255, 255);',
  },
});

export const GradientWithMultipleColors = meta.story({
  args: {
    children:
      'background: linear-gradient(45deg, #ff0080, hsl(280, 70%, 50%), rgba(255, 0, 128, 0.5))',
  },
});
