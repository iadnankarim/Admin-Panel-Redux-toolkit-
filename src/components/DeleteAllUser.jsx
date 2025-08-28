import React from 'react';
import { useDispatch } from 'react-redux';
import styled from "styled-components";
import { clearAllUsers } from '../store/actions';
// import { clearAllUser } from '../store/slices/UserSlice';


const DeleteAllUser = () => {
  const dispatch = useDispatch()

  const deleteUsers=()=>{
    console.log("line 10 dlete all user")
    dispatch(clearAllUsers())
  }

    return (
      <Wrapper>
        <button className="clear-btn" onClick={deleteUsers}>Clear Users</button>
      </Wrapper>
    );
};

const Wrapper = styled.section`
  padding: 1rem;
  display: flex;
  justify-content: center;
  align-items: center;

  .clear-btn {
    background-color: #f12711; /* Red background */
    color: white; /* White text */
    border: none;
    padding: 10px 20px;
    font-size: 1.2rem;
    font-weight: bold;
    border-radius: 5px;
    cursor: pointer;
    transition: background-color 0.3s, transform 0.2s;

    &:hover {
      background-color: #e11a0d; /* Darker red on hover */
      transform: scale(1.05); /* Slight scale-up effect */
    }

    &:focus {
      outline: none; /* Remove focus outline */
    }
  }
`;

export default DeleteAllUser;
