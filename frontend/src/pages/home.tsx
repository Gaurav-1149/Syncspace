import { Bell, FileText, LayoutDashboard, LogOut, Plus, SquircleDashed, Trash2, Users } from 'lucide-react'
import logo from "../assets/logo.png"
import { useUser } from '../context/authContext'
import { useLogout } from '../hooks/authhooks'
import { useEffect, useState } from 'react'
import { allWorkspace, createWorkspace, deleteWorkspaceapi } from '../hooks/workspacehook'
import { allMembers, alldocuments, createDocument } from '../hooks/docmenthook'

import Dashboard from '../components/Dashboard'
import AllDocuments from '../components/AllDocuments'
import { useNavigate } from 'react-router-dom'
import Members from '../components/Members'



export const Home = () => {

  const navigate = useNavigate()

  const {authUser} = useUser()
  const logout = useLogout()
  let [allWorkspaces, setAllWorkspaces] =useState<[] | null>(null)
  let [allDocuments, setAllDocuments] =useState<[] | null>(null)
  let [members, setMembers] =useState([])
  let [currentPage, setCurrentPage] = useState('Dashboard')
  
  
  let [WorkspaceDialog, setWorkspaceDialog] = useState<boolean>(false)
  let [newWorkspace, setNewWorkspace] = useState<string |null>(null)

  const addWorkspace = async(newWorkspace:string) => {
    
    setWorkspaceDialog(false)
    const res = await createWorkspace(newWorkspace)
    setNewWorkspace(null)

    navigate("/")

  }

  let [documentDialog, setDocumentDialog] = useState<boolean>(false)
  let [newDocument, setNewDocument] = useState<string |null>(null)
  let [newDocumentWorkspaceId, setNewDocumentWorkspaceId] = useState<string>("")

  const addDocument = async(newDocument, newDocumentWorkspaceId) => {
    
    setDocumentDialog(false)
    
    const res = await createDocument(newDocumentWorkspaceId, newDocument)
    setNewDocument(null)
    setNewDocumentWorkspaceId("")

    navigate("/")


  }

  
  let [deleteDialog, setdeleteDialog] = useState<boolean>(false)
  let [deleteWorkspace, setdeleteWorkspace] = useState<string |null>(null)

  const deleteFunction = async(workspaceId:string) => {
      
    const res = await deleteWorkspaceapi(workspaceId) 
    setdeleteDialog(false)

    navigate("/")

}

  
  useEffect(() => {
    
    const init = async() => {

      const workspaces = await allWorkspace()
      
      setAllWorkspaces(workspaces)

      const documents = await alldocuments(workspaces)
      setAllDocuments(documents)

      const members = await allMembers(workspaces)
      setMembers(members)      

    }
    init()    
    
  },[])

  return (
    <div>
     {allWorkspaces && allDocuments && <div className='grid grid-cols-6 h-screen'>
      {/* sidebar */}
        <div className='h-screen bg-[#F2F0EF] flex flex-col justify-between pb-3'>
          <div className='p-4 space-y-5 rounded-r-4xl'>
          <div className='flex space-x-2 items-center'>
            <img src={logo} alt="" className='h-10'/>
            <div>
            <p className='text-2xl '>Syncspace</p>
            <p className='opacity-60'>workspace</p>
            </div>
          </div>
          <div>
            <button className='w-full py-2 rounded-lg flex item-center justify-center space-x-2 bg-green-500' onClick={() => setDocumentDialog(true)}>
              <Plus className='h-5'/>
              <p>New doc</p> 
            </button>
          </div>
          <div className='space-y-2' >
            <button className='w-full p-2 flex space-x-2 hover:bg-black/10 border-l-2 focus:bg-black/10' onClick={() => setCurrentPage('Dashboard')}>
              <LayoutDashboard/>
              <p>Dashboard</p>
            </button>
            <button className='w-full p-2 flex space-x-2 hover:bg-black/10 border-l-2 focus:bg-black/10' onClick={() => setCurrentPage('allDocuments')}>
              <FileText/>
              <p>All Docs</p>
            </button>
            <button className='w-full p-2 flex space-x-2 hover:bg-black/10 border-l-2 focus:bg-black/10' onClick={() => setCurrentPage('Members')}>
              <Users/>
              <p>Members</p>
            </button>
            <button className='w-full p-2 flex space-x-2 hover:bg-black/10 border-l-2 focus:bg-black/10'>
              <Bell/>
              <p>Notifications</p>
            </button>
          </div>
          <div>
            <div><p className='opacity-60 text-sm'>WORKSPACES</p></div>
            <div className=' max-h-60 overflow-scroll'>
              {allWorkspaces.map((workspace) =>(
                <div className='flex items-center focus:bg-black/10 hover:bg-black/10 px-2'>
                  <SquircleDashed />
                <button 
                className='w-full p-2 flex space-x-2 '
                key={workspace.id}>
                {workspace.name}
                </button>
                <button className='p-2 hover:bg-white/60 rounded-lg'><Trash2 className='h-5' onClick={() => {setdeleteDialog(true); setdeleteWorkspace(workspace.id)}}/></button>
                </div>
              ))}
            </div>
          </div>
          </div>
          <div className='px-5 flex items-center justify-between'>
            <div>
              <p className='text-lg '>{authUser.name}</p>
              <p className='opacity-60'>Owner</p>
            </div>
            <div onClick={(e)=> {e.preventDefault(); logout();} }><LogOut/></div>
          </div>
        </div>
        <div className='col-span-5 h-full bg-neutral-100'>
          {/* Navbar */}
          <div className='px-6 py-4 flex justify-between items-center border-b'>
            <p className='text-xl font-bold'>Dashboard</p>
            <div className='flex items-center space-x-6'>
              <input type="text" placeholder='search files...' className='border opacity-60  px-3 py-1 rounded-lg'/>
              <div><Bell/></div>
              <button className='w-fit px-3 py-2 rounded-lg flex item-center justify-center space-x-2 bg-blue-400' onClick={() => setWorkspaceDialog(true)}>
              <Plus className='h-5'/>
              <p>New Workspace</p> 
            </button>
            </div>
          </div>
         {/* Main */}
         {currentPage=== 'Dashboard' && allWorkspaces && allDocuments ? <Dashboard setCurrentPage={setCurrentPage} allWorkspaces={allWorkspaces} allDocuments={allDocuments}/>: ""}
         {currentPage=== 'allDocuments' && allWorkspaces && allDocuments ? <AllDocuments allWorkspaces={allWorkspaces} allDocuments={allDocuments} allRoles={members}/>: ""}
          {currentPage ==='Members' && allWorkspaces && allDocuments && members ? <Members allWorkspaces={allWorkspaces} allMembers={members}/> : ""}


         {/* New workspace */}
         {WorkspaceDialog && <div className='bg-[#F2F0EF] border rounded-lg px-10 pt-10 pb-10 space-y-7 z-30 absolute top-2/5 left-2/5 flex flex-col justify-center'>
        <p>Please enter new workspace name</p>
        <input type="text" className='w-full h-8 border rounded px-2' placeholder='Workspace name' value={newWorkspace} onChange={(e) => setNewWorkspace(e.target.value)}/>
        <div className='w-full flex justify-evenly'>
        <button className='border w-fit p-2 rounded-lg bg-white' onClick={() => setWorkspaceDialog(false)}>Cancel</button>
        <button className='w-fit p-2 rounded-lg bg-blue-400 ' onClick={()=> addWorkspace(newWorkspace)}>Create</button>
        </div>
      </div> }

      {/* New Document */}
         {documentDialog && <div className='bg-[#F2F0EF] border rounded-lg px-10 pt-10 pb-10 space-y-7 z-30 absolute top-2/5 left-2/5 flex flex-col justify-center'>
        <p>Please enter new Document name</p>

        <input type="text" className='w-full h-8 border rounded px-2' placeholder='Document name' value={newDocument} onChange={(e) => setNewDocument(e.target.value)}/>
        <select value={newDocumentWorkspaceId} onChange={(e) => setNewDocumentWorkspaceId(e.target.value)} >
          <option value="" disabled> Select workspace</option>
        {allWorkspaces.map((workspace) =>(
          <option value={workspace.id} key={workspace.id}>{workspace.name}</option>
        ))}
        </select>
        <div className='w-full flex justify-evenly'>
        <button className='border w-fit p-2 rounded-lg bg-white' onClick={() => setDocumentDialog(false)}>Cancel</button>
        <button className='w-fit p-2 rounded-lg bg-green-500 ' onClick={() => addDocument(newDocument, newDocumentWorkspaceId)} >Create</button>
        </div>
      </div> }

      {/* Delete  Workspace */}
      {deleteDialog && <div className='bg-[#F2F0EF] border rounded-lg px-10 pt-5 pb-10 space-y-10 z-30 absolute top-1/3 right-1/3 flex flex-col justify-center'>
        <p>Are you sure you want to delete the page?</p>
        <div className='w-full flex justify-evenly'>
        <button className='border w-fit p-2 rounded-lg bg-white' onClick={() => setdeleteDialog(false)}>Cancel</button>
        <button className='border w-fit p-2 rounded-lg bg-[#c70000] text-white' onClick={()=> deleteFunction(deleteWorkspace)}>Delete</button>
        </div>
      </div> }
        </div>
      </div>
}
    </div>
  )
}
