
import { useEffect, useState } from 'react'
import TextEditor from '../components/TextEditor'
import { singleDocument } from '../hooks/docmenthook'
import { useParams } from 'react-router-dom';
import type { Content } from '@tiptap/core';
import { getMember } from '../hooks/workspacehook';

const Document = () => {



    const {workspaceId,  documentId} = useParams<{workspaceId: string, documentId: string}>();
    
    let [document, setDocument] = useState<Content | undefined>(undefined)
    let [title, setTitle] = useState<string | null>(null)
    const [role, setRole] = useState<string | null>(null)

    useEffect( () => {

        const init = async() => {
            const res = await singleDocument(workspaceId, documentId)
            setDocument(res.content)
            setTitle(res.title)
            
            const res2 = await getMember(workspaceId)
            setRole(res2.role)

        }
        init()
    },[workspaceId,documentId])

  return (
    
    <div className='flex items-center justify-center bg-black bg-radial-[at_50%_50%] from-[#4BE277]/30 to-[#141414] to-90%'>
        {document && documentId && role && <TextEditor content={document} id={documentId} workspaceId={workspaceId} role={role} documentTitle={title} />}
    </div>
  )
}

export default Document
