// src/CustomNode.tsx
import React from 'react';
import { Handle, Position } from 'react-flow-renderer';
import { SEX_TYPES } from './utils/initData';

type CustomData = {
  label: string;
  sex:  0 | 1;
  avatarUrl?: string;
};

export default function CustomNode({ data }: { data: CustomData }) {
  return (
    <div
      style={{
        padding: 10,
        border: '2px solid #555',
        borderRadius: 8,
        backgroundColor: data.sex === SEX_TYPES.MALE ? '#ffffff' : '#ffffff',
        textAlign: 'center',
        width: 30,
      }}
    >
      {/* <img
        src={
          data.avatarUrl || 'https://www.w3schools.com/howto/img_avatar.png'
        }
        alt={data.label}
        style={{ width: 30, height: 30, borderRadius: '50%', marginBottom: 8 }}
      /> */}
      <div style={{ fontWeight: 'bold' }}>{data.label}</div>

      <Handle type="target" position={Position.Top} />
      <Handle type="source" position={Position.Bottom} />
    </div>
  );
}
