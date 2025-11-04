/**
 * File Handler - Gerencia operações de arquivo
 */

import fs from 'fs/promises';
import path from 'path';
import { dialog } from 'electron';
import { FileInfo } from '../../../shared/types';

export class FileHandler {
  async read(filePath: string): Promise<string> {
    try {
      const content = await fs.readFile(filePath, 'utf-8');
      return content;
    } catch (error) {
      throw new Error(`Failed to read file: ${filePath}`);
    }
  }

  async write(filePath: string, content: string): Promise<void> {
    try {
      // Criar diretório se não existir
      const dir = path.dirname(filePath);
      await fs.mkdir(dir, { recursive: true });
      
      await fs.writeFile(filePath, content, 'utf-8');
    } catch (error) {
      throw new Error(`Failed to write file: ${filePath}`);
    }
  }

  async delete(filePath: string): Promise<void> {
    try {
      await fs.unlink(filePath);
    } catch (error) {
      throw new Error(`Failed to delete file: ${filePath}`);
    }
  }

  async exists(filePath: string): Promise<boolean> {
    try {
      await fs.access(filePath);
      return true;
    } catch {
      return false;
    }
  }

  async list(dirPath: string): Promise<FileInfo[]> {
    try {
      const entries = await fs.readdir(dirPath, { withFileTypes: true });
      
      const files: FileInfo[] = await Promise.all(
        entries.map(async (entry) => {
          const fullPath = path.join(dirPath, entry.name);
          const stats = await fs.stat(fullPath);
          
          return {
            path: fullPath,
            name: entry.name,
            size: stats.size,
            isDirectory: entry.isDirectory(),
            isFile: entry.isFile(),
            extension: entry.isFile() ? path.extname(entry.name) : undefined,
            modifiedTime: stats.mtime,
            createdTime: stats.birthtime,
          };
        })
      );
      
      return files;
    } catch (error) {
      throw new Error(`Failed to list directory: ${dirPath}`);
    }
  }

  async selectFolder(): Promise<string | null> {
    try {
      const result = await dialog.showOpenDialog({
        properties: ['openDirectory'],
        title: 'Selecione uma pasta',
        buttonLabel: 'Abrir Pasta',
      });

      if (result.canceled || result.filePaths.length === 0) {
        return null;
      }

      return result.filePaths[0];
    } catch (error) {
      throw new Error('Failed to open folder dialog');
    }
  }

  async create(filePath: string, isDirectory: boolean = false): Promise<void> {
    try {
      if (isDirectory) {
        await fs.mkdir(filePath, { recursive: true });
      } else {
        const dir = path.dirname(filePath);
        await fs.mkdir(dir, { recursive: true });
        await fs.writeFile(filePath, '', 'utf-8');
      }
    } catch (error) {
      throw new Error(`Failed to create: ${filePath}`);
    }
  }

  async rename(oldPath: string, newPath: string): Promise<void> {
    try {
      await fs.rename(oldPath, newPath);
    } catch (error) {
      throw new Error(`Failed to rename: ${oldPath} to ${newPath}`);
    }
  }
}
