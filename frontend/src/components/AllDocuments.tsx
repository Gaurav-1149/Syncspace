import { Plus, Trash2 } from 'lucide-react'
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { deleteDocument } from '../hooks/docmenthook'

const AllDocuments = ({ allWorkspaces, allDocuments, allRoles, setDocumentDialog , user}) => {

    const [deleteDialog, setDeleteDialog] = useState<boolean>(false)
    console.log(allRoles);
    console.log(allWorkspaces);
    

    const navigate = useNavigate()

    const deleteFunction = async(workspaceId:string, id:string) => {
      
        setDeleteDialog(false)
        const res = await deleteDocument(workspaceId, id)   
  
        navigate("/")
  
    }

  return (
    <div className='px-4 space-y-7 relative'>
        <div className='flex justify-between py-2'>
            <div className='flex p-2 opacity-60'>
                <p>PATH:</p>
                <p className='text-[#4be277]'>/ROOT/DOCUMENTS</p>
            </div>
            <button className='p-2 h-fit bg-[#4BE277]/90 text-black rounded flex items-center' onClick={() => setDocumentDialog(true)}>
                <Plus/>
                NEW NODE
            </button>
        </div>
        <div>
            <p className='text-2xl font-bold pb-2'>All Documents</p>
            <p className='opacity-60'>Manage and organize your workspace content. Syncspace local nodes with the global</p>
            <p className='opacity-60'> architecture layers.</p>
        </div>
        <div className='border border-white/20 rounded-2xl w- bg-[#141414] p-4'>
            <div className='flex justify-between px-10 py-3 bg-[#A1A1AA]/10 rounded-2xl '>
                <div className='grid grid-cols-3  w-2/3'>
                    <p >Workspace</p>
                    <p className='flex justify-evenly'>Name</p>
                    <p className='flex justify-end'>Role</p>
                </div>
                <p>Delete</p>
            </div>
            <div className='w-full px-10 py-3'>
                {allDocuments.map(d => (
                    <div className='flex justify-between pt-4 '>
                        <button className='grid grid-cols-3 py-4 w-2/3 space-x-5' onClick={() => navigate(`workspace/${d.workspaceId}/document/${d.id}/edit`)}>
                            <p className='flex justify-start'>{d.title}</p>
                            <p className=''>{allWorkspaces.find(w => w.id === d.workspaceId)?.name}</p>
                            <div className='flex justify-end'>
                                <p className='border border-[#23663b] bg-[#10341e] text-[#4be277] rounded-full px-4 py-2 text-xs h-fit'>
                                {allRoles.find(r => r.workspaceId === d.workspaceId && r.userId===user.id)?.role}
                                </p>
                                </div>
                        </button>
                        <button className='pr-3 opacity-60' onClick={() => setDeleteDialog(true)}> <Trash2/></button>
                        {deleteDialog && <div className='bg-[#141414] border border-white/20 rounded-lg px-10 pt-10 pb-10 space-y-7 z-30 absolute top-2/5 left-2/5 flex flex-col justify-center'>
                        <p>Are you sure you want to delete the page?</p>
                        <div className='w-full flex justify-evenly'>
                        <button className='border w-fit p-2 rounded-lg ' onClick={() => setDeleteDialog(false)}>Cancel</button>
                        <button className='w-fit p-2 rounded-lg bg-[#c70000] text-black' onClick={()=> deleteFunction(d.workspaceId,d.id)}>Delete</button>
                        </div>
                      </div> }
                    </div>
                ))}
            </div>
        </div>
    </div>
  )
}

export default AllDocuments