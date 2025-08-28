import React from 'react'
import { MdDeleteForever } from 'react-icons/md';
import { useDispatch, useSelector } from 'react-redux'
import styled from 'styled-components';
import { fetchUsers, removeUser } from '../store/slices/UserSlice';
import DeleteAllUser from './DeleteAllUser';

const DisplayUser = () => {

    const dispatch = useDispatch()
    const {users, loading, error} = useSelector((state) => state.users);

    console.log(users);

    const deleteUser =(id)=>{
        dispatch(removeUser(id))
    }

    const loadUsers=()=>{
      dispatch(fetchUsers())
    }
    
    return (
      <Wrapper>
       <div className='toolbar'>
        <button className='btn api-btn' onClick={loadUsers}>{loading ?"loading":"load from api"}</button>
        {error && <span>{error}</span>}
       </div>

        
      {users.map((user,id)=>(
        <li>{user}
        
        <button onClick={()=> deleteUser(id)}>
          <MdDeleteForever className="delete-icon" />
        </button>
        </li>
        
        
      ))}
        
      </Wrapper>
    );
};


const Wrapper = styled.section`
  padding: 1rem;
  list-style-type: none;
  .toolbar { margin-bottom: .75rem; display:flex; gap: .75rem; align-items:center; }
  .api-btn { background:#0077ff; color:#fff; border:none; border-radius:6px; padding:.5rem .8rem; }
  .err { color:#c00; font-size:.9rem; }
  li { display:flex; align-items:center; gap:.5rem; }
`;

export default DisplayUser;
