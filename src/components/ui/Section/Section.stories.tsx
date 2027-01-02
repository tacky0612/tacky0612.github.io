import type { Meta, StoryObj } from '@storybook/react';
import { Section } from './Section';

const meta = {
  title: 'UI/Section',
  component: Section,
  parameters: {
    layout: 'fullscreen',
  },
  tags: ['autodocs'],
} satisfies Meta<typeof Section>;

export default meta;
type Story = StoryObj<typeof meta>;

const children = <p className="text-base">セクションの中身</p>;

export const White: Story = { args: { id: 'white', title: '白', children } };
export const Blue: Story = { args: { id: 'blue', title: 'ブルー', tone: 'blue', children } };
export const Pale: Story = { args: { id: 'pale', title: '薄い青', tone: 'pale', children } };
export const Navy: Story = { args: { id: 'navy', title: 'ネイビー', tone: 'navy', children } };
export const Mist: Story = { args: { id: 'mist', title: '水色', tone: 'mist', children } };
export const WithHeaderAside: Story = {
  args: {
    id: 'aside',
    title: '見出し',
    tone: 'blue',
    children,
    headerAside: <span>右側の要素</span>,
  },
};
