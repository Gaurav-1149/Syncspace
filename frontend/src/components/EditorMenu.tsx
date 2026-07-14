import { Bold, Code2, Heading1, Heading2, Heading3, Italic, List, ListOrdered, Strikethrough, Underline } from "lucide-react"


export const EditorMenu = ({ editor })=> {

    if(!editor)return null

  return (
       <div className="menu-bar bg-[#141414] border border-white/20 flex justify-between py-2 mb-3 rounded-lg px-10 " >

      <button onClick={() => editor.chain().focus().toggleBold().run()} >
      <Bold/>
      </button>
      <button onClick={() => editor.chain().focus().toggleItalic().run()}>
        <Italic/>
      </button>
      <button onClick={() => editor.chain().focus().toggleUnderline().run()}>
        <Underline/>
      </button>
      <button onClick={() => editor.chain().focus().toggleStrike().run()}>
        <Strikethrough/>
      </button>
      <button onClick={() => editor.chain().focus().toggleHeading({level:1}).run()} className={editor.isActive('heading', { level: 1 }) ? 'is-active' : ''}>
      <Heading1/>
      </button>
      <button onClick={() => editor.chain().focus().toggleHeading({level:2}).run()} className={editor.isActive('heading', { level: 2 }) ? 'is-active' : ''}>
      <Heading2/>
      </button>
      <button onClick={() => editor.chain().focus().toggleHeading({level:3}).run()} className={editor.isActive('heading', { level: 3 }) ? 'is-active' : ''}>
      <Heading3/>
      </button>
      <button onClick={() => editor.chain().focus().toggleCodeBlock().run()}>
      <Code2/>
      </button>
      <button onClick={() => editor.chain().focus().toggleBulletList().run()} className={editor.isActive('bulletList') ? 'is-active' : ''}
      >
      <List/>
      </button>
      <button onClick={() => editor.chain().focus().toggleOrderedList().run()} className={editor.isActive('orderedList') ? 'is-active' : ''}
      >
      <ListOrdered/>
      </button>

        </div>  
  )
}