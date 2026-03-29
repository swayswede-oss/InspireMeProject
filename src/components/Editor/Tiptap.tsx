import { useEditor, EditorContent } from '@tiptap/react'
import StarterKit from '@tiptap/starter-kit'

const Tiptap = () => {
  const editor = useEditor({
    extensions: [
      StarterKit,
    ],
    content: '<h2>New Memo</h2><p>Type your message here for the team...</p>',
    editorProps: {
      attributes: {
        // We added bg-white and shadow-sm so it pops against the gray dashboard
        class: 'prose prose-sm sm:prose lg:prose-lg xl:prose-2xl focus:outline-none border border-gray-300 p-4 rounded-md min-h-[200px] shadow-sm bg-white',
      },
    },
  })

  // Wrapping in a div allows you to add more UI (like a toolbar) later
  return (
    <div className="tiptap-editor-container">
      <EditorContent editor={editor} />
    </div>
  )
}

export default Tiptap;
