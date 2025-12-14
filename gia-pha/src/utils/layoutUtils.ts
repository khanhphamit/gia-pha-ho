import dagre from 'dagre';
import { Node, Edge } from 'react-flow-renderer';

// const nodeWidth = 70;
// const nodeHeight = 120;

// export const getLayoutedElements = (nodes: Node[], edges: Edge[]) => {
//   const dagreGraph = new dagre.graphlib.Graph();
//   dagreGraph.setDefaultEdgeLabel(() => ({}));
//   dagreGraph.setGraph({ rankdir: 'TB', nodesep: 10, ranksep: 100 });

//   nodes.forEach((node) => {
//     dagreGraph.setNode(node.id, { width: nodeWidth, height: nodeHeight });
//   });

//   edges.forEach((edge) => {
//     dagreGraph.setEdge(edge.source, edge.target);
//   });

//   dagre.layout(dagreGraph);

//   const layoutedNodes = nodes.map((node) => {
//     const nodeWithPosition = dagreGraph.node(node.id);

//     return {
//       ...node,
//       position: {
//         x: nodeWithPosition.x - nodeWidth / 2,
//         y: (nodeWithPosition.y - nodeHeight / 2)
//       },
//       targetPosition: 'top',
//       sourcePosition: 'bottom',
//     };
//   });

//   return { nodes: layoutedNodes, edges };
// };


const nodeWidth = 70;
const nodeHeight = 180;

export const getLayoutedElements = (nodes: Node[], edges: Edge[]) => {
  const dagreGraph = new dagre.graphlib.Graph();
  dagreGraph.setDefaultEdgeLabel(() => ({}));
  dagreGraph.setGraph({ rankdir: 'TB', nodesep: 10, ranksep: 100 });

  // ID của các node bạn muốn cố định
  const fixedNodeIds = ['dragon-left', 'cuonthu', 'dragon-right'];

  // Tính toán các node cố định: đặt thủ công theo vị trí
  const fixedNodes = nodes.filter((n) => fixedNodeIds.includes(n.id)).map((node, index) => ({
    ...node,
  }));

  // Phần còn lại xử lý bằng dagre
  const layoutNodes = nodes.filter((n) => !fixedNodeIds.includes(n.id));
  layoutNodes.forEach((node) => {
    dagreGraph.setNode(node.id, { width: nodeWidth, height: nodeHeight });
  });

  const layoutEdges = edges.filter(
    (e) => !fixedNodeIds.includes(e.source) && !fixedNodeIds.includes(e.target)
  );

  layoutEdges.forEach((edge) => {
    dagreGraph.setEdge(edge.source, edge.target);
  });

  dagre.layout(dagreGraph);

  const layoutedNodes = layoutNodes.map((node) => {
    const nodeWithPosition = dagreGraph.node(node.id);

    return {
      ...node,
      position: {
        x: nodeWithPosition.x - nodeWidth / 2,
        y: nodeWithPosition.y - nodeHeight / 2 + 150, // đẩy các node xuống dưới 3 node đầu
      },
      targetPosition: 'top',
      sourcePosition: 'bottom',
    };
  });

  return {
    nodes: [...fixedNodes, ...layoutedNodes],
    edges,
  };
};
