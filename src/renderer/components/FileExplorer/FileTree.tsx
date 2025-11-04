/**
 * File Tree Component
 */

import React from 'react';
import { useWorkspaceStore, FileNode } from '../../stores/workspaceStore';
import { useEditorStore } from '../../stores/editorStore';

const getLanguageFromExtension = (filename: string): string => {
  const ext = filename.split('.').pop()?.toLowerCase();
  const languageMap: Record<string, string> = {
    'js': 'javascript',
    'jsx': 'javascript',
    'ts': 'typescript',
    'tsx': 'typescript',
    'py': 'python',
    'java': 'java',
    'cpp': 'cpp',
    'c': 'c',
    'cs': 'csharp',
    'go': 'go',
    'rs': 'rust',
    'php': 'php',
    'rb': 'ruby',
    'swift': 'swift',
    'kt': 'kotlin',
    'html': 'html',
    'css': 'css',
    'scss': 'scss',
    'json': 'json',
    'yaml': 'yaml',
    'yml': 'yaml',
    'md': 'markdown',
    'sql': 'sql',
    'sh': 'shell',
  };
  return languageMap[ext || ''] || 'plaintext';
};

interface FileTreeNodeProps {
  node: FileNode;
  level: number;
}

const FileTreeNode: React.FC<FileTreeNodeProps> = ({ node, level }) => {
  const { toggleFolder, isExpanded } = useWorkspaceStore();
  const { openFile } = useEditorStore();
  const expanded = isExpanded(node.path);

  const handleClick = async () => {
    if (node.isDirectory) {
      toggleFolder(node.path);
    } else {
      // Open file
      try {
        const content = await window.deepforge.file.read(node.path);
        openFile({
          path: node.path,
          name: node.name,
          content,
          language: getLanguageFromExtension(node.name),
          isDirty: false,
        });
      } catch (error) {
        console.error('Error opening file:', error);
      }
    }
  };

  const icon = node.isDirectory
    ? expanded
      ? '📂'
      : '📁'
    : '📄';

  return (
    <div>
      <div
        className="file-tree-node"
        style={{ paddingLeft: `${level * 16}px` }}
        onClick={handleClick}
      >
        <span className="file-icon">{icon}</span>
        <span className="file-name">{node.name}</span>
      </div>
      {node.isDirectory && expanded && node.children && (
        <div className="file-tree-children">
          {node.children.map((child) => (
            <FileTreeNode key={child.path} node={child} level={level + 1} />
          ))}
        </div>
      )}
    </div>
  );
};

export const FileTree: React.FC = () => {
  const { files, setRootPath, loadFiles } = useWorkspaceStore();

  const handleOpenFolder = async () => {
    try {
      const folderPath = await window.deepforge.file.selectFolder();
      if (folderPath) {
        setRootPath(folderPath);
        loadFiles(folderPath);
      }
    } catch (error) {
      console.error('Error opening folder:', error);
    }
  };

  return (
    <div className="file-tree">
      {files.length === 0 ? (
        <div className="file-tree-empty">
          <button onClick={handleOpenFolder} className="btn-primary">
            Abrir Pasta
          </button>
          <p>Nenhuma pasta aberta</p>
        </div>
      ) : (
        <div className="file-tree-list">
          {files.map((node) => (
            <FileTreeNode key={node.path} node={node} level={0} />
          ))}
        </div>
      )}
    </div>
  );
};
