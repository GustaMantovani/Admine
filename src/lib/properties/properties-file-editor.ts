import { PropertiesEditor } from "properties-file/editor";

export class PropertiesFileEditor {
	private readonly editor: PropertiesEditor;

	constructor(content = "") {
		this.editor = new PropertiesEditor(content);
	}

	set(key: string, value: string | number | boolean): void {
		this.editor.insert(key, String(value));
	}

	format(): string {
		return this.editor.format({
			removeComments: true,
			removeBlankLines: true,
			removeLeadingWhitespace: true,
			deduplicateKeys: true,
			separatorChar: "=",
			separatorLeading: "",
			separatorTrailing: "",
		});
	}
}
