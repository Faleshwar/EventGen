import React, { useEffect, useState } from 'react'

const CustomDailog = (props) => {

   
    if(props.show === false)return null;

  return (
    <div onClick={(e)=>e.stopPropagation()} className={`dailog-container fixed inset-0 flex items-center justify-center bg-gray-500/75 transition-all duration-500 ease-in-out}`}>
        <div className="dailog bg-white p-10 rounded">
            <div className="dailog-header text-lg font-medium">{props.dailogData.content}</div>
            <div className="dailog-body mt-2">
                {/* <p>This action cannot be undone.</p> */}
            </div>
            <div className="dailog-action mt-5 flex gap-x-5">
                <button onClick={props.onCancel} className="cancel-button text-white bg-gray-500 px-3 py-1 rounded hover:bg-gray-600 cursor-pointer transition-all duration-500 ease-in-out">{props.dailogData.cancelText}</button>
                <button onClick={props.onDelete} className="delete-button text-white bg-red-500 px-3 py-1 rounded hover:bg-red-600 cursor-pointer transition-all duration-500 ease-in-out">{props.dailogData.actionText}</button>
            </div>
        </div>
    </div>
  )
}

export default CustomDailog
