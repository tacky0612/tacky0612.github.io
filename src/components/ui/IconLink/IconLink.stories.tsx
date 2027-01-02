import type { Meta, StoryObj } from '@storybook/react';
import { socialLinks } from '../../../data/profile';
import { IconLink } from './IconLink';

const meta = {
  title: 'UI/IconLink',
  component: IconLink,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
} satisfies Meta<typeof IconLink>;

export default meta;
type Story = StoryObj<typeof meta>;

export const GitHub: Story = { args: { link: socialLinks[0] } };

export const ImageLogo: Story = { args: { link: socialLinks[1] } };
