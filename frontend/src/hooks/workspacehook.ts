import API from "../api/axios"

export const allWorkspace = async() => {

    const res = await API.get(
        '/workspace',
        {withCredentials: true}
    )

    return res.data.workspaces
    

}

export const createWorkspace = async(name) => {

    const res = await API.post(
        '/workspace',
        {name},
        {withCredentials: true}
    )

    return res.data.workspaces
    

}

export const deleteWorkspaceapi = async(id) => {

    const res = await API.post(
        '/workspace/delete',
        {id},
        {withCredentials: true}
    )

    return res.data.workspaces
    

}

export const inviteMember = async(workspaceId, email) => {
        
    const res = await API.post(
        `/workspace/${workspaceId}/invite`,
        {email},
        {withCredentials: true}
    )

    return res.data
    

}

export const getMember = async(workspaceId) => {

    const res = await API.post(
        '/workspace/member',
        {workspaceId},
        {withCredentials: true}
    )

    return res.data.Member
    

}