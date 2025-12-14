import React from 'react';
import { Panel, useReactFlow, getNodesBounds, getViewportForBounds } from '@xyflow/react';
import { toSvg } from 'html-to-image';


function downloadSVG(dataUrl: string) {
  const [, svgContent] = dataUrl.split(',');
  const svgText = decodeURIComponent(svgContent);

  const blob = new Blob([svgText], { type: 'image/svg+xml' });
  const url = URL.createObjectURL(blob);

  const a = document.createElement('a');
  a.download = 'reactflow.svg';
  a.href = url;
  a.click();

  URL.revokeObjectURL(url);
}

const imageWidth = 1024;
const imageHeight = 768;


function cleanSvgMarkers(container: HTMLElement) {
  const paths = container.querySelectorAll('path');
  paths.forEach((path) => {
    path.removeAttribute('marker-start');
    path.removeAttribute('marker-end');
    path.setAttribute('fill', 'none');
    path.setAttribute('stroke', '#000');
  });
}

function DownloadButton() {
  const { getNodes } = useReactFlow();

  const onClick = () => {
    const nodesBounds = getNodesBounds(getNodes());
    const viewport = getViewportForBounds(nodesBounds, imageWidth, imageHeight, 0.5, 2, 5);

    const container = document.querySelector('.family-tree-container') as HTMLElement;
    if (!container) return;

    cleanSvgMarkers(container);

    toSvg(container, {
      backgroundColor: 'white',
    }).then(downloadSVG);
  };

  return (
    <Panel position="top-right">
      <button className="download-btn xy-theme__button" onClick={onClick}>
        Download Image
      </button>
    </Panel>
  );
}

export default DownloadButton;
