import { useEditor, EditorContent } from '@tiptap/react'
import StarterKit from '@tiptap/starter-kit'
import CodeBlockLowlight from '@tiptap/extension-code-block-lowlight'
import { common, createLowlight } from 'lowlight'

const lowlight = createLowlight(common)

const MAX_CHARS = 2000;

interface TiptapProps {
  onChange?: (html: string) => void;
  initialContent?: string;
}

const Tiptap = ({ onChange, initialContent = '<p>Type your announcement here...</p>' }: TiptapProps) => {
  const editor = useEditor({
    extensions: [
      StarterKit.configure({
        codeBlock: false,
      }),
      CodeBlockLowlight.configure({
        lowlight,
      }),
    ],
    content: initialContent,
    onUpdate({ editor }) {
      onChange?.(editor.getHTML());
    },
    editorProps: {
      attributes: {
        class: 'prose prose-sm sm:prose lg:prose-lg xl:prose-2xl focus:outline-none border border-gray-300 p-4 rounded-md min-h-[200px] shadow-sm bg-white',
      },
    },
  })

  const charCount = editor?.getText().length ?? 0;

  const ToolbarButton = ({
    onClick,
    active,
    children,
  }: {
    onClick: () => void;
    active?: boolean;
    children: React.ReactNode;
  }) => (
    <button
      type="button"
      onMouseDown={(e) => { e.preventDefault(); onClick(); }}
      className={`px-2 py-1 text-sm border rounded transition
        ${active
          ? 'bg-blue-100 border-blue-400 text-blue-800'
          : 'bg-white border-gray-300 text-gray-700 hover:bg-gray-100'
        }`}
    >
      {children}
    </button>
  );

  return (
    <div className="tiptap-editor-container">
      {/* Toolbar */}
      <div className="flex flex-wrap gap-1.5 mb-2 p-2 bg-gray-50 border border-gray-200 rounded-lg">
        <ToolbarButton onClick={() => editor?.chain().focus().toggleBold().run()} active={editor?.isActive('bold')}>
          <strong>B</strong>
        </ToolbarButton>
        <ToolbarButton onClick={() => editor?.chain().focus().toggleItalic().run()} active={editor?.isActive('italic')}>
          <em>I</em>
        </ToolbarButton>
        <ToolbarButton onClick={() => editor?.chain().focus().toggleStrike().run()} active={editor?.isActive('strike')}>
          <s>S</s>
        </ToolbarButton>

        <span className="w-px bg-gray-300 mx-1 self-stretch" />

        <ToolbarButton onClick={() => editor?.chain().focus().toggleHeading({ level: 1 }).run()} active={editor?.isActive('heading', { level: 1 })}>
          H1
        </ToolbarButton>
        <ToolbarButton onClick={() => editor?.chain().focus().toggleHeading({ level: 2 }).run()} active={editor?.isActive('heading', { level: 2 })}>
          H2
        </ToolbarButton>

        <span className="w-px bg-gray-300 mx-1 self-stretch" />

        <ToolbarButton onClick={() => editor?.chain().focus().toggleBulletList().run()} active={editor?.isActive('bulletList')}>
          • List
        </ToolbarButton>
        <ToolbarButton onClick={() => editor?.chain().focus().toggleOrderedList().run()} active={editor?.isActive('orderedList')}>
          1. List
        </ToolbarButton>

        <span className="w-px bg-gray-300 mx-1 self-stretch" />

        <ToolbarButton onClick={() => editor?.chain().focus().toggleCodeBlock().run()} active={editor?.isActive('codeBlock')}>
          {'< >'}
        </ToolbarButton>

        <span className="w-px bg-gray-300 mx-1 self-stretch" />

        <ToolbarButton onClick={() => editor?.chain().focus().undo().run()}>
          Undo
        </ToolbarButton>
        <ToolbarButton onClick={() => editor?.chain().focus().redo().run()}>
          Redo
        </ToolbarButton>

        {/* Character counter */}
        <span className={`ml-auto self-center text-xs px-2 py-0.5 rounded-full ${charCount > MAX_CHARS ? 'bg-red-100 text-red-600' : 'bg-gray-200 text-gray-500'}`}>
          {charCount} / {MAX_CHARS} chars
        </span>
      </div>

      <EditorContent editor={editor} />

      {/* Status bar */}
      <div className="mt-1.5 flex gap-4 text-xs text-gray-400">
        <span>✓ Draft ready</span>
        <span>Formatting supported: Bold, Italic, Headings, Lists, Code</span>
      </div>
    </div>
  )
}

export default Tiptap;
