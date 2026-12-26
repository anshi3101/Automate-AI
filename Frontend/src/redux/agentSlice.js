import { createSlice } from '@reduxjs/toolkit'


export const agentSlice = createSlice({
  name: 'agent',
 
  initialState:{
    agents:null,
    selectedAgent:"",
    agentsloading:false
  },
  reducers: {

    setAgents:(state,action)=>{
        state.agents=action.payload
    },
    setselectedAgents:(state,action)=>{
        state.selectedAgent=action.payload
    },
    setagentsloading:(state,action)=>{
        state.agentsloading=action.payload
    },
    setDelete:(state,action)=>{
      const id = action.payload
      state.agents=state.agents.filter((a)=>a?._id!==id)
      }

}})


// Action creators are generated for each case reducer function
export const { setAgents,setselectedAgents,setagentsloading,setDelete } = agentSlice.actions
export default agentSlice.reducer 