// import { NodeProps } from '@xyflow/react';

// const ImageNode = ({ data }: NodeProps) => {
//   return (
//     <div style={{ width: 200, height: 100 }}>
//       <img src={data.src} alt={data.alt} style={{ width: '100%' }} />
//     </div>
//   );
// };

// export default ImageNode

// import React, { useCallback, useRef, useState, useEffect } from 'react';
// import { NodeProps } from '@xyflow/react';

// const ImageNode = ({ data, selected }: NodeProps) => {
//   const [size, setSize] = useState({ width: 200, height: 150 });
//   const isResizing = useRef(false);
//   const lastMousePos = useRef<{ x: number; y: number } | null>(null);

//   const onMouseDown = (e: React.MouseEvent) => {
//     e.stopPropagation();
//     isResizing.current = true;
//     lastMousePos.current = { x: e.clientX, y: e.clientY };
//   };

//   const onMouseMove = useCallback((e: MouseEvent) => {
//     if (!isResizing.current || !lastMousePos.current) return;

//     const dx = e.clientX - lastMousePos.current.x;
//     const dy = e.clientY - lastMousePos.current.y;

//     setSize(prev => ({
//       width: Math.max(100, prev.width + dx),
//       height: Math.max(80, prev.height + dy),
//     }));

//     lastMousePos.current = { x: e.clientX, y: e.clientY };
//   }, []);

//   const onMouseUp = useCallback(() => {
//     isResizing.current = false;
//     lastMousePos.current = null;
//   }, []);

//   useEffect(() => {
//     document.addEventListener('mousemove', onMouseMove);
//     document.addEventListener('mouseup', onMouseUp);
//     return () => {
//       document.removeEventListener('mousemove', onMouseMove);
//       document.removeEventListener('mouseup', onMouseUp);
//     };
//   }, [onMouseMove, onMouseUp]);

//   return (
//     <div
//       style={{
//         width: size.width,
//         height: size.height,
//         border: selected ? '2px solid #1890ff' : '1px solid #ccc',
//         position: 'relative',
//         overflow: 'hidden',
//         background: '#fff',
//         borderRadius: 4,
//       }}
//     >
//       <img
//         src={data.src}
//         alt={data.alt}
//         style={{
//           width: '100%',
//           height: '100%',
//           objectFit: 'cover',
//         }}
//       />

//       {/* Góc resize */}
//       <div
//         onMouseDown={onMouseDown}
//         style={{
//           position: 'absolute',
//           width: 14,
//           height: 14,
//           right: 0,
//           bottom: 0,
//           background: '#888',
//           cursor: 'se-resize',
//           zIndex: 10,
//         }}
//       />
//     </div>
//   );
// };

// export default ImageNode;


import React from 'react';
import {
  NodeProps,
  NodeResizeControl,
  NodeResizer, // Cũ hơn, dùng nếu bạn chưa dùng v12+
  useNodeId,
} from '@xyflow/react';

const ImageNode = ({ data, selected }: NodeProps) => {
  return (
    <div
      style={{
        overflow: 'hidden',
        width: '100%',
        height: '100%',
        position: 'relative',
      }}
    >
      <img
        src={data.src}
        alt={data.alt}
        style={{ width: '100%', height: '100%', objectFit: 'contain' }}
        draggable={false}
      />

      {/* Bộ điều khiển resize của React Flow */}
      <NodeResizeControl
        minWidth={100}
        minHeight={80}
        keepAspectRatio={false} // hoặc true nếu muốn giữ tỉ lệ ảnh
      />
    </div>
  );
};

export default ImageNode;




