import type { ButtonHandler, ModalHandler, SelectMenuHandler } from '../interfaces/component';
import type { CommandModule } from '../interfaces/command';

export const commandRegistry = new Map<string, CommandModule>();
export const buttonRegistry = new Map<string, ButtonHandler>();
export const selectMenuRegistry = new Map<string, SelectMenuHandler>();
export const modalRegistry = new Map<string, ModalHandler>();

export function registerCommand(command: CommandModule): void {
  commandRegistry.set(command.builder.name, command);
}

export function registerButton(handler: ButtonHandler): void {
  buttonRegistry.set(handler.customId, handler);
}

export function registerSelectMenu(handler: SelectMenuHandler): void {
  selectMenuRegistry.set(handler.customId, handler);
}

export function registerModal(handler: ModalHandler): void {
  modalRegistry.set(handler.customId, handler);
}