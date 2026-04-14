import React from 'react';

function Loading() {
  return (
    <div className='text-center py-5'>
      <div className='lds-ring'>
        <div></div>
        <div></div>
        <div></div>
        <div></div>
      </div>
    </div>
  );
}

export default Loading;
