import { useEditor, EditorContent } from '@tiptap/react'
import type { Content } from '@tiptap/core';
import debounce from 'lodash/debounce';
import StarterKit from '@tiptap/starter-kit'
import { EditorMenu } from './EditorMenu'
import { useEffect, useMemo, useRef, useState } from 'react';
import { deleteDocument, renameDocument, updateDocument } from '../hooks/docmenthook';
import Collaboration from '@tiptap/extension-collaboration'
import CollaborationCaret from '@tiptap/extension-collaboration-caret'
import * as Y from 'yjs'
import { WebsocketProvider } from 'y-websocket'
import { useUser } from '../context/authContext';
import { ChevronDown, Menu} from 'lucide-react';
import { useNavigate} from 'react-router-dom';

const TextEditor = ({content, id, workspaceId, role, documentTitle}: {content: Content, id: string, workspaceId: string, role:string, documentTitle:string}) => {
  
  const { authUser } = useUser()
  const isProviderSynced = useRef(false)
  const hasLoadedInitialContent = useRef(false)
  const [menuBar, setMenuBar] = useState<boolean>(false)
  const [deleteDialog, setDeleteDialog] = useState<boolean>(false)
  const [renameDialog, setRenameDialog] = useState<boolean>(false)
  const [title, setTitle] = useState<string|null>()

  const navigate = useNavigate()

  const CURSOR_COLORS = [
    '#5DCAA5', '#F4A261', '#E76F51', '#58e05e',
    '#E9C46A', '#5cbae0', '#9B5DE5', '#F15BB5',
  ];

  const ydoc = useMemo(() => new Y.Doc(), [id])
  const provider = useMemo(
    () => new WebsocketProvider('ws://localhost:3000', id, ydoc),
    [id, ydoc]
  )

  type saveStatus = 'saved :)' | 'saving...' | 'error :(';
  const [saveState, setSaveState] = useState<saveStatus | null>(null)


  const debouncedSave = useMemo(() =>
    debounce(async (json) => {
      console.log("inside debounce");
      
      setSaveState('saving...')
      try {
        await updateDocument(id, json)
        setSaveState("saved :)")
      } catch (error) {
        setSaveState("error :(")
      }
    }, 1500),
    [id]
  );

  const editor = useEditor({
    extensions: [
      StarterKit.configure({ undoRedo: false }),
      Collaboration.configure({ document: ydoc }),
      ...(authUser ? [CollaborationCaret.configure({
        provider,
        user: {
          name: authUser.name,
          color: CURSOR_COLORS[Math.floor(Math.random()*8)],
        },
      })] : []),
    ],
    editable: role !== "VIEWER",
    content: "",
    onUpdate: ({ editor }) => {
      if (!isProviderSynced.current) return
      console.log("calling debounce");
      
      debouncedSave(editor.getJSON())
    }
  }, [ydoc])


  useEffect(() => {
    if (!editor) return

    const handleSync = (synced: boolean) => {
      isProviderSynced.current = synced

      if (!synced || hasLoadedInitialContent.current) return

      hasLoadedInitialContent.current = true

      if (content && editor.isEmpty) {
        console.log("content");
        editor.commands.setContent(content, { emitUpdate: false })
      }
    }

    provider.on('sync', handleSync)

    if (provider.synced) {
      handleSync(true)
    }

    return () => {
      provider.off('sync', handleSync)
    }
  }, [content, editor, provider])

  useEffect(() => {
    return () => {
      console.log("destroy");
      debouncedSave.cancel()
      provider.destroy()
      ydoc.destroy()
    }
  }, [debouncedSave, provider, ydoc])


  const deleteFunction = async(workspaceId:string, id:string) => {
      
      const res = await deleteDocument(workspaceId, id)  
      console.log(res);

      navigate("/")

  }
  
  const renameFunction = async(workspaceId:string, id:string, title:string) => {
      
      const res = await renameDocument(workspaceId, id, title)  
      console.log(res);

      navigate("/")

  }


  return (
    <div className='h-screen flex flex-col justify-center relative w-1/2 text-white py-10'>
     {role !== "VIEWER"? 
     <div className='w-full px-4 '>
        <div className='flex justify-between items-center'>
          <div >
            <p className='py-2 opacity-60 flex items-center gap-2'><div className='bg-[#4BE277] h-2 w-2 rounded-full'></div>
            {saveState}
            </p>
            <p className='text-2xl'>{documentTitle}</p>
            </div>
          <div className='p-2 h-fit w-fit rounded-lg flex bg-[#141414] border border-white/20 ' onClick={() => setMenuBar(prev => !prev)}>
            <p>Action</p>
            <ChevronDown/>
          </div>
        </div>
        <div className='w-full'>
          <EditorMenu editor={editor}/>
        </div>
      </div> : <div className='h-10'></div> }
        {menuBar && <div className='bg-[#141414] border border-white/20 h-fit w-fit z-20 p-2 rounded-lg absolute right-15 top-21 flex flex-col'>
          <button className='p-2 text-red-600 hover:bg-black/10 rounded-lg' onClick={() => {setMenuBar(prev => !prev); setDeleteDialog(true)}}>Delete</button>
          <button className='p-2 hover:bg-black/10 rounded-lg' onClick={() => {setMenuBar(prev => !prev); setRenameDialog(true)}}>Rename</button>
        </div> }
      <EditorContent editor={editor} className='border border-white/20 h-full rounded-xl p-6 w-full bg-[#141414] text-white'/>
      {deleteDialog && <div className='bg-[#141414] border border-white/20 rounded-lg px-10 pt-10 pb-10 space-y-7 z-30 absolute left-1/5 flex flex-col justify-center '>
        <p>Are you sure you want to delete the page?</p>
        <div className='w-full flex justify-evenly'>
        <button className='border w-fit p-2 rounded-lg ' onClick={() => setDeleteDialog(false)}>Cancel</button>
        <button className='w-fit p-2 rounded-lg text-black bg-[#c70000] ' onClick={()=> deleteFunction(workspaceId, id)}>Delete</button>
        </div>
      </div> }
      {renameDialog && <div className='bg-[#141414] border border-white/20 rounded-lg px-10 pt-10 pb-10 space-y-7 z-30 absolute left-1/5 flex flex-col justify-center '>
        <p>Are you sure you want to rename the page?</p>
        <input type="text" className='w-full h-8 border rounded px-2' placeholder='Title' value={title} onChange={(e) => setTitle(e.target.value)}/>
        <div className='w-full flex justify-evenly'>
        <button className='border w-fit p-2 rounded-lg ' onClick={() => setRenameDialog(false)}>Cancel</button>
        <button className='w-fit p-2 rounded-lg bg-[#4BE277] text-black ' onClick={()=> renameFunction(workspaceId, id, title)}>Rename</button>
        </div>
      </div> }
    </div>
  )
}

export default TextEditor
