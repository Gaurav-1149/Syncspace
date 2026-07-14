import { FileText, Form, Infinity, LayoutPanelTop, MessageSquare, MoveUpRight, Network, User } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

const Dashboard = ({allDocuments, allWorkspaces, setCurrentPage }) => {
  
  const navigate = useNavigate()
  return (
    <div className='pb-10 space-y-10'>
         {/* Stats cards */}
         <div className='p-7 flex justify-evenly'>
            <div className='flex flex-col items-start space-y-4 rounded-xl bg-[#141414] border border-white/10 w-1/5 py-4 px-6 bg-radial-[at_15%_15%] from-[#4BE277]/10 to-[#141414] to-75%'>
                <p className=' text-sm text-[#4BE277] '>MY KNOWLEDGE ASSETS</p>
                <div className='flex items-end space-x-2'>
                <p className='text-4xl'>{allDocuments.length}</p>
                <p className='text-sm opacity-60'>Nodes</p>
                </div>
            </div>
            <div className='flex flex-col items-start space-y-4 rounded-xl bg-[#141414] border border-white/10 w-1/5 py-4 px-6 bg-radial-[at_15%_15%] from-[#4BE277]/10 to-[#141414] to-75%'>
                <p className=' text-sm text-[#4BE277]'>GLOBAL NETWORK</p>
                <div className='flex items-end space-x-2'>
                <p className='text-4xl'>{allWorkspaces.length}</p>
                <p className='text-sm opacity-60'>Nodes</p>
                </div>
            </div>
              
            <div className='flex flex-col items-start space-y-4 rounded-xl bg-[#141414] border border-white/10 w-1/5 py-4 px-6 bg-radial-[at_15%_15%] from-[#4BE277]/10 to-[#141414] to-75%'>
                <p className=' text-sm text-[#4BE277]'>ACTIVE SYNAPSES</p>
                <div className='flex items-end space-x-2'>
                <p className='text-4xl'>24</p>
                <p className='text-sm opacity-60'>Active</p>
                </div>
            </div> <div className='flex flex-col items-start space-y-4 rounded-xl bg-[#141414] border border-white/10 w-1/5 py-4 px-6 bg-radial-[at_15%_15%] from-[#4BE277]/10 to-[#141414] to-75%'>
                <p className=' text-sm text-[#4BE277]'>SYNC THREADS</p>
                <div className='flex items-end space-x-2'>
                <p className='text-4xl'>856</p>
                <p className='text-sm opacity-60'>Signals</p>
                </div>
            </div>
          </div>
          {/* main */}
          <div className='grid grid-cols-3 gap-8 py-4 px-8'>
            <div className=' col-span-2 border border-white/20 p-10 rounded-3xl space-y-7 bg-[#141414] bg-radial-[at_10%_15%] from-[#4BE277]/10 to-[#141414] to-55%'>
              <div className='flex justify-between'>
                <p className='border border-[#23663b] bg-[#10341e] text-[#4be277] rounded-full px-4 py-2 text-xs h-fit'>LAST UPDATED</p>
                <Infinity className=' h-auto w-auto p-3 border border-[#23663b] text-[#4be277] rounded-full'/>
                </div>
              <div className='text-5xl'>{allDocuments[allDocuments.length-1].title}</div>
              <div>
                Deconstructing monolithic layers into autonomous micro- <br/> service clusters. Edge-first caching implementation at global <br/> scale.
              </div>
              <button className='py-3 px-7 bg-[#4BE277]/90 text-black rounded-4xl' onClick={() => navigate(`workspace/${allDocuments[allDocuments.length-1].workspaceId}/document/${allDocuments[allDocuments.length-1].id}/edit`)}>ACCESS NODE</button>
            </div>
            

            <div className='border h-full flex flex-col justify-between p-10 rounded-2xl border-white/20 bg-[#141414]'>
              <div className='space-y-4'>
              <div className='flex justify-between'>
                <p>LATEST WORKSPACES</p>
                <Network className='text-[#4BE277]'/>
              </div>
              <div className='flex flex-col justify-evenly'>
              {allWorkspaces.slice(0, 4).map((workspace) =>(
                <div className='flex items-center focus:bg-black/10 hover:bg-black/10 p-2'>
                <button 
                className='w-full p-2 flex space-x-2 '
                key={workspace.id}>
                {workspace.name}
                </button>
                </div>
              ))}
              </div>
              </div>
              <button className='border py-3  rounded-full opacity-60' onClick={()=> setCurrentPage("Members")}>VIEW ALL WORKSPACES</button>
            </div>
          </div>
          <div className='col-span-2  w-full rounded-2xl border border-white/20 bg-[#141414]'>
              <div className='flex justify-between items-center p-4 border-b border-white/20'>
                <p>ACTIVE STREAM REGISTERY</p>
                <button className='text-[#4BE277] text-xs hover:bg-black/10 p-2 rounded-lg' onClick={() => (setCurrentPage("allDocuments"))}>EXPEND VIEW</button>
              </div>
              <div className='flex justify-between px-10 py-4 opacity-60 border-b border-white/20 w-full'>
                <p>IDENTIFIER</p>
                <div className='flex justify-between w-1/3'>
                <p>TEAM</p>
                <p>ACTION</p>
                </div>
              </div>
              <div>
                {allDocuments.slice(1, 6).reverse().map(d => (
                  <div className='flex items-center p-4 border-b border-white/20'>
                    <Form className='text-[#0058BE]'/>
                    <div className='flex justify-between px-10 py-4 w-full'>
                      <p>{d.title}</p>
                      <div className='flex justify-between w-1/3'>
                        <p>{allWorkspaces.find(w => w.id === d.workspaceId)?.name}</p>
                        <MoveUpRight onClick={() => navigate(`workspace/${d.workspaceId}/document/${d.id}/edit`)} className='opacity-60 rounded-full'/>
                      </div>
                    </div>
                  </div>
                  
                ))}
              </div>
            </div>
    </div>
  )
}

export default Dashboard