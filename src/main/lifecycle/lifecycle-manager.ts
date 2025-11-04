/**
 * Lifecycle Manager - Gerencia ciclo de vida da aplicação
 */

export class LifecycleManager {
  private cleanupTasks: Array<() => void> = [];

  setup(): void {
    console.log('✅ Lifecycle Manager configurado');
  }

  /**
   * Registra uma tarefa de cleanup
   */
  registerCleanup(task: () => void): void {
    this.cleanupTasks.push(task);
  }

  /**
   * Executa todas as tarefas de cleanup
   */
  cleanup(): void {
    console.log('🧹 Executando cleanup...');
    
    for (const task of this.cleanupTasks) {
      try {
        task();
      } catch (error) {
        console.error('Erro durante cleanup:', error);
      }
    }
    
    this.cleanupTasks = [];
    console.log('✅ Cleanup concluído');
  }
}
