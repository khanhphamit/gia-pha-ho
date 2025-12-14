import React, { useRef, useCallback, useEffect } from 'react';
import ReactFlow, {
  Background,
  Controls,
  useNodesState,
  useEdgesState,
  addEdge,
  Connection,
  Edge,
} from 'react-flow-renderer';
import { ReactFlowProvider, NodeTypes, OnNodesChange, applyNodeChanges, MarkerType } from '@xyflow/react';

import { getLayoutedElements } from '../utils/layoutUtils';
import { initialNodes, initialEdges } from '../utils/initData';
import ImageNode from './ImageNode';
import DownloadButton from './DownloadButton';
import CustomNode from '../CustomNode';

const nodeTypes: NodeTypes = {
  imageNode: ImageNode,
  customNode: CustomNode
};

export default function FamilyTree() {
  const reactFlowWrapper = useRef(null);
  const [nodes, setNodes] = useNodesState([]);
  const [edges, setEdges, onEdgesChange] = useEdgesState([]);

  const onConnect = useCallback((params: Edge | Connection) => {
    setEdges((eds) => addEdge(params, eds));
  }, []);

  const onNodesChange: OnNodesChange = (changes) => {
    const imagesNode = ['dragon-left', 'cuonthu', 'dragon-right']

    setNodes((nds) =>
      applyNodeChanges(
        changes.map((change) => {
          if (
            change.type === 'position' &&
            'position' in change &&
            change.position
            && !imagesNode.includes(change.id)
          ) {
            // Giữ nguyên trục Y cũ
            const oldNode = nds.find((n) => n.id === change.id);
            if (oldNode) {
              change.position.y = oldNode.position.y;
            }
          }
          return change;
        }),
        nds
      )
    );
  };

  // Gọi layout sau khi component mount
  useEffect(() => {
    const { nodes: layoutedNodes, edges: layoutedEdges } = getLayoutedElements(
      initialNodes,
      initialEdges
    );
    setNodes(layoutedNodes);
    setEdges(layoutedEdges);
  }, []);

  return (
    <ReactFlowProvider>
      <div
        ref={reactFlowWrapper}
        style={{
          height: '100vh',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundColor: 'white',
        }}
        className="family-tree-container"
      >
        <ReactFlow
          nodes={nodes}
          edges={edges}
          defaultEdgeOptions={{ type: 'step', markerStart: { type: MarkerType.Arrow} }}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          onConnect={onConnect}
          nodeTypes={nodeTypes}
          minZoom={0.01}
        >
          <Background />
          <Controls />
          <DownloadButton />
        </ReactFlow>
      </div>
    </ReactFlowProvider>
  );
}

