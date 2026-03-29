import { useEditor, EditorContent } from '@tiptap/react'
import StarterKit from '@tiptap/starter-kit'
import CodeBlockLowlight from '@tiptap/extension-code-block-lowlight'
import { common, createLowlight } from 'lowlight'

const lowlight = createLowlight(common)

const Tiptap = () => {
  const editor = useEditor({
    extensions: [
      StarterKit.configure({
        codeBlock: false,
      }),
      CodeBlockLowlight.configure({
        lowlight,
      }),
    ],
    content: '<h2>New Memo</h2><p>Type your message here for the team...</p><pre><code>const code = "Hello World";</code></pre>',
    editorProps: {
      attributes: {
        class: 'prose prose-sm sm:prose lg:prose-lg xl:prose-2xl focus:outline-none border border-gray-300 p-4 rounded-md min-h-[200px] shadow-sm bg-white',
      },
    },
  })

  return (
    <div className="tiptap-editor-container">
      <EditorContent editor={editor} />
    </div>
  )
}

export default Tiptap;
