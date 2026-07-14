import { useEffect, useState } from 'react'
import { allMembers, roleChanging } from '../hooks/docmenthook'
import { createWorkspace, deleteWorkspaceapi, inviteMember } from '../hooks/workspacehook'
import { Plus, Trash, Trash2, User, User2, UserRoundArrowLeft } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

const Members = ({allWorkspaces}) => {

    const [allMember, setAllMember] = useState([])
    const [memberEmail, setMemberEmail] = useState<string | null>(null)
    const [workspaceId, setWorkspaceId] = useState<string | null>(null)
    const [newMemberDialog, setNewMemberDialog] = useState<boolean>(false)

    const navigate = useNavigate()


    const newMember = async(workspaceId, memberEmail) => {
    
        setNewMemberDialog(false)
        const res =  await inviteMember(workspaceId, memberEmail)
        setMemberEmail(null)
        
    }

    let [WorkspaceDialog, setWorkspaceDialog] = useState<boolean>(false)
    let [newWorkspace, setNewWorkspace] = useState<string |null>(null)
  
    const addWorkspace = async(newWorkspace:string) => {
      
      setWorkspaceDialog(false)
      const res = await createWorkspace(newWorkspace)
      setNewWorkspace(null)
  
    }

    let [deleteDialog, setdeleteDialog] = useState<boolean>(false)
    let [deleteWorkspace, setdeleteWorkspace] = useState<string |null>(null)
  
    const deleteFunction = async(workspaceId:string) => {
        
      const res = await deleteWorkspaceapi(workspaceId) 
      setdeleteDialog(false)
      setdeleteWorkspace(null)
  
      navigate("/")
  
  }

    const roleChange = async(workspaceId, id, newRole) => {

        await roleChanging(workspaceId, id, newRole)

    }

    useEffect(() => {
        
        const init = async() => {

            const res = await allMembers(allWorkspaces)
            setAllMember(res)

        }

        init()

    }, [])

  return (
    <div className='p-5 space-y-6'>
        <div className='flex justify-between py-2'>
            <div>
                <p className='text-2xl font-bold'>Workspace Members</p>
                <p className='opacity-60'>Add and manage members in your workspace. Control permissions and</p>
                <p className='opacity-60'>track platform usage at a glance.</p>
            </div>
            <button className='p-2 h-fit bg-[#4BE277]/90 text-black rounded flex items-center' onClick={() => setWorkspaceDialog(true)}>
                <Plus/>
                NEW Workspace
            </button>
        </div>
       
        <div >
        {allWorkspaces.map((w) => {
             const workspaceMembers = allMember.filter(
                (m) => m.workspaceId === w.id
              );
            return ( <div className=' p-10 mb-10 w-full  m-4 bg-[#141414] border border-white/20 rounded-2xl'>
                        <div className='pb-2 flex justify-between'>
                        <p className='text-2xl'>{w.name}</p>
                        <div className='flex gap-3'>
                        <button className='pr-3 opacity-60' onClick={() => {setdeleteDialog(true); setdeleteWorkspace(w.id)}}> <Trash2/></button>
                        <button className='p-2 h-fit bg-[#4BE277]/90 text-black rounded flex items-center gap-2' onClick={() => {setNewMemberDialog(true); setWorkspaceId(w.id)}}> <UserRoundArrowLeft/> Invite New Member</button>
                        </div>
                        </div>
                        <div className='flex justify-start gap-10 flex-wrap'>
                            {workspaceMembers.map((m) => 
                                        <div key={m.id} className='border border-white/10 rounded-2xl w-1/4 flex flex-col space-y-5 p-4 bg-radial-[at_10%_15%] from-[#4BE277]/10 to-[#141414] to-75%'>
                                            <div className='w-full flex justify-between'>
                                            <User/>
                                            {m.role === "OWNER" ? <p className='border border-[#23663b] bg-[#10341e] text-[#4be277] rounded-full px-4 py-2 text-xs h-fit'>OWNER</p> : 
                                            <select name="role" value={m.role} onChange={(e) => {const role = e.target.value; roleChange(w.id, m.id, role)}}>
                                                <option value="EDITOR" >EDITOR</option>
                                                <option value="VIEWER">VIEWER</option>
                                            </select>
                                            }
                                            </div>
                                            <div className='border-b pb-3 border-white/60'>
                                            <p>{m.user.name}</p>
                                            <p>{m.user.email}</p>
                                            </div>
                                            <div className='flex justify-end'>
                                            {m.role === "OWNER" ? "" : <Trash/>}
                                            </div>
                                        </div>
                                    )}
                        </div>
                    </div>)
                })}
        </div>


        {/* New Member */}
        {newMemberDialog && <div className='bg-[#141414] border border-white/20 rounded-lg px-10 pt-10 pb-10 space-y-7 z-30 absolute top-2/5 left-2/5 flex flex-col justify-center w-1/4'>
        <p>Please enter Member's Email Id</p>

        <input type="text" className='w-full h-8 border rounded px-2 ' placeholder='Members Email Id' value={memberEmail} onChange={(e) => setMemberEmail(e.target.value)}/>
        <div className='w-full flex justify-evenly'>
        <button className='border w-fit p-2 rounded-lg ' onClick={() => {setNewMemberDialog(false); setMemberEmail(null)}}>Cancel</button>
        <button className='w-fit p-2 rounded-lg bg-[#4be277] text-black' onClick={() => newMember(workspaceId, memberEmail)} >Add Member</button>
        </div>
      </div> }
      {/* New workspace */}
      {WorkspaceDialog && <div className='bg-[#141414] border border-white/20 rounded-lg px-10 pt-10 pb-10 space-y-7 z-30 fixed top-2/5 left-2/5 flex flex-col justify-center w-1/4'>
        <p>Please enter new workspace name</p>
        <input type="text" className='w-full h-8 border rounded px-2' placeholder='Workspace name' value={newWorkspace} onChange={(e) => setNewWorkspace(e.target.value)}/>
        <div className='w-full flex justify-evenly'>
        <button className='border w-fit p-2 rounded-lg ' onClick={() => setWorkspaceDialog(false)}>Cancel</button>
        <button className='w-fit p-2 rounded-lg bg-[#4be277] text-black' onClick={()=> addWorkspace(newWorkspace)}>Create</button>
        </div>
      </div> }
      {deleteDialog && <div className='bg-[#141414] border border-white/20 rounded-lg px-10 pt-10 pb-10 space-y-7 z-30 absolute top-2/5 left-2/5 flex flex-col justify-center'>
                        <p>Are you sure you want to delete the page?</p>
                        <div className='w-full flex justify-evenly'>
                        <button className='border w-fit p-2 rounded-lg ' onClick={() => setdeleteDialog(false)}>Cancel</button>
                        <button className='w-fit p-2 rounded-lg bg-[#c70000] text-black' onClick={()=> deleteFunction(deleteWorkspace)}>Delete</button>
                        </div>
                      </div> }
    </div>
  )
}

export default Members