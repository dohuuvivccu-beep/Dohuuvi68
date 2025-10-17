import React from 'react';

interface GeneratedImageDisplayProps {
  imageUrl: string | null;
  isLoading: boolean;
  error: string | null;
}

const LoadingSpinner: React.FC = () => (
    <div className="flex flex-col items-center justify-center text-center">
        <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-sky-400"></div>
        <p className="mt-4 text-sky-300">AI đang sáng tạo, vui lòng chờ...</p>
        <p className="text-sm text-gray-400 mt-1">Quá trình này có thể mất một vài phút.</p>
    </div>
);


const DownloadIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
    </svg>
);

export const GeneratedImageDisplay: React.FC<GeneratedImageDisplayProps> = ({ imageUrl, isLoading, error }) => {
  return (
    <div className="w-full aspect-square bg-gray-800/50 rounded-lg flex items-center justify-center p-4 border-2 border-dashed border-gray-700">
      {isLoading && <LoadingSpinner />}
      {!isLoading && error && (
        <div className="text-center text-red-400">
          <p className="font-semibold">Lỗi!</p>
          <p>{error}</p>
        </div>
      )}
      {!isLoading && !error && imageUrl && (
        <div className="relative w-full h-full group">
          <img src={imageUrl} alt="Ảnh đã tạo" className="object-contain w-full h-full rounded-md" />
           <div className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
             <a
                href={imageUrl}
                download="doanh-nhan-ho-do-dau.png"
                className="inline-flex items-center px-6 py-3 bg-sky-500 text-white font-bold rounded-lg hover:bg-sky-600 transition-colors"
            >
                <DownloadIcon />
                Tải xuống
            </a>
           </div>
        </div>
      )}
      {!isLoading && !error && !imageUrl && (
         <div className="text-center text-gray-500">
            <p className="font-semibold text-lg">Kết quả của bạn sẽ xuất hiện ở đây</p>
            <p>Tải lên ảnh và chọn một phong cách để bắt đầu.</p>
        </div>
      )}
    </div>
  );
};