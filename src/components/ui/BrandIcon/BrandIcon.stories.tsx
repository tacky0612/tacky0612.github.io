import type { Meta, StoryObj } from '@storybook/react';
import { SiDotnet } from 'react-icons/si';
import { BrandIcon } from './BrandIcon';

const meta = {
  title: 'UI/BrandIcon',
  component: BrandIcon,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
} satisfies Meta<typeof BrandIcon>;

export default meta;
type Story = StoryObj<typeof meta>;

export const ReactIcon: Story = {
  args: { spec: { icon: SiDotnet, colorClass: 'text-[#512BD4]' }, sizeClass: 'size-12' },
};

export const Image: Story = {
  args: { spec: { imageSrc: '/images/logos/hatena-blog-logo-s.png' }, sizeClass: 'size-12' },
};
