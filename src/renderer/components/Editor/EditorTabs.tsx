/**
 * Editor Tabs Component
 */

import React from 'react';
import { useEditorStore } from '../../stores/editorStore';

export const EditorTabs: React.FC = () => {
  const { openFiles, activeFilePath, setActiveFile, closeFile } = useEditorStore();

  if (openFiles.length === 0) {
    return null;
  }

  return (
    <div className="editor-tabs">
      {openFiles.map((file) => (
        <div
          key={file.path}
          className={`tab ${file.path === activeFilePath ? 'active' : ''}`}
          onClick={() => setActiveFile(file.path)}
        >
          <span className="tab-name">
            {file.name}
            {file.isDirty && <span className="tab-dirty">●</span>}
          </span>
          <button
            className="tab-close"
            onClick={(e) => {
              e.stopPropagation();
              closeFile(file.path);
            }}
          >
            ×
          </button>
        </div>
      ))}
    </div>
  );
};
