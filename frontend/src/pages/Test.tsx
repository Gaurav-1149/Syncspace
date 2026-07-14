import React from 'react'


import { Bell, LogOut, Plus, Search } from 'lucide-react'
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



const Test = () => {
    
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
    console.log(newDocumentWorkspaceId);
    
    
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
    <div className='min-h-screen w-full px-7 overflow-x-hidden bg-[#050a07] text-white '>

        {/* SideBar */}

        <header className=' mt-10 flex min-h-16 flex-wrap items-center justify-between gap-5 border border-[#1b2c22] bg-[linear-gradient(120deg,#0c130f,#101610)] px-7 py-3'>
          <div className='flex flex-wrap items-center gap-7'>
          <div className='flex items-center gap-3'>
            <img src={logo} alt="Syncspace" className='h-8 w-8 object-contain'/>
            <div className='leading-none'>
              <p className='text-[17px] font-bold tracking-[.2em] text-[#49ea82]'>SYNCSPACE</p>
              <p className='mt-1 text-[8px] tracking-[.2em] text-[#7c8981]'>ENG-CORE_OS // V 3.4</p>
            </div>
          </div>
          <nav className='flex items-center gap-2 text-[10px] tracking-[.13em] text-[#89958d]' >
            <button className={`rounded-full px-4 py-2 transition ${currentPage === 'Dashboard' ? 'border border-[#23663b] bg-[#10341e] text-[#4be277]' : 'hover:text-[#4be277]'}`} onClick={() => setCurrentPage('Dashboard')}>
              DASHBOARD
            </button>
            <button className={`rounded-full px-4 py-2 transition ${currentPage === 'allDocuments' ? 'border border-[#23663b] bg-[#10341e] text-[#4be277]' : 'hover:text-[#4be277]'}`} onClick={() => setCurrentPage('allDocuments')}>
              DOCUMENTS
            </button>
            <button className={`rounded-full px-4 py-2 transition ${currentPage === 'Members' ? 'border border-[#23663b] bg-[#10341e] text-[#4be277]' : 'hover:text-[#4be277]'}`} onClick={() => setCurrentPage('Members')}>
              TEAM
            </button>
            <button className={`hidden rounded-full px-4 py-2 transition sm:block ${currentPage === 'Nodes' ? 'border border-[#23663b] bg-[#10341e] text-[#4be277]' : 'hover:text-[#4be277]'}`} onClick={() => setCurrentPage('Nodes')}>
              NODES
            </button>
          </nav>
          </div>
          <div className='flex items-center gap-4'>
            <label className='hidden items-center gap-3 rounded-full border border-[#26352c] bg-[#111812] px-4 py-2 text-[#65806d] lg:flex'>
              <Search size={13}/><input className='w-40 bg-transparent text-[11px] tracking-[.08em] outline-none placeholder:text-[#4b5b50]' placeholder='Execute search command...' />
            </label>
            <Bell size={16} className='text-[#a6b1aa]'/>
            <div className='hidden border-l border-[#2c3830] pl-4 text-right sm:block'>
              <p className='text-[10px] tracking-[.12em] text-[#d9e0dc]'>{authUser?.name || 'USER'}</p>
              <p className='mt-1 text-[8px] tracking-[.14em] text-[#4be277]'>OWNER</p>
            </div>
            <button aria-label='Log out' className='rounded-full border border-[#26352c] p-2 text-[#97a59c] transition hover:border-[#4be277] hover:text-[#4be277]' onClick={(e)=> {e.preventDefault(); logout();} }><LogOut size={15}/></button>
          </div>
        </header>
        <div>
            <div className='col-span-5 h-full '>
         {/* Main */}
         {currentPage=== 'Dashboard' && allWorkspaces && allDocuments ? <Dashboard setCurrentPage={setCurrentPage} allWorkspaces={allWorkspaces} allDocuments={allDocuments}/>: ""}
         {currentPage=== 'allDocuments' && allWorkspaces && allDocuments ? <AllDocuments allWorkspaces={allWorkspaces} allDocuments={allDocuments} allRoles={members} setDocumentDialog={setDocumentDialog} user={authUser}/>: ""}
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
         {documentDialog && <div className='bg-[#141414] border border-white/20 rounded-lg px-10 pt-10 pb-10 space-y-7 z-30 absolute top-2/5 left-2/5 flex flex-col justify-center'>
        <p>Please enter new Document name</p>

        <input type="text" className='w-full h-8 border rounded px-2' placeholder='Document name' value={newDocument} onChange={(e) => setNewDocument(e.target.value)}/>
        <select value={newDocumentWorkspaceId} onChange={(e) => setNewDocumentWorkspaceId(e.target.value)} >
          <option value="" disabled> Select workspace</option>
        {allWorkspaces.map((workspace) =>(
          <option value={workspace.id} key={workspace.id}>{workspace.name}</option>
        ))}
        </select>
        <div className='w-full flex justify-evenly'>
        <button className='border w-fit p-2 rounded-lg ' onClick={() => setDocumentDialog(false)}>Cancel</button>
        <button className='w-fit p-2 rounded-lg bg-green-500 ' onClick={() => addDocument(newDocument, newDocumentWorkspaceId)} >Create</button>
        </div>
      </div> }

       {/* New Document */}
       {documentDialog && <div className='bg-[#141414] border border-white/20 rounded-lg px-10 pt-10 pb-10 space-y-7 z-30 absolute top-2/5 left-2/5 flex flex-col justify-center w-1/4'>
        <p>Please enter new Document name</p>

        <input type="text" className='w-full h-8 border rounded px-2' placeholder='Document name' value={newDocument} onChange={(e) => setNewDocument(e.target.value)}/>
        <select value={newDocumentWorkspaceId} onChange={(e) => setNewDocumentWorkspaceId(e.target.value)} >
          <option value="" disabled> Select workspace</option>
        {allWorkspaces.map((workspace) =>(
          <option value={workspace.id} key={workspace.id}>{workspace.name}</option>
        ))}
        </select>
        <div className='w-full flex justify-evenly'>
        <button className='border w-fit p-2 rounded-lg ' onClick={() => setDocumentDialog(false)}>Cancel</button>
        <button className='w-fit p-2 rounded-lg bg-green-500 ' onClick={() => addDocument(newDocument, newDocumentWorkspaceId)} >Create</button>
        </div>
      </div> }

        </div>
        </div>
        <button className='flex items-center p-4 rounded-full gap-2 bg-[#141414] border border-white/20 fixed bottom-5 left-2/5' onClick={() => setDocumentDialog(true)}>
        <Plus className='text-[#4be277]'/>
        INITIAIZE NEW DOC</button>
    </div>
  )
}

export default Test
