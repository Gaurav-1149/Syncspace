import API from "../api/axios"

export const alldocuments = async(allWorkspace:[]) => {
    const allDocuments = []

        const res = await API.post(
            '/workspace/documents',
            {workspace: allWorkspace.map(w=>w.id)},
            {withCredentials: true}
        )
        allDocuments.push(res)
        



    return res.data
    
}


export const allMembers = async(allWorkspace:[]) => {
    const allMembers = []

        const res = await API.post(
            '/workspace/allMembers',
            {workspaceId: allWorkspace.map(w=>w.id)},
            {withCredentials: true}
        )
        allMembers.push(res)  

    return res.data.Member
    
}

export const singleDocument = async(workspaceId,documentId) => {

        const res = await API.get(
            `/workspaces/${workspaceId}/documents/${documentId}`,
            {withCredentials: true}
        )
        
    
    return res.data
    
}

export const updateDocument = async(id, json) => {

        const res = await API.patch(
            `/document/${id}`, 
            {content: json},
            {withCredentials: true}
        )
        
    
    return res.data
    
}

export const deleteDocument = async(workspaceId:string, documentId:string) => {

        const res = await API.delete(
            `/workspaces/${workspaceId}/documents/${documentId}/delete`,
            {withCredentials: true}
        )
        
        
        return res.data
        
}

export const renameDocument = async(workspaceId:string, documentId:string, title:string) => {
    

        const res = await API.patch(
            `/workspaces/${workspaceId}/documents/${documentId}/rename`,
            {title},
            {withCredentials: true}
        )
        
        
        return res.data
        
}

export const createDocument = async(id:string, name:string) => {

    console.log(id);
    

        const res = await API.post(
            `/workspace/${id}/document`,
            {name},
            {withCredentials: true}
        )
        
        
        return res.data
        
}

export const roleChanging = async(id:string, memberId:string, role:string) => {      

        const res = await API.patch(
            `/workspace/${id}/roleChange`,
            {role, memberId},
            {withCredentials: true}
        )
        
        return res.data
        
}