import React from 'react';

const Loading = () => {
  return (
    <div className="flex
     inset-0  flex items-center justify-center z-50">
      <div className="w-16 h-16 border-4 border-[#f6dbc6] border-t-[#ac9c8b] rounded-full animate-spin"></div>
    </div>
  );
};

export default Loading;
