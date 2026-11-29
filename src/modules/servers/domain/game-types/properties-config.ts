import { PropertiesFileEditor } from "../../../../lib/properties";
import type { GameProperties } from "./game-type";

export function mergeIntoPropertiesFile(
	existingContent: string | undefined,
	config: GameProperties,
): string {
	const editor = new PropertiesFileEditor(existingContent);
	for (const [key, value] of Object.entries(config)) editor.set(key, value);
	return editor.format();
}
