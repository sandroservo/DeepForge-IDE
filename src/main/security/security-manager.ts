/**
 * Security Manager - Gerencia segurança da aplicação
 */

import { app, session } from 'electron';

export class SecurityManager {
  setup(): void {
    // Configurar Content Security Policy
    this.setupCSP();
    
    // Configurar permissões
    this.setupPermissions();
    
    // Configurar headers de segurança
    this.setupSecurityHeaders();
    
    console.log('✅ Security Manager configurado');
  }

  private setupCSP(): void {
    app.on('web-contents-created', (_, contents) => {
      contents.on('will-navigate', (event, navigationUrl) => {
        const parsedUrl = new URL(navigationUrl);
        
        // Permitir apenas navegação local em desenvolvimento
        if (process.env.NODE_ENV === 'development') {
          if (parsedUrl.origin !== 'http://localhost:5173') {
            event.preventDefault();
          }
        } else {
          // Em produção, bloquear navegação externa
          event.preventDefault();
        }
      });
    });
  }

  private setupPermissions(): void {
    session.defaultSession.setPermissionRequestHandler((_webContents, permission, callback) => {
      // Negar todas as permissões por padrão
      // Adicionar permissões específicas conforme necessário
      const allowedPermissions: string[] = [];
      
      if (allowedPermissions.includes(permission)) {
        callback(true);
      } else {
        console.warn(`Permission denied: ${permission}`);
        callback(false);
      }
    });
  }

  private setupSecurityHeaders(): void {
    session.defaultSession.webRequest.onHeadersReceived((details, callback) => {
      callback({
        responseHeaders: {
          ...details.responseHeaders,
          'Content-Security-Policy': [
            "default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'",
          ],
        },
      });
    });
  }
}
